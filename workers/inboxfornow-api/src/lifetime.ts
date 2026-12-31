export const DAY_MS = 86_400_000;
export const WEEK_SECONDS = 604_800;
export const LIFETIME_SECONDS = { short: 600, week: WEEK_SECONDS } as const;

// An address can outlive its mail: messages go a day after arrival.
export const MESSAGE_TTL_MS = DAY_MS;
