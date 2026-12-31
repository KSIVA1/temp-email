export interface Env {
  DB: D1Database;
  INBOX_GENERATION_RATE_LIMITER?: {
    limit(input: { key: string }): Promise<{ success: boolean }>;
  };
  TURNSTILE_SECRET_KEY?: string;
  CORS_ORIGIN?: string;
  DEV_SKIP_TURNSTILE?: string;
  ADMIN_BASIC_AUTH?: string;
  // '1' turns on /v1. Anything else keeps the developer API closed.
  API_ENABLED?: string;
  API_RATE_LIMITER?: {
    limit(input: { key: string }): Promise<{ success: boolean }>;
  };
}

export type InboxRow = {
  id: string;
  local_part: string;
  domain: string;
  created_at: number;
  expires_at: number;
  key_id: string | null;
  refused_sender: string | null;
  refused_reason: string | null;
};

export type MessageRow = {
  id: string;
  inbox_id: string;
  from_name: string;
  from_email: string;
  subject: string;
  body_html: string;
  preview: string;
  otp: string | null;
  received_at: number;
  expires_at: number;
  body_text: string | null;
  links: string | null;
};

export type DomainRow = {
  name: string;
  status: 'active' | 'burned' | 'warming';
  pool: 'consumer' | 'api';
  added_at: number;
  last_inbound_at: number | null;
};

export type MailOutcome = 'delivered' | 'expired_address' | 'unknown_address';

export type MailDailyRow = {
  day: string;
  outcome: MailOutcome;
  count: number;
};

export type ApiKeyRow = {
  id: string;
  key_hash: string;
  allowed_senders: string;
  created_day: string;
  last_used_day: string;
};
