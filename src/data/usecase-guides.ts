// Long-form guidance for the Instagram, TikTok and YouTube use-case pages.
//
// Rules for editing this file:
// - A platform behaviour (email required, phone alternative, code sent, change-email rules,
//   disposable-domain blocking) may only be stated if it comes from an official help page that
//   was actually read, and that page must be listed in `sources` and linked inline.
// - Instagram and TikTok help centres render client-side and returned no article text to an
//   automated reader on 2026-12-13, so those two guides make NO claims about the platform and
//   say so on the page (`unverified`). Do not add platform claims there from memory or from
//   third-party blogs.
// - Inline HTML is limited to <a>, <strong> and <code>; it is rendered with set:html.
export type GuideBlock = { p: string } | { ul: string[] } | { ol: string[] };
export type GuideSection = { id: string; heading: string; blocks: GuideBlock[] };
export type GuideFaq = { q: string; a: string };
export type GuideSource = { title: string; url: string; fact: string };
export type UseCaseGuide = {
  slug: 'instagram' | 'tiktok' | 'youtube';
  heading: string;
  description: string;
  reviewed: string;
  intro: string;
  sections: GuideSection[];
  faqs: GuideFaq[];
  sources: GuideSource[];
  unverified: string[];
};

export const guides: UseCaseGuide[] = [
  {
    slug: 'instagram',
    heading: 'Temporary email for Instagram: when it makes sense and when it costs you the account',
    description:
      'Thinking of a temp mail address for Instagram? See which one-off uses are reasonable, why an expired inbox can lock you out of a profile, and what we could not verify about Instagram.',
    reviewed: '2026-12-13',
    intro:
      'A temporary inbox suits an Instagram account you are happy to lose. It is a poor fit for a profile with photos, followers or a business behind it, because the address stops working when the timer ends and Instagram may later want to email you again.',
    sections: [
      {
        id: 'instagram-decide',
        heading: 'Decide first: throwaway or keeper?',
        blocks: [
          { p: 'Most mistakes with a disposable address come from deciding too late. Answer this before you type anything into the signup form.' },
          { ul: [
            '<strong>Reasonable:</strong> a test profile you will delete, a short look at how a public page appears to someone else, or checking what a signup message looks like before you commit your real address.',
            '<strong>Not reasonable:</strong> a personal profile, a business or portfolio page, a profile linked to ads or a shop, or anything where losing the photos would hurt.',
            '<strong>Not something we support:</strong> opening several accounts to boost numbers, getting around a restriction on an earlier account, or any use that breaks Instagram’s rules. Those uses are against our terms as well.',
          ] },
          { p: 'If the answer is “keeper”, use a mailbox you will still own in a year, and set it up before you post anything.' },
        ],
      },
      {
        id: 'instagram-unverified',
        heading: 'What we could not confirm about Instagram',
        blocks: [
          { p: 'We tried to read Instagram’s Help Center on December 13, 2026, but it loaded as an empty “Help Center” shell with no article text for an automated reader. We did not work around that or lean on blog posts, so this page says nothing about the following points:' },
          { ul: [
            'whether Instagram insists on an email address or lets you register another way',
            'whether it sends a confirmation code, and how long that code stays valid',
            'whether you can change the email on an account later, and what that needs',
            'whether it refuses disposable domains, including ours',
          ] },
          { p: 'Look at what the signup screen asks for and read <a href="https://help.instagram.com/">help.instagram.com</a> yourself. Our inbox only receives email. It cannot take a text message, so it cannot stand in for a phone number if the form asks for one.' },
        ],
      },
      {
        id: 'instagram-run',
        heading: 'Running a throwaway test without losing the message',
        blocks: [
          { ol: [
            'Open the inbox on this page and copy the address. It starts with ten minutes and can be extended up to 24 hours.',
            'Keep this tab open while you complete the form in another one. Reloading does not add time.',
            'If a message does not show up within a minute or two, work through the <a href="/guides/email-not-arriving/">missing-email checklist</a> before asking for another.',
            'Remember that remote images are blocked and attachments are not offered, so a styled message may look plainer here than in a normal mailbox.',
            'When you are finished, follow Instagram’s own instructions to remove the test profile instead of leaving it behind with an address that no longer exists.',
          ] },
        ],
      },
      {
        id: 'instagram-uses',
        heading: 'Fair uses that do not touch your real profile',
        blocks: [
          { ul: [
            'Starting a free trial of a scheduling or analytics tool that only wants an email, so its newsletters do not land in your main inbox.',
            'Checking your own site’s or app’s email flow when you build something that talks to social platforms.',
            'Entering a one-off giveaway or download form that asks for an address, where the organiser only needs to send a single message.',
          ] },
          { p: 'For anything with ongoing value, a lasting address you can recover is the better trade, even if it means a few more promotional emails.' },
        ],
      },
      {
        id: 'instagram-alternatives',
        heading: 'Cutting signup clutter without risking the account',
        blocks: [
          { p: 'You can keep marketing mail away from your everyday inbox and still stay reachable. A dedicated free mailbox used only for social accounts works well, as does an alias that forwards to a mailbox you control. Pick a recovery contact now, while you still have it, and write down where it lives.' },
        ],
      },
    ],
    faqs: [
      { q: 'Can I use a temporary email for Instagram?', a: 'Technically you can paste an InboxForNow address into a form, but we have not tested Instagram signup against our domain and Instagram’s Help Center did not load for us to check its rules. Only use it for a test profile you plan to delete.' },
      { q: 'Does Instagram block temp mail or disposable email addresses?', a: 'We could not confirm either way from an official page, and acceptance can change at any time. If the form rejects the address, we do not offer a way around that.' },
      { q: 'Can I make an Instagram account without an email address?', a: 'We could not verify this from Instagram’s own help pages. What we can say is that InboxForNow provides only email, so it cannot substitute for a phone number or for anything delivered by text message.' },
      { q: 'What happens to my Instagram account if the temp email expires?', a: 'The inbox is deleted and cannot be reopened, so any later message, such as a login or recovery email, goes nowhere. Treat an account created that way as disposable.' },
      { q: 'Can I change the email on my Instagram account later?', a: 'We were unable to read Instagram’s instructions for this, so we cannot describe the steps. If the app offers a way to change it, do so while the temporary inbox is still active.' },
      { q: 'Is a temporary email safe for a business Instagram account?', a: 'No. A business profile needs an address you control for the long term. Anyone holding the inbox session can read what arrives there, and the mailbox disappears when the timer runs out.' },
    ],
    sources: [],
    unverified: [
      'Instagram email or phone requirement',
      'Confirmation code behaviour',
      'Changing the account email',
      'Disposable-domain blocking',
    ],
  },
  {
    slug: 'tiktok',
    heading: 'Temp mail for TikTok: short-lived inbox, long-lived consequences',
    description:
      'Looking for a temporary email for TikTok? Learn what a 10-minute inbox can and cannot do, why it cannot replace a phone number, and what we could not verify about TikTok signup.',
    reviewed: '2026-12-13',
    intro:
      'A disposable inbox can receive a one-off email. A TikTok account is built around videos, followers and sometimes money, and those outlast a ten-minute mailbox. Use temp mail here only for something you can walk away from.',
    sections: [
      {
        id: 'tiktok-fit',
        heading: 'Where a temporary inbox fits TikTok, and where it does not',
        blocks: [
          { ul: [
            '<strong>Fits:</strong> a short-lived test account you plan to remove, or a creator-tool and newsletter sign-up that only needs one confirmation message.',
            '<strong>Does not fit:</strong> an account with uploaded videos, a following, purchases or anything you earn from.',
            '<strong>Never fits:</strong> spinning up extra accounts to pad views or likes, or making a new account to dodge a restriction placed on an old one. That breaks platform rules and ours.',
          ] },
        ],
      },
      {
        id: 'tiktok-unverified',
        heading: 'What we were unable to check on TikTok’s side',
        blocks: [
          { p: 'On December 13, 2026 TikTok’s support pages redirected to a generic “TikTok Support” landing page that gave an automated reader no article text. We chose not to dig around that, and we did not substitute third-party summaries. As a result we make no statements about:' },
          { ul: [
            'whether signing up needs an email, a phone number, or either',
            'what verification code TikTok sends and where',
            'whether a TikTok account’s email can be changed afterwards',
            'whether TikTok accepts or rejects disposable email domains',
          ] },
          { p: 'Read the prompts in the TikTok app or website as you go, and check <a href="https://www.tiktok.com/support">TikTok Support</a> for current rules.' },
        ],
      },
      {
        id: 'tiktok-phone',
        heading: 'If TikTok asks for a phone number',
        blocks: [
          { p: 'InboxForNow is receive-only email. It has no text-message numbers, no forwarding and no call support. If a TikTok screen wants an SMS code, a temporary address will not satisfy it, and you should not look for a number-renting service to get past that step. Use your own number or choose a different sign-up option offered on screen.' },
        ],
      },
      {
        id: 'tiktok-timer',
        heading: 'Working with the ten-minute timer',
        blocks: [
          { ol: [
            'Start the inbox here, then extend it before you begin if the process will be slow. It can run up to 24 hours.',
            'Complete the form in a separate tab. Reloading this page does not give more time.',
            'If nothing arrives, check your connection and the address you typed, then see our <a href="/guides/email-not-arriving/">delivery checklist</a> instead of pressing resend repeatedly.',
            'Once the process is complete, assume the address is gone. Do not rely on it for passwords or later notifications.',
          ] },
        ],
      },
      {
        id: 'tiktok-already',
        heading: 'Already have a TikTok account? Do not swap in a throwaway',
        blocks: [
          { p: 'People often search for temp mail because a new email address feels like a clean slate. If you already have a profile, moving it to an address that expires is the opposite of that: the next login prompt or security notice would go to a mailbox that no longer exists. Keep the address you have, or move to a lasting one, and leave disposable inboxes for sign-ups you do not care about.' },
          { p: 'The same logic applies to anything you buy or earn through an account. Receipts, payout notices and disputes can arrive weeks after the sign-up, long after a ten-minute inbox is gone.' },
        ],
      },
      {
        id: 'tiktok-privacy',
        heading: 'What a temporary inbox does and does not protect',
        blocks: [
          { ul: [
            '<strong>Does:</strong> keep your everyday address out of a mailing list you only needed once, and spare your main inbox the follow-up promotions.',
            '<strong>Does not:</strong> hide your activity from the platform, make an account anonymous, or keep what you receive private from anyone who can open the same inbox session.',
            '<strong>Does not:</strong> give you a way back into anything once the timer ends. We have no copy of expired messages to hand back.',
          ] },
          { p: 'In short, it is a convenience for low-stakes sign-ups, not a privacy shield for an account that matters.' },
        ],
      },
      {
        id: 'tiktok-better',
        heading: 'Keeping marketing out of your inbox the safer way',
        blocks: [
          { p: 'If the goal is simply fewer promotional emails, make a separate mailbox for entertainment accounts and keep a recovery contact for it. If something goes wrong, you at least have a mailbox you still control, which a deleted inbox cannot offer.' },
        ],
      },
    ],
    faqs: [
      { q: 'Can I use temp mail for TikTok?', a: 'You can try an InboxForNow address for a test account, but we have not verified that TikTok accepts it, and TikTok’s support pages did not load for us to check. Do not use it for an account you want to keep.' },
      { q: 'Will TikTok send a verification code to a temporary email?', a: 'We could not confirm from TikTok’s support pages what it sends or when. If any message does arrive, it will appear in the inbox while the timer is running; it cannot be recovered later.' },
      { q: 'Can I get a TikTok verification code by SMS with InboxForNow?', a: 'No. We receive email only, with no phone numbers or text messages.' },
      { q: 'What if the temporary inbox expires on my TikTok account?', a: 'Further messages to that address are lost, and the mailbox cannot be restored. If the address was your only contact, getting back in could be difficult or impossible.' },
      { q: 'Is it okay to use a disposable email for TikTok if I only watch videos?', a: 'We cannot say whether TikTok lets you watch without registering because we could not read its help pages. If you register anyway, use a test account and expect to lose access.' },
      { q: 'The TikTok code is not coming. What now?', a: 'Check that you copied the address exactly and that the inbox timer is still running, wait a little, then follow our missing-email checklist. A sender may also refuse certain domains, and a fresh address on the same domain will not fix that.' },
    ],
    sources: [],
    unverified: [
      'TikTok email or phone requirement',
      'Verification code behaviour',
      'Changing the account email',
      'Disposable-domain blocking',
    ],
  },
  {
    slug: 'youtube',
    heading: 'Disposable email for YouTube: what Google’s own help pages say',
    description:
      'Can you use a disposable email for YouTube? Google’s help pages: YouTube needs a Google Account, a non-Gmail address must verify with a code, and recovery depends on addresses you keep.',
    reviewed: '2026-12-13',
    intro:
      'YouTube sign-in is handled by a Google Account. When you register that account with an outside email address, Google sends a code to it and the account is not created until you verify it. A temporary inbox can technically receive that message, but it is a weak foundation for a channel.',
    sections: [
      {
        id: 'youtube-account',
        heading: 'YouTube runs on a Google Account',
        blocks: [
          { p: 'Google’s <a href="https://support.google.com/youtube/answer/161805">YouTube help</a> says that signing in to YouTube requires a Google Account, and that features such as liking videos, subscribing and watch history are available when you are signed in. A channel is then created on top of that account, which lets you upload videos, comment and make playlists.' },
          { p: 'So the question is rarely “YouTube plus temp mail”. It is whether the Google Account behind it should be tied to an address that vanishes.' },
        ],
      },
      {
        id: 'youtube-existing-email',
        heading: 'How a Google Account accepts a non-Gmail address',
        blocks: [
          { p: 'Google states in <a href="https://support.google.com/accounts/answer/27441">Create a Google Account</a> that you do not need a Gmail address. You choose <strong>Use your existing email</strong>, enter that address, and verify it with a code sent there. Adding a phone number is described as optional during setup.' },
          { p: 'Google’s <a href="https://support.google.com/accounts/answer/63950">Verify a Google Account</a> page adds a stricter rule: if you do not verify the address, you cannot create the account. Notifications for the account then go to that outside address, so the inbox you pick keeps mattering after sign-up.' },
        ],
      },
      {
        id: 'youtube-code',
        heading: 'When the Google code does not arrive',
        blocks: [
          { p: 'Google’s verification page suggests checking spam or bulk folders and adding <code>account-verification-noreply@google.com</code> to your contacts. If you can sign in to the account, you can ask for a fresh verification email. A link that has expired can be replaced the same way, and a mistyped address means starting the sign-up again with the right one.' },
          { p: 'InboxForNow has no spam folder or contact list, so the useful checks are different: confirm the address was copied exactly, make sure the timer has not run out, and use our <a href="/guides/email-not-arriving/">missing-email checklist</a>. Because the code only matters while the inbox exists, do not close the tab midway.' },
        ],
      },
      {
        id: 'youtube-expiry',
        heading: 'What happens after the temporary inbox disappears',
        blocks: [
          { p: 'Google’s <a href="https://support.google.com/accounts/answer/183723">recovery help</a> explains that a recovery email can help you back in if you forget your password or cannot sign in, and recommends one you use regularly that is not your sign-in address. It also covers a recovery phone for lock-outs. A temporary address meant to last ten minutes is a poor recovery contact.' },
          { p: 'Google’s <a href="https://support.google.com/accounts/answer/7682439">account recovery page</a> says there is no limit on recovery attempts, but you cannot call Google for help signing in, and changes to recovery details can take up to seven days to apply. It lists creating a new Google Account as the fallback when recovery fails. That would be a different account, so we expect any channel on the old one would not come with it. That last point is our reading of Google’s page rather than a quoted statement.' },
        ],
      },
      {
        id: 'youtube-good-uses',
        heading: 'Sensible uses for a throwaway address around YouTube',
        blocks: [
          { ul: [
            'Receiving a single confirmation from a thumbnail, caption or analytics tool that asks for an email before it lets you try it.',
            'Entering a sweepstake or download form linked from a video, where one email is all the sender needs.',
            'Testing your own product’s signup and reset messages before you launch.',
          ] },
          { p: 'For the channel itself, create or use a Google Account on a lasting address, add a recovery email and phone you keep, and treat the temporary inbox as a place for everything else.' },
        ],
      },
    ],
    faqs: [
      { q: 'Can I use a disposable email for YouTube?', a: 'YouTube needs a Google Account, and Google lets you register one with an existing non-Gmail email after verifying it with a code. We have not tested whether Google accepts InboxForNow addresses, and it may not. Whatever you use, a channel should not depend on an inbox that expires.' },
      { q: 'Do I need a Gmail address to make a YouTube account?', a: 'Google’s help says you do not need a Gmail address to create a Google Account. You can use your existing email and verify it with a code.' },
      { q: 'Does Google send a verification code to temporary email?', a: 'For an outside address it sends a code to that address, and the account is not created without verification. Whether a given temporary domain receives it is something we have not verified.' },
      { q: 'Is a phone number required for a Google Account?', a: 'Google’s setup instructions describe adding a phone number as optional. Google also recommends a recovery phone for getting back in if you are locked out.' },
      { q: 'What if my temp email expires on a YouTube account?', a: 'Notifications and any further verification or recovery email to that address would be lost. Google’s own help recommends a regularly used recovery address that differs from your sign-in one, and there is no phone support for sign-in problems.' },
      { q: 'Can I watch YouTube videos without an account or temp email?', a: 'Google’s page only says that actions like liking, subscribing and watch history need you to sign in. It does not spell out everything an anonymous visitor can do, so we leave it there.' },
    ],
    sources: [
      { title: 'Create a YouTube channel / sign in with a Google Account', url: 'https://support.google.com/youtube/answer/161805', fact: 'Signing in to YouTube requires a Google Account; a channel is created on top of it.' },
      { title: 'Create a Google Account', url: 'https://support.google.com/accounts/answer/27441', fact: 'A Gmail address is not required; “Use your existing email” sends a verification code to that address; a phone number is optional.' },
      { title: 'Verify a Google Account', url: 'https://support.google.com/accounts/answer/63950', fact: 'An unverified outside address means no account; check spam, add the verification sender to contacts, request a new email from the signed-in account.' },
      { title: 'Add or update recovery info', url: 'https://support.google.com/accounts/answer/183723', fact: 'Recovery email and phone help regain access; use a regularly used recovery email that is not your sign-in address.' },
      { title: 'Recover your Google Account', url: 'https://support.google.com/accounts/answer/7682439', fact: 'No limit on attempts, no phone support, recovery-info changes can take up to 7 days, new account listed as fallback.' },
    ],
    unverified: ['Whether Google or YouTube accepts or blocks InboxForNow domains (not stated on any page read)'],
  },
];

export const guideMap = Object.fromEntries(guides.map((g) => [g.slug, g])) as Record<string, UseCaseGuide>;
