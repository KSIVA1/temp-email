// Shown on /use-case/github/ and emitted as FAQPage JSON-LD, so both read this one list.
// GitHub behaviour here comes from the docs.github.com pages linked in GitHubEmailGuide.astro.
export const githubFaqs = [
  { q: 'Can I use a temp email for GitHub?', a: 'Not for a working account. GitHub says you cannot verify addresses from disposable email services, meaning addresses that expire after a set time, and several core features stay locked until an address is verified. Use a mailbox you will keep.' },
  { q: 'How do I change the email address on my GitHub account?', a: 'Open Settings, then Emails. Add the new address, verify it from the message GitHub sends, choose it under Primary email address and click Save. Remove the old address only after the new one is verified.' },
  { q: 'Why does GitHub say “This email can’t be used” at signup?', a: 'GitHub’s signup help says to try a different email address or email domain. If you were using a temporary address, switch to a lasting one; generating another disposable address does not get around the verification restriction.' },
  { q: 'What is my GitHub noreply email address?', a: 'It is shown in Settings under Emails once Keep my email addresses private is on. Accounts created after July 18, 2017 get an ID number plus username at users.noreply.github.com. It protects commit privacy and does not replace a verified account email.' },
  { q: 'Does changing my commit email fix old commits?', a: 'No. Git stores the address inside each commit, so a new setting applies to commits you make afterwards. Unpushed commits can be rewritten, while addresses in history that is already public should be treated as published.' },
];
