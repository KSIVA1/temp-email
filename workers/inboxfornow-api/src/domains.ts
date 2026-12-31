import type { DomainRow, Env } from './types';

export async function pickActiveDomain(env: Env, pool: DomainRow['pool']): Promise<DomainRow | null> {
  const rows = await env.DB.prepare("SELECT * FROM domains WHERE status = 'active' AND pool = ?").bind(pool).all<DomainRow>();
  if (rows.results.length === 0) return null;
  return rows.results[Math.floor(Math.random() * rows.results.length)];
}
