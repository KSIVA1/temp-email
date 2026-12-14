// Long-form guidance for the Instagram, TikTok and YouTube use-case pages.
//
// Rules for editing this file:
// - A platform behaviour (email required, phone alternative, code sent, change-email rules,
//   disposable-domain blocking) may only be stated if it comes from an official help page that
//   was actually read, and that page must be listed in `sources` and linked inline.
// - No official page read so far says whether Instagram, TikTok or Google accept or block
//   disposable domains, so none of the guides make that claim; they list it under `unverified`.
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
    heading: 'Temporary email for Instagram: Instagram’s own warning about recovery',
    description:
      'Thinking of a temp mail address for Instagram? Instagram’s help page says to use an email only you can access, because you need it to get back in. See what that means for a 10-minute inbox.',
    reviewed: '2026-12-13',
    intro:
      'Instagram’s help page for creating a profile carries a warning that decides this question: if you sign up with email, choose an address that only you can access, because you will need it to get back in after a forgotten password. An inbox that expires after ten minutes cannot do that job, so keep temp mail for a profile you are happy to lose.',
    sections: [
      {
        id: 'instagram-signup',
        heading: 'What Instagram asks for when you create a profile',
        blocks: [
          { p: 'According to Instagram’s <a href="https://help.instagram.com/155940534568753">Create a new Instagram profile</a> page, you can open an account in the Instagram app or on Instagram.com, and you must be at least 13 years old. In the app you tap <strong>Create New Account</strong> and enter either an email address or a mobile number.' },
          { p: 'Instagram then sends a confirmation code to whichever you gave, and you enter it to continue. After that you set a password, enter your birthday, name and username, and agree to the terms. The same page says you can instead create the account with an existing Facebook account, in which case both use the same login information.' },
          { p: 'Because the code goes to the address you typed, a temporary inbox has to be open and receiving at that moment. It cannot take a text message, so it is no help when you choose the mobile-number route.' },
        ],
      },
      {
        id: 'instagram-recovery',
        heading: 'Instagram’s note about choosing an email you can keep',
        blocks: [
          { p: 'On that same page, next to the email step, Instagram says that if you sign up with email you should enter it correctly and choose an address that only you can access. It explains why: if you log out and forget your password, you need to reach your email to get back into your account.' },
          { p: 'Read that against a disposable address. Once the timer here ends, the mailbox and its messages are deleted and cannot be reopened, so a password reset sent to it has nowhere to land. The profile may still exist, but you would have lost the route Instagram describes for getting back in.' },
          { p: 'That is the clearest reason to separate two cases: a throwaway you will abandon, and a profile you want to keep. Only the first belongs on a temporary inbox.' },
        ],
      },
      {
        id: 'instagram-decide',
        heading: 'Decide first: throwaway or keeper?',
        blocks: [
          { ul: [
            '<strong>Reasonable:</strong> a test profile you will delete, a short look at how a public page appears to someone else, or checking what a signup message looks like before you commit your real address.',
            '<strong>Not reasonable:</strong> a personal profile, a business or portfolio page, a profile linked to ads or a shop, or anything where losing the photos would hurt.',
            '<strong>Not something we support:</strong> opening several accounts to boost numbers, getting around a restriction on an earlier account, or any use that breaks Instagram’s rules. Those uses are against our terms as well.',
          ] },
          { p: 'If the answer is keeper, use a mailbox you will still own in a year, and set it up before you post anything.' },
        ],
      },
      {
        id: 'instagram-run',
        heading: 'Running a throwaway test without losing the message',
        blocks: [
          { ol: [
            'Open the inbox on this page and copy the address. It starts with ten minutes and can be extended up to 24 hours.',
            'Keep this tab open while you complete the form in another one. Reloading does not add time.',
            'If the confirmation code does not show up within a minute or two, work through the <a href="/guides/email-not-arriving/">missing-email checklist</a> before asking for another.',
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
          { p: 'You can keep marketing mail away from your everyday inbox and still stay reachable. A dedicated free mailbox used only for social accounts works well, as does an alias that forwards to a mailbox you control. Pick it before you sign up, and write down where it lives.' },
          { p: 'Whether Instagram accepts a particular disposable domain is not covered by the help page above, and it can change, so check what the signup form does with the address instead of assuming.' },
        ],
      },
    ],
    faqs: [
      { q: 'Can I use a temporary email for Instagram?', a: 'You can type an InboxForNow address into the signup form, but Instagram’s own help page says to choose an address only you can access, since you need it to get back in if you forget your password. Use temp mail only for a profile you intend to discard.' },
      { q: 'Does Instagram block temp mail or disposable email addresses?', a: 'The help page we read does not say, and acceptance can change at any time, so we make no promise either way. If the form rejects an address, we do not offer a way around that.' },
      { q: 'Can I make an Instagram account without an email address?', a: 'Instagram’s help page says you can enter either an email address or a mobile number, or create the account with an existing Facebook account. InboxForNow provides email only, so it cannot supply a phone number.' },
      { q: 'What happens to my Instagram account if the temp email expires?', a: 'The inbox is deleted and cannot be reopened. If you later log out and forget your password, the reset message would go to an address nobody can read, which is exactly the situation Instagram warns about.' },
      { q: 'Does Instagram send a confirmation code to email?', a: 'Yes, according to its help page: after you enter an email address or mobile number it sends a confirmation code to that email or number, and you enter it to continue. With a temporary inbox, keep the page open until it arrives.' },
      { q: 'Is a temporary email safe for a business Instagram account?', a: 'No. A business profile needs an address you control for the long term. Anyone holding the inbox session can read what arrives there, and the mailbox disappears when the timer runs out.' },
    ],
    sources: [
      { title: 'Create a new Instagram profile', url: 'https://help.instagram.com/155940534568753', fact: 'Minimum age 13; sign up in the app or on Instagram.com with an email address or mobile number; a confirmation code is sent; choose an email only you can access because you need it to recover access; an existing Facebook account is an alternative.' },
    ],
    unverified: [
      'Whether Instagram accepts or blocks disposable email domains, including ours',
    ],
  },
  {
    slug: 'tiktok',
    heading: 'Temp mail for TikTok: one email, one account, and a login that depends on it',
    description:
      'Looking for a temporary email for TikTok? TikTok ties an email to one account and uses it to log in, reset a password and verify. See why a 10-minute inbox only suits a throwaway test.',
    reviewed: '2026-12-13',
    intro:
      'TikTok uses the email on an account for logging in, resetting a password and two-step verification, and it allows each email to belong to only one account. That makes a disposable inbox a weak choice for anything you want to keep, though fine for something you can walk away from.',
    sections: [
      {
        id: 'tiktok-signup',
        heading: 'How TikTok says you can sign up',
        blocks: [
          { p: 'TikTok’s <a href="https://www.tiktok.com/support/faq_detail?category=web_account&id=7078299661441702406">How to create an account</a> page lists three routes: your email, your phone number, or a social media account. It adds that each email address and phone number can be associated with only one TikTok account.' },
          { p: 'That second rule matters here. An address you used once is bound to that account, so a throwaway sign-up with a temporary address leaves an account that depends on a mailbox which will soon be gone.' },
          { p: 'InboxForNow is receive-only email. If the route you pick asks for a phone number or an SMS code, our inbox cannot supply it, and you should not go looking for a rented number to get past that step.' },
        ],
      },
      {
        id: 'tiktok-role',
        heading: 'What the email does after sign-up',
        blocks: [
          { p: 'TikTok’s page on <a href="https://www.tiktok.com/support/faq_detail?category=web_account&id=7543897457344928262">how your email and phone number are used</a> says the address helps you log in. On the account recovery screen you can look up your login methods by entering the associated email or phone, and if you forget your password you can use the email or phone to reset it. It is also used for two-step verification, and it is not shown on your profile.' },
          { p: 'The same page says you can change or remove the email or phone number at any time once you provide an alternative way of logging in. So there is a way out of a throwaway address while it still works, provided you set up another login method first.' },
          { p: 'Put together, this is the practical limit of temp mail on TikTok: when the inbox expires, so does the address TikTok would use to find your login methods or send a reset.' },
        ],
      },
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
        id: 'tiktok-code',
        heading: 'If the TikTok code does not arrive',
        blocks: [
          { p: 'TikTok’s help for a <a href="https://www.tiktok.com/support/faq_detail?category=web_account&id=7133058093574855170">missing email verification code</a> suggests three checks: look for typos or spaces in the address, look in spam and other folders, and make sure the mailbox is not full.' },
          { p: 'On a temporary inbox the first check is the one that applies most. Paste the address rather than typing it, and make sure the timer is still running. There is no spam folder here, so continue with our <a href="/guides/email-not-arriving/">delivery checklist</a> instead of pressing resend repeatedly.' },
        ],
      },
      {
        id: 'tiktok-timer',
        heading: 'Working with the ten-minute timer',
        blocks: [
          { ol: [
            'Start the inbox here, then extend it before you begin if the process will be slow. It can run up to 24 hours.',
            'Complete the form in a separate tab. Reloading this page does not give more time.',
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
          { p: 'In short, it is a convenience for low-stakes sign-ups, not a privacy shield for an account that matters. The pages we read are silent on disposable domains, so watch what the form does with the address.' },
        ],
      },
    ],
    faqs: [
      { q: 'Can I use temp mail for TikTok?', a: 'You can try an InboxForNow address for a test account. TikTok says it uses your email to log in, reset a password and verify, so do not use it for an account you want to keep.' },
      { q: 'Will TikTok send a verification code to a temporary email?', a: 'TikTok has a help page for emailed verification codes, so a code can be sent to an email address. We have not tested ours, and TikTok’s pages do not say whether disposable domains are accepted. If a message does arrive, read it before the timer ends.' },
      { q: 'Can I get a TikTok verification code by SMS with InboxForNow?', a: 'No. We receive email only, with no phone numbers or text messages.' },
      { q: 'What if the temporary inbox expires on my TikTok account?', a: 'TikTok says the email is how you recover login methods and reset a password, so an expired inbox removes that route. You can change or remove the email while you still have another way to log in, which is worth doing before the timer ends.' },
      { q: 'Can I use the same email for two TikTok accounts?', a: 'No. TikTok says each email address and phone number can be associated with only one account. We do not help with working around that.' },
      { q: 'The TikTok code is not coming. What now?', a: 'TikTok suggests checking the address for typos or spaces, checking spam and other folders, and making sure the mailbox is not full. With a temporary inbox, also confirm the timer is running, then follow our missing-email checklist.' },
    ],
    sources: [
      { title: 'How to create an account', url: 'https://www.tiktok.com/support/faq_detail?category=web_account&id=7078299661441702406', fact: 'Sign up with email, phone number or a social media account; each email and phone number can be associated with only one TikTok account.' },
      { title: 'Haven’t received the email verification code', url: 'https://www.tiktok.com/support/faq_detail?category=web_account&id=7133058093574855170', fact: 'Check the address for typos or spaces, check spam and other folders, make sure the mailbox is not full.' },
      { title: 'How your email and phone number are used on TikTok', url: 'https://www.tiktok.com/support/faq_detail?category=web_account&id=7543897457344928262', fact: 'Used to log in, find login methods on the recovery screen, reset a password and for two-step verification; not shown on the profile; can be changed or removed once another login method exists.' },
    ],
    unverified: [
      'Whether TikTok accepts or blocks disposable email domains, including ours',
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
      { q: 'Can I use a disposable email for YouTube?', a: 'YouTube needs a Google Account, and Google lets you register one with an existing non-Gmail email after verifying it with a code. We have not tested InboxForNow addresses with Google, and they may be refused. Whatever you use, a channel should not depend on an inbox that expires.' },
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
