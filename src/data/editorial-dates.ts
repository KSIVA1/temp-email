import { platforms } from './platforms';

// Dates of substantive published content changes, never the time of a rebuild.
// Update only the affected routes when their visible content changes.
export const editorialDates: Record<string, string> = {
  '/': '2026-12-21',
  '/use-case/': '2026-12-22',
  // Inbox pages gained manual receiving checks and successful-check feedback.
  ...Object.fromEntries(platforms.map(p => [`/use-case/${p.slug}/`, '2026-10-14'])),
  '/use-case/amazon/': '2026-12-21',
  '/use-case/chatgpt/': '2026-12-22',
  '/use-case/discord/': '2026-12-22',
  '/use-case/facebook/': '2026-12-22',
  '/use-case/github/': '2026-12-22',
  '/use-case/instagram/': '2026-12-22',
  '/use-case/tiktok/': '2026-12-13',
  '/use-case/youtube/': '2026-12-13',
  '/use-case/reddit/': '2026-12-19',
  '/use-case/netflix/': '2026-12-22',
  '/use-case/notion/': '2026-12-22',
  '/use-case/spotify/': '2026-12-19',
  '/use-case/steam/': '2026-12-21',
  '/use-case/venmo/': '2026-12-19',
  '/use-case/twitter/': '2026-12-21',
  '/use-case/slack/': '2026-12-23',
  '/use-case/telegram/': '2026-12-23',
  '/use-case/epic-games/': '2026-12-23',
  '/use-case/roblox/': '2026-12-23',
  '/use-case/twitch/': '2026-12-23',
  '/use-case/paypal/': '2026-12-23',
  '/use-case/stripe/': '2026-12-23',
  '/privacy/': '2026-10-11',
  '/terms/': '2026-10-09',
  '/guides/': '2026-12-22',
  '/guides/edu-temp-mail/': '2026-12-22',
  '/guides/email-not-arriving/': '2026-12-22',
  '/guides/testing-signup-emails/': '2026-12-23',
  '/about/': '2026-10-11',
};
