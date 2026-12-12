import { WorkerEntrypoint } from 'cloudflare:workers';
import worker, { type Env } from './worker.ts';
import { localeForWorld } from './locale-preferences.ts';

// Only Workers with the named binding can call this method.
export class WorldsLocale extends WorkerEntrypoint<Env> {
 getLocale(issuer: string, subject: string) {
  return localeForWorld(this.env, issuer, subject);
 }
}

export default worker;
