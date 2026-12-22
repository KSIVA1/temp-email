/** Destination for the /r/ interstitial, or '' when the link is missing or not web. */
export function externalDestination(search: string): string {
  try {
    const parsed = new URL(new URLSearchParams(search).get('u') ?? '');
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.href : '';
  } catch {
    return '';
  }
}
