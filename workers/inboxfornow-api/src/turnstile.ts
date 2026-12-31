import type { Env } from './types';

export async function verifyTurnstile(request: Request, token: string | undefined, env: Env): Promise<boolean> {
  if (request.headers.get('X-IFN-Dev-Skip-Turnstile') === '1' && env.DEV_SKIP_TURNSTILE === '1') return true;
  if (!env.TURNSTILE_SECRET_KEY) return true;
  if (!token) return false;
  const form = new FormData();
  form.append('secret', env.TURNSTILE_SECRET_KEY);
  form.append('response', token);
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form });
  const result = await res.json() as { success?: boolean };
  return !!result.success;
}
