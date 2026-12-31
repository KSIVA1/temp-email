type TurnstileApi = {
  render: (host: HTMLElement, options: Record<string, unknown>) => string;
  remove: (id: string) => void;
};

export class TurnstileError extends Error {}

const LOAD_TIMEOUT_MS = 10_000;
const CHECK_TIMEOUT_MS = 30_000;

async function loadApi(): Promise<TurnstileApi> {
  const deadline = Date.now() + LOAD_TIMEOUT_MS;
  while (Date.now() < deadline) {
    const api = (window as { turnstile?: TurnstileApi }).turnstile;
    if (api) return api;
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  throw new TurnstileError('Turnstile did not load');
}

// Tokens are single use, so each inbox gets a freshly rendered check. Most
// visitors never see it; the widget appears only if Cloudflare needs a click.
export async function turnstileToken(host: HTMLElement | null): Promise<string | undefined> {
  const sitekey = host?.dataset.sitekey;
  if (!host || !sitekey) return undefined;
  const api = await loadApi();
  let widget = '';
  try {
    return await new Promise<string>((resolve, reject) => {
      const fail = () => reject(new TurnstileError('Turnstile check failed'));
      const timer = setTimeout(fail, CHECK_TIMEOUT_MS);
      widget = api.render(host, {
        sitekey,
        appearance: 'interaction-only',
        'response-field': false,
        callback: (token: string) => { clearTimeout(timer); resolve(token); },
        'before-interactive-callback': () => clearTimeout(timer),
        'timeout-callback': fail,
        'unsupported-callback': fail,
        'error-callback': () => { clearTimeout(timer); fail(); return true; },
      });
    });
  } finally {
    if (widget) api.remove(widget);
  }
}
