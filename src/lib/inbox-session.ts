export type InboxSession = { id: string; address: string; expiresAt: number };
// 'week' addresses belong to this browser; 'short' ones never leave their tab.
export type InboxLifetime = 'week' | 'short';
export type InboxScope = 'browser' | 'tab';

type SessionStore = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
type Options = {
  tabStorage?: SessionStore;
  browserStorage?: SessionStore;
  readInbox: (id: string) => Promise<unknown>;
  createInbox: (lifetime: InboxLifetime) => Promise<unknown>;
  now?: () => number;
};
type Request = { create?: InboxLifetime; open?: string };
type Selection = { id: string; scope: InboxScope };

const KEY = 'ifn-active-inbox';
const ID = /^inb_[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const isMissing = (error: unknown) =>
  !!error && typeof error === 'object' && 'status' in error && error.status === 404;

// Store only opaque inbox identifiers. Every reload revalidates them with the
// server; browser storage never extends a mailbox's lifetime. A tab's own short
// inbox wins over the browser's long one, which returns when the short one ends.
export function createInboxSession(options: Options) {
  const now = options.now ?? Date.now;
  const stores: Record<InboxScope, SessionStore | undefined> = {
    tab: options.tabStorage,
    browser: options.browserStorage,
  };
  let current: Selection | undefined;
  let retained = false;
  let pending: Promise<InboxSession> | undefined;

  function read(scope: InboxScope): string | undefined {
    try {
      const saved = stores[scope]?.getItem(KEY);
      if (saved && ID.test(saved)) return saved;
      if (saved) stores[scope]?.removeItem(KEY);
    } catch { /* A blocked store must not prevent in-memory use. */ }
    return undefined;
  }

  function clear(scope: InboxScope, id?: string) {
    // Another tab may have saved a newer inbox, so never remove one we did not mean to.
    if (id && read(scope) !== id) return;
    try { stores[scope]?.removeItem(KEY); } catch {}
  }

  function saved(): Selection | undefined {
    for (const scope of ['tab', 'browser'] as const) {
      const id = read(scope);
      if (id) return { id, scope };
    }
    return undefined;
  }

  function forget(id = current?.id) {
    if (!id) return;
    clear('tab', id);
    clear('browser', id);
    if (current?.id === id) { current = undefined; retained = false; }
  }

  function accept(value: unknown, scope: InboxScope, expectedId?: string): InboxSession {
    const inbox = value as Partial<InboxSession> | null;
    if (!inbox || typeof inbox.id !== 'string' || !ID.test(inbox.id)
      || (expectedId && inbox.id !== expectedId)
      || typeof inbox.address !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inbox.address)
      || typeof inbox.expiresAt !== 'number' || !Number.isFinite(inbox.expiresAt) || inbox.expiresAt <= now()) {
      throw new Error('Invalid or expired inbox response');
    }
    current = { id: inbox.id, scope };
    if (scope === 'browser') clear('tab');
    try { stores[scope]?.setItem(KEY, inbox.id); } catch {}
    retained = read(scope) === inbox.id;
    return inbox as InboxSession;
  }

  async function resolve(request: Request): Promise<InboxSession> {
    if (request.create) {
      return accept(await options.createInbox(request.create), request.create === 'week' ? 'browser' : 'tab');
    }
    if (request.open) {
      if (!ID.test(request.open)) throw new Error('Invalid inbox identifier');
      return accept(await options.readInbox(request.open), 'browser', request.open);
    }
    for (let selection = current ?? saved(); selection; selection = saved()) {
      const { id, scope } = selection;
      try { return accept(await options.readInbox(id), scope, id); }
      catch (error) {
        // Only a definite missing/expired response permits replacement.
        // Offline, rate-limit and server errors preserve the original inbox.
        if (!isMissing(error)) throw error;
        forget(id);
      }
    }
    return accept(await options.createInbox('week'), 'browser');
  }

  function connect(request: Request = {}): Promise<InboxSession> {
    pending ??= resolve(request).finally(() => { pending = undefined; });
    return pending;
  }

  return {
    connect,
    forget,
    get scope(): InboxScope { return current?.scope ?? 'browser'; },
    get retained() { return retained; },
    get savedId(): string | undefined { return saved()?.id; },
  };
}
