import { readdirSync, readFileSync } from 'node:fs';

type Row = Record<string, any>;

// Loaded this way because Vite does not resolve the node:sqlite specifier.
const { DatabaseSync } = (process as any).getBuiltinModule('node:sqlite');
const migrationsDir = new URL('../migrations/', import.meta.url);
const migrations = readdirSync(migrationsDir).sort().map((file) => readFileSync(new URL(file, migrationsDir), 'utf8'));

class TestStatement {
  constructor(private db: any, private sql: string, private values: unknown[] = []) {}

  bind(...values: unknown[]) {
    return new TestStatement(this.db, this.sql, values);
  }

  async run() {
    this.db.prepare(this.sql).run(...this.values);
    return { success: true };
  }

  async first<T = Row>() {
    const row = this.db.prepare(this.sql).get(...this.values);
    return (row ? { ...row } : null) as T | null;
  }

  async all<T = Row>() {
    return { results: this.db.prepare(this.sql).all(...this.values).map((row: Row) => ({ ...row })) as T[] };
  }
}

// D1 is SQLite, so tests run the shipped migrations and queries on the real engine.
class TestD1 {
  private db = new DatabaseSync(':memory:');

  constructor() {
    for (const sql of migrations) this.db.exec(sql);
    // Tests name the domains they need.
    this.db.exec('DELETE FROM domains');
  }

  prepare(sql: string) {
    return new TestStatement(this.db, sql);
  }

  async batch(statements: TestStatement[]) {
    this.db.exec('BEGIN');
    try {
      const results = [];
      for (const statement of statements) results.push(await statement.run());
      this.db.exec('COMMIT');
      return results;
    } catch (error) {
      this.db.exec('ROLLBACK');
      throw error;
    }
  }

  async exec(sql: string) {
    this.db.exec(sql);
    return { count: 1, duration: 0 };
  }

  table(name: string): Row[] {
    return this.db.prepare(`SELECT * FROM ${name} ORDER BY rowid`).all().map((row: Row) => ({ ...row }));
  }
}

export function createTestEnv() {
  return {
    DB: new TestD1() as unknown as D1Database & TestD1,
    CORS_ORIGIN: 'https://inboxfornow.com',
    DEV_SKIP_TURNSTILE: '1',
  };
}

export function incomingEmail(input: { to: string; from: string; raw: string }) {
  return {
    to: input.to,
    from: input.from,
    raw: input.raw,
    rejection: null as string | null,
    setReject(reason: string) {
      this.rejection = reason;
    },
  } as ForwardableEmailMessage & { raw: string; rejection: string | null };
}
