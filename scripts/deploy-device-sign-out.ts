import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {createPrivateKey,createPublicKey} from 'node:crypto';
import {mkdtempSync,readFileSync,rmSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {basename,join} from 'node:path';
import ts from 'typescript';
import {sessionEventContentType,sessionEventPublicKey,sessionRevocationPath} from '../packages/auth/session-revocation.ts';
import {parseDeviceSignOutPilot} from '../src/identity.ts';
import {neonDeletionClient,parseDeletionPilot} from '../src/identity-deletion.ts';
import {pilotSessionServices,productionSessionServices} from '../src/project-session-events.ts';

const args=process.argv.slice(2);
assert.ok(args.every(arg=>['--dry-run','--production','--deletion-pilot','--deletion-neon'].includes(arg))&&new Set(args).size===args.length,'Unknown deployment argument');
const dryRun=args.includes('--dry-run');
const production=args.includes('--production');
const googleSiteVerification=process.env.GOOGLE_SITE_VERIFICATION;
assert.ok(!googleSiteVerification||/^[A-Za-z0-9_+./=-]{1,256}$/.test(googleSiteVerification),
  'Supply only the content value of the Google verification tag');
const deletionPilotEnabled=args.includes('--deletion-pilot');
const deletionNeon=args.includes('--deletion-neon');
const deletionPilot=deletionPilotEnabled?parseDeletionPilot(process.env.IDENTITY_ACCOUNT_DELETION_PILOT):undefined;
const deletionAdmin=deletionPilotEnabled?process.env.IDENTITY_DELETION_ADMIN_SUBJECT:undefined;
const deletionSession=deletionPilotEnabled?process.env.IDENTITY_DELETION_ADMIN_SESSION:undefined;
const deletionManagement=deletionNeon?{
  IDENTITY_DELETION_NEON_KEY:process.env.IDENTITY_DELETION_NEON_KEY,
  IDENTITY_DELETION_NEON_PROJECT:'snowy-frost-91455200',
  IDENTITY_DELETION_NEON_BRANCH:'br-lingering-bread-bayuzs7v',
}:undefined;
assert.ok(!deletionNeon||deletionPilotEnabled,'The Neon key is only available to the bounded deletion pilot');
if(deletionPilotEnabled){
  assert.ok(production&&deletionPilot,'Deletion pilot requires the four production recipients and an expiring test identity');
  if(deletionNeon){
    assert.ok(!deletionAdmin&&!deletionSession,'The Neon pilot cannot also use a temporary administrator');
  }else{
    assert.ok(deletionAdmin&&/^[A-Za-z0-9_-]{1,256}$/.test(deletionAdmin)&&deletionPilot.subject!==deletionAdmin&&
      deletionSession&&!process.env.IDENTITY_DELETION_NEON_KEY,'Deletion pilot requires a separate temporary administrator');
  }
}
if(!dryRun){
  assert.equal(process.env.GITHUB_REPOSITORY,'manuelk2607/Worlds-Hub');
  assert.equal(process.env.GITHUB_REF,'refs/heads/main');
}
const pilot=parseDeviceSignOutPilot(process.env.IDENTITY_DEVICE_SIGN_OUT_PILOT);
assert.ok(production||pilot,'A subject and future expiry are required for pilot activation');
const rawKey=process.env.WORLDS_SESSION_EVENT_PRIVATE_JWK;
try{
  const {d,...publicFields}=JSON.parse(rawKey??'null');
  const publicKey=sessionEventPublicKey(JSON.stringify(publicFields));
  assert.ok(publicKey&&typeof d==='string');
  const privateKey=createPrivateKey({key:{...publicKey,d},format:'jwk'});
  assert.equal(createPublicKey(privateKey).export({format:'jwk'}).x,publicKey.x);
}catch{
  throw new Error('The sign-out signing key must be a matching Ed25519 JWK');
}
const services=production?productionSessionServices:pilotSessionServices;
if(production&&!dryRun){
  await Promise.all(services.map(async ({service})=>{
    const response=await fetch(`https://${service}.maki26.workers.dev${sessionRevocationPath}`,{
      method:'POST',redirect:'manual',signal:AbortSignal.timeout(5000),
      headers:{'content-type':sessionEventContentType},body:'unsigned-release-readiness-check',
    });
    assert.equal(response.status,400,`${service} sign-out receiver is inactive or did not reject an unsigned request`);
    assert.deepEqual(await response.json(),{err:'invalid_request'});
  }));
}
const temporary=mkdtempSync(join(tmpdir(),'worlds-hub-sign-out-'));
const configFile=`.${basename(temporary)}.json`;
try{
  const config=ts.parseConfigFileTextToJson('wrangler.jsonc',readFileSync('wrangler.jsonc','utf8'));
  assert.ok(!config.error&&config.config.name==='worlds-hub','Invalid Hub configuration');
  if(deletionManagement){
    const neon=neonDeletionClient(deletionManagement,config.config.vars.OIDC_ISSUER);
    assert.ok(neon,'The bounded Neon deletion pilot requires its encrypted key');
    if(!dryRun)await neon.verifyIntegration();
  }
  const bindings=production?[...services,{binding:'IT_WORLDS_MIGRATION_TASK',service:'it-worlds',entrypoint:'MigrationReceiptDelivery'}]:services;
  writeFileSync(configFile,JSON.stringify({...config.config,services:bindings}),{mode:0o600,flag:'wx'});
  const file=join(temporary,'secrets.json');
  writeFileSync(file,JSON.stringify({
    ...(production?{}:{IDENTITY_DEVICE_SIGN_OUT_PILOT:JSON.stringify(pilot)}),
    WORLDS_SESSION_EVENT_PRIVATE_JWK:rawKey,
    ...(deletionPilot?{
      IDENTITY_ACCOUNT_DELETION_PILOT:JSON.stringify(deletionPilot),
      ...(deletionManagement??{
        IDENTITY_DELETION_ADMIN_SUBJECT:deletionAdmin,
        IDENTITY_DELETION_ADMIN_SESSION:deletionSession,
      }),
    }:{}),
  }),{mode:0o600});
  const result=spawnSync(process.execPath,[
    'node_modules/wrangler/bin/wrangler.js','deploy','--config',configFile,'--name','worlds-hub',
    '--var',`IDENTITY_DEVICE_SIGN_OUT_ENABLED:${production?'true':'pilot'}`,
    '--var',`IDENTITY_ACCOUNT_DELETION_ENABLED:${deletionPilot?'pilot':'false'}`,
    ...(googleSiteVerification?['--var',`GOOGLE_SITE_VERIFICATION:${googleSiteVerification}`]:[]),
    ...(deletionPilot?['--var',`IDENTITY_DELETION_ISSUER:${config.config.vars.OIDC_ISSUER}`,'--var','MIGRATION_RECEIPT_ERASURE_ENABLED:true']:[]),
    '--secrets-file',file,
    ...(dryRun?['--dry-run']:[]),
  ],{stdio:'inherit'});
  if(result.error)throw result.error;
  process.exitCode=result.status??1;
}finally{
  rmSync(configFile,{force:true});
  rmSync(temporary,{recursive:true,force:true});
}
