// Long-form guidance for the Instagram, TikTok, YouTube, Venmo, Reddit, Spotify, Amazon, X (Twitter), Steam, Netflix,
// ChatGPT, Notion, Discord, Facebook, Slack, Telegram, Epic Games, Roblox, Twitch, PayPal,
// Stripe, Claude and Gemini use-case pages.
//
// Rules for editing this file:
// - A platform behaviour (email required, phone alternative, code sent, change-email rules,
//   disposable-domain blocking) may only be stated if it comes from an official help page that
//   was actually read, and that page must be listed in `sources` and linked inline.
// - No official page read so far says whether any platform accepts or blocks disposable
//   domains, so none of the guides make that claim; they list it under `unverified`.
// - Reddit has `sources: []` because its official help pages were not readable; that guide states
//   only general patterns and lists what is unverified. X's Help Center was not readable either, so
//   the X guide cites only X's Privacy Policy and Terms of Service.
// - Inline HTML is limited to <a>, <strong> and <code>; it is rendered with set:html.
export type GuideBlock = { p: string } | { ul: string[] } | { ol: string[] };
export type GuideSection = { id: string; heading: string; blocks: GuideBlock[] };
export type GuideFaq = { q: string; a: string };
export type GuideSource = { title: string; url: string; fact: string };
export type UseCaseGuide = {
  slug: 'instagram' | 'tiktok' | 'youtube' | 'venmo' | 'reddit' | 'spotify' | 'amazon' | 'twitter' | 'steam' | 'netflix' | 'chatgpt' | 'notion' | 'discord' | 'facebook' | 'gemini' | 'claude' | 'stripe' | 'paypal' | 'twitch' | 'roblox' | 'epic-games' | 'telegram' | 'slack';
  /** Overrides the default "Temporary Email for X" document title. */
  title?: string;
  /** Overrides the default social-image description. */
  imageAlt?: string;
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
    title: 'Temp Mail for Instagram: Signup Codes and Recovery',
    heading: 'Temporary email for Instagram: Instagram’s own warning about recovery',
    description:
      'Temp mail for Instagram? Instagram’s help page says to use an email only you can access, because you need it to get back in. See when a 7-day inbox fits.',
    reviewed: '2026-12-13',
    intro:
      'Instagram’s help page for creating a profile carries a warning that decides this question: if you sign up with email, choose an address that only you can access, because you will need it to get back in after a forgotten password. An inbox that expires after seven days cannot do that job, so keep temp mail for a profile you are happy to lose.',
    sections: [
      {
        id: 'instagram-signup',
        heading: 'What Instagram asks for when you create a profile',
        blocks: [
          { p: 'According to Instagram’s <a href="https://help.instagram.com/155940534568753">Create a new Instagram profile</a> page, you can open an account in the Instagram app or on Instagram.com, and you must be at least 13 years old. In the app you tap <strong>Create New Account</strong> and enter either an email address or a mobile number.' },
          { p: 'Instagram then sends a confirmation code to whichever you gave, and you enter it to continue. After that you set a password, enter your birthday, name and username, and agree to the terms. The same page says you can instead create the account with an existing <a href="/use-case/facebook/">Facebook account</a>, in which case both use the same login information.' },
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
            'Open the inbox on this page and copy the address. This browser keeps it for 7 days, and each email for 24 hours.',
            'Complete the form in another tab, then come back here. Reopening the page does not add time.',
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
    title: 'Temp Mail for TikTok: Signup, Login Codes and Resets',
    heading: 'Temp mail for TikTok: one email, one account, and a login that depends on it',
    description:
      'Temp mail for TikTok? TikTok ties an email to one account and uses it for login, resets and codes. See why a temporary email only suits a throwaway test.',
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
        heading: 'Working with the seven-day timer',
        blocks: [
          { ol: [
            'Start the inbox here. It runs for 7 days, so a slow process is fine, but each email is deleted 24 hours after it arrives.',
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
          { p: 'The same logic applies to anything you buy or earn through an account. Receipts, payout notices and disputes can arrive weeks after the sign-up, long after a seven-day inbox is gone.' },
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
    title: 'Temp Mail for YouTube: What Google’s Help Pages Say',
    heading: 'Disposable email for YouTube: what Google’s own help pages say',
    description:
      'Temp mail for YouTube? You need a Google Account, a code sent to your email and a way to recover it. See what Google’s help pages say about each.',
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
          { p: 'InboxForNow has no spam folder or contact list, so the useful checks are different: confirm the address was copied exactly, make sure the timer has not run out, and use our <a href="/guides/email-not-arriving/">missing-email checklist</a>. Read the code within a day, because each email is deleted 24 hours after it arrives.' },
        ],
      },
      {
        id: 'youtube-expiry',
        heading: 'What happens after the temporary inbox disappears',
        blocks: [
          { p: 'Google’s <a href="https://support.google.com/accounts/answer/183723">recovery help</a> explains that a recovery email can help you back in if you forget your password or cannot sign in, and recommends one you use regularly that is not your sign-in address. It also covers a recovery phone for lock-outs. A temporary address meant to last seven days is a poor recovery contact.' },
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
  {
    slug: 'venmo',
    title: 'Temp Mail for Venmo: Why You Need an Inbox You Keep',
    heading: 'Temporary email for Venmo: why a payment account needs an inbox you keep',
    description:
      'Can you use temp mail for Venmo? It verifies your email, phone and identity. See why a 7-day inbox is a bad fit and how to switch to a lasting address.',
    reviewed: '2026-12-19',
    intro:
      'A temporary inbox is a bad idea for a Venmo account that will ever hold or move money. Venmo asks you to verify an email address, a phone number and later possibly your identity, and the email is how security alerts, receipts and account notices reach you. An inbox that disappears takes that route with it.',
    sections: [
      {
        id: 'venmo-requirements',
        heading: 'What Venmo itself asks for',
        blocks: [
          { p: 'Venmo’s <a href="https://help.venmo.com/cs/articles/how-to-sign-up-for-a-personal-venmo-account-vhel211">sign-up instructions</a> list five steps. Step four reads: “Verify your phone number and email address.” Step five is to add and verify a bank account. So the email is one of several checks tied to a real person, a real phone and a real bank, not a throwaway field.' },
          { p: 'Venmo’s <a href="https://help.venmo.com/cs/articles/signing-up-for-a-personal-account-faq-vhel187">sign-up FAQ</a> explains the reason: “Venmo is a regulated money transfer service, so there are times when we need to verify the identity of our users.” It also says: “Venmo is only accessible within the United States at this time.” Those checks are part of how a financial service protects you and itself, and we do not help anyone get around them.' },
        ],
      },
      {
        id: 'venmo-verify',
        heading: 'How the email verification works',
        blocks: [
          { p: 'According to Venmo’s <a href="https://help.venmo.com/cs/articles/phone-and-email-verification-vhel283">phone and email verification</a> page, when you sign up or update your email Venmo sends a message to the address, and you must “click the link in the email to verify ownership of your email address.” Replying does not count: “Replying directly to the verification email will not verify your email address.”' },
          { p: 'The same page says to search your inbox for Venmo and check spam or junk if the message is missing. A text-message code is a separate step that verifies your phone, so an email inbox cannot stand in for it.' },
        ],
      },
      {
        id: 'venmo-lose',
        heading: 'What you lose when the inbox expires',
        blocks: [
          { ul: [
            '<strong>Account recovery:</strong> a sign-in or verification message sent to an address nobody can read cannot be acted on. Our inbox is deleted when its timer ends and we cannot reopen it.',
            '<strong>Security alerts:</strong> notices about changes to your account, or sign-ins you did not make, would go to a dead mailbox.',
            '<strong>Receipts and records:</strong> payment confirmations are what you reach for when a payment is disputed, or at tax time, often months later.',
            '<strong>Support follow-ups:</strong> replies from Venmo about a problem arrive on the email you gave.',
          ] },
          { p: 'None of this is a Venmo-specific rule we found written down. It is the plain consequence of attaching an account that holds money to a mailbox that vanishes.' },
        ],
      },
      {
        id: 'venmo-choose',
        heading: 'Temp inbox, alias or real email: a quick decision table',
        blocks: [
          { ul: [
            '<strong>Reading a Venmo newsletter, promotion or blog before deciding:</strong> a temporary inbox is fine. Nothing is at stake if it expires.',
            '<strong>Checking how a payment-app signup email looks for your own product test:</strong> a temporary inbox is fine, and our <a href="/guides/testing-signup-emails/">signup-email testing guide</a> covers it.',
            '<strong>A Venmo account you will actually use:</strong> use a real mailbox you control for years. An alias that forwards to that mailbox is acceptable only if you can still receive and reply from it.',
            '<strong>Anything tied to a bank account, card or identity check:</strong> real email only, never a temporary inbox.',
          ] },
        ],
      },
      {
        id: 'venmo-switch',
        heading: 'Moving to a permanent email later',
        blocks: [
          { p: 'If you already started with a temporary address and can still sign in, act while the inbox still exists or, better, before you need it.' },
          { ol: [
            'Sign in to Venmo on the web and open <code>venmo.com/identity/verify_email_addresses</code>, the page Venmo’s verification help names for adding an address.',
            'Enter the permanent address and choose <strong>Verify</strong>. Venmo says it will send a new email with a verification link to the address you entered.',
            'Open that email in your real mailbox and click the link. Venmo says that helps you “add and verify an additional email address from the web.”',
            'Check Venmo’s own settings and help to confirm the new address is the one used for account messages before you let the temporary inbox lapse.',
          ] },
          { p: 'If you can no longer sign in, use Venmo’s own account-access and support routes. Do not create a second account to work around a lockout or a failed identity check.' },
        ],
      },
    ],
    faqs: [
      { q: 'Can you use a temporary email for Venmo?', a: 'You can type an InboxForNow address into a form, but we recommend against it for any account that holds money. Venmo verifies your email, phone and sometimes identity, and a mailbox that expires cannot receive security alerts, receipts or recovery messages. We have not tested our domains with Venmo.' },
      { q: 'Does Venmo require email verification?', a: 'Venmo’s sign-up steps include “Verify your phone number and email address.” Verifying the email means clicking a link Venmo sends. Replying to that message does not verify the address.' },
      { q: 'What if I already signed up for Venmo with a temp email?', a: 'If you can still sign in, add and verify a permanent address from the web verification page while you can, and check Venmo’s settings. If you are locked out, go through Venmo’s own support. We cannot recover an expired inbox.' },
    ],
    sources: [
      { title: 'How to sign up for a personal Venmo account', url: 'https://help.venmo.com/cs/articles/how-to-sign-up-for-a-personal-venmo-account-vhel211', fact: 'Steps include “Verify your phone number and email address” and adding and verifying a bank account.' },
      { title: 'Signing up for a personal account FAQ', url: 'https://help.venmo.com/cs/articles/signing-up-for-a-personal-account-faq-vhel187', fact: 'Venmo is a regulated money transfer service that may need to verify identity; only accessible within the United States.' },
      { title: 'Phone and email verification', url: 'https://help.venmo.com/cs/articles/phone-and-email-verification-vhel283', fact: 'A verification link is emailed on sign-up or change; replying does not verify; an additional email can be added and verified from the web.' },
    ],
    unverified: [
      'Whether Venmo accepts or blocks disposable email domains, including ours',
    ],
  },
  {
    slug: 'reddit',
    title: 'Temp Mail for Reddit: When It Is Fine and When It Is Risky',
    heading: 'Temp mail for Reddit: what an email does for an account you want to keep',
    description:
      'Temp mail for Reddit: when a 7-day inbox is fine, when it can cost you the account, and how to move to a lasting email before it expires.',
    reviewed: '2026-12-19',
    intro:
      'On most websites, including social ones like Reddit, the email on an account is what you use to verify it, reset a forgotten password and receive notifications. A temporary inbox that expires after seven days can receive the first message, but it cannot do any of the later jobs, so it only suits an account you are happy to lose.',
    sections: [
      {
        id: 'reddit-role',
        heading: 'What an email does on an account like Reddit’s',
        blocks: [
          { ul: [
            '<strong>Verification:</strong> a link or code that confirms the address is yours, which some features of a site can depend on.',
            '<strong>Password reset:</strong> the usual way back into an account when you forget the password, and often the only way.',
            '<strong>Notifications:</strong> replies, messages and security notices if you leave them switched on.',
          ] },
          { p: 'These are general patterns, not a statement of Reddit’s exact settings. This guide does not state what Reddit requires at signup or exactly how its email options work, because we have not confirmed those details against Reddit’s official help pages. Check Reddit’s Help Center for the current rules before you rely on anything here.' },
        ],
      },
      {
        id: 'reddit-risk',
        heading: 'The risk: losing the account with the inbox',
        blocks: [
          { p: 'If your only recovery route is an address that no longer exists, a forgotten password or a lost login becomes a lost account. Karma you built, saved posts, community memberships and any moderator role go with it, and there is no one on our side who can reopen an expired inbox or its messages.' },
          { p: 'That risk grows with the account’s value to you. A profile you opened to read one thread is cheap to lose. A profile with years of comments, or one that moderates a community other people rely on, is not.' },
        ],
      },
      {
        id: 'reddit-choose',
        heading: 'Temp inbox, alias or real email: a quick decision table',
        blocks: [
          { ul: [
            '<strong>Browsing, or trying a service that wants an address for a single link:</strong> a temporary inbox is fine.',
            '<strong>A short-lived test account for your own project that you will delete:</strong> a temporary inbox is reasonable. Delete the account when you finish.',
            '<strong>An account you will post from for months:</strong> use an alias that forwards to a mailbox you control, so you can change the forwarding target without touching the account.',
            '<strong>An account with a history, a community role or a username you care about:</strong> use your real mailbox, with a strong password and a second sign-in step if Reddit offers one.',
          ] },
        ],
      },
      {
        id: 'reddit-steps',
        heading: 'Step by step: starting with an inbox you can lose',
        blocks: [
          { ol: [
            'Decide first whether this account matters. If it might, stop here and use a lasting address.',
            'Open an inbox here. The address lasts 7 days, so you are not racing a timer, but read each email within 24 hours.',
            'Complete the signup in another tab, copying the address rather than retyping it.',
            'Finish any verification as soon as the message lands, then save your login details in a password manager.',
            'Treat the address as temporary and move to a lasting one before you invest time in the account.',
          ] },
        ],
      },
      {
        id: 'reddit-move',
        heading: 'Moving to a permanent email later',
        blocks: [
          { p: 'Change the address while the temporary inbox still works, so any message sent to the old address can still be read. Open your Reddit account settings and look for the email option, add the permanent address, then complete any verification step that follows. Reddit’s own help pages describe the exact steps, which we have not checked here, so follow those rather than this summary.' },
          { p: 'Once the new address is confirmed, send yourself a test password-reset message to prove it works before the temporary inbox expires.' },
        ],
      },
      {
        id: 'reddit-rules',
        heading: 'What we will not help with',
        blocks: [
          { p: 'We do not support creating extra accounts to push votes, evade a ban or sidestep a restriction on an earlier account. Reddit’s own rules are the authority on what is allowed there, and our terms prohibit misuse. A throwaway address is for protecting your inbox from clutter, not for gaming a community.' },
        ],
      },
    ],
    faqs: [
      { q: 'Can I use temp mail for Reddit?', a: 'You can try an InboxForNow address for an account you do not mind losing. We have not tested our domains with Reddit, and an expired inbox cannot receive a password reset, so avoid it for any account with history or a community role.' },
      { q: 'What happens to my Reddit account if the temp inbox expires?', a: 'The account may keep existing, but a forgotten password could leave you with no way back in, because the reset message would go to a mailbox nobody can open. Add a permanent address while the temporary one still works.' },
      { q: 'Is it okay to make several Reddit accounts with temp mail?', a: 'Not to manipulate votes, dodge a ban or get around a restriction. Our terms prohibit that kind of misuse, Reddit’s own rules govern what is allowed on its platform, and we do not help with it.' },
    ],
    sources: [],
    unverified: [
      'Whether Reddit accepts or blocks disposable email domains, including ours',
      'Whether Reddit requires an email address at signup',
      'Reddit’s exact steps for verifying or changing the email on an account',
      'Reddit’s current rules wording on multiple accounts and vote manipulation',
    ],
  },
  {
    slug: 'spotify',
    title: 'Temp Mail for Spotify: Free Tier, Premium and Resets',
    heading: 'Temp mail for Spotify: fine for a free-tier try, wrong for Premium',
    description:
      'Temp mail for Spotify: is it safe? See what Spotify uses your email for, why a 7-day inbox is a poor fit for Premium, and how to change the email later.',
    reviewed: '2026-12-19',
    intro:
      'A temporary inbox can be enough to look around the free tier of Spotify, but it is a bad idea for a paid Premium or family account. Spotify uses your email to sign you in, reset a forgotten password and verify the account, and an expired inbox cannot do any of those jobs later. This guide separates what Spotify says from what we infer.',
    sections: [
      {
        id: 'spotify-uses',
        heading: 'What Spotify uses your email for',
        blocks: [
          { ul: [
            '<strong>Login:</strong> Spotify lets you sign in with email, phone, Apple or Google, so the address matters most if you chose email.',
            '<strong>Password reset:</strong> Spotify’s <a href="https://support.spotify.com/us/article/reset-password/">password reset help</a> says: “You need access to the email address associated with your Spotify account to open the password reset link we email you.”',
            '<strong>Verification:</strong> Spotify’s <a href="https://support.spotify.com/us/article/verify-email-address/">email verification page</a> says: “For security, we sometimes ask you to verify your email address.” It then sends “a verification link to the email address registered to your Spotify account.”',
            '<strong>Receipts and account recovery:</strong> a paid plan produces payment emails and billing notices. We did not find an official Spotify page we could read that spells out where receipts go, so treat this as the general pattern, not a quoted rule.',
          ] },
          { p: 'Spotify’s own sign-up page did not state whether sign-up itself requires email verification, so we do not claim either way.' },
        ],
      },
      {
        id: 'spotify-lose',
        heading: 'What you lose when the temp inbox expires',
        blocks: [
          { p: 'When the timer on a temporary inbox runs out, the mailbox is gone for good. If your only route to a reset link is that address, Spotify’s help tells you the fallback when you cannot reach the old email: try to regain access to it, and if that fails, make a new account. A new account does not carry over playlists, followed artists or a subscription history.' },
          { p: 'For a paid account the stakes are higher. Billing notices, plan changes and any family-plan invitations arrive by email, and a dead mailbox means you miss all of them while the charges continue. That is why we advise a real address for Premium and for a family plan, where one account owner is responsible for other people’s access.' },
        ],
      },
      {
        id: 'spotify-choose',
        heading: 'Temp inbox, alias or real email: a quick decision table',
        blocks: [
          { ul: [
            '<strong>Trying the free tier, with nothing saved that you mind losing:</strong> a temp inbox is acceptable. Expect to lose the account if you forget the password.',
            '<strong>An account with playlists, followed artists or years of listening history:</strong> an alias that forwards to a mailbox you control, or your real email. You keep the reset route.',
            '<strong>Paid Premium:</strong> real email, or a lasting alias you can still reply from. Receipts and billing notices need a mailbox that outlives the inbox.',
            '<strong>Family plan owner:</strong> real email only. Other people’s access depends on this account.',
            '<strong>Testing your own app’s signup email:</strong> a temp inbox is a good fit, and our <a href="/guides/testing-signup-emails/">signup-email testing guide</a> covers it.',
          ] },
        ],
      },
      {
        id: 'spotify-change',
        heading: 'How to change your Spotify email later',
        blocks: [
          { p: 'If you started with a temporary address and can still sign in, change it while the inbox still works. Spotify’s <a href="https://support.spotify.com/us/article/change-email-address/">change email address page</a> lists these steps for the web.' },
          { ol: [
            'Go to <strong>Edit personal info</strong>.',
            'Under <strong>Email</strong>, enter your new email address.',
            'Confirm your password.',
            'Choose <strong>Save profile</strong>.',
          ] },
          { p: 'In the app, open your profile, go to settings, choose the Account section and tap your current email to edit it. The page does not say whether the new address must be verified afterwards, so check your new inbox and run a test password reset to prove the route works.' },
        ],
      },
      {
        id: 'spotify-terms',
        heading: 'What we will not help with',
        blocks: [
          { p: 'We do not help anyone claim repeated free trials with throwaway addresses or run several accounts to get around trial limits. That is against Spotify’s terms, and our own terms prohibit misuse. A temp inbox is for keeping marketing and clutter out of your real mailbox, not for gaming a subscription.' },
        ],
      },
    ],
    faqs: [
      { q: 'Is temp mail safe to use for Spotify?', a: 'The inbox itself is not unsafe, but the account is at risk. Spotify sends password resets to the registered address, so when our timer ends you lose the way back in. Use it only for a free account you can afford to lose. We have not tested our domains with Spotify.' },
      { q: 'Can I sign up for Spotify without my main email?', a: 'Yes, you have choices: an alias that forwards to your real mailbox, a separate permanent address, or signing in with Apple or Google, which Spotify’s login help lists as options. For anything paid, pick an address you will keep for years.' },
      { q: 'Can I use temp mail for a Spotify Premium free trial?', a: 'We advise against it. A trial turns into a paid plan, and receipts and billing notices would go to an inbox that has vanished. Using many addresses to chain trials breaks Spotify’s terms, and we do not support it.' },
    ],
    sources: [
      { title: 'Change your email address', url: 'https://support.spotify.com/us/article/change-email-address/', fact: 'Web steps: Edit personal info, enter new email, confirm password, Save profile; app route via settings, Account.' },
      { title: 'Reset your password', url: 'https://support.spotify.com/us/article/reset-password/', fact: 'You need access to the email address associated with the account to open the emailed reset link; options if access is lost.' },
      { title: 'Verify your email address', url: 'https://support.spotify.com/us/article/verify-email-address/', fact: 'Spotify sometimes asks you to verify your email for security; a link is sent to the registered address.' },
    ],
    unverified: [
      'Whether Spotify accepts or blocks disposable email domains, including ours',
      'Whether Spotify sign-up requires email verification (the sign-up page read did not say)',
      'Where Premium receipts are sent and the exact free-trial eligibility rules (no readable official page found)',
    ],
  },
  {
    slug: 'amazon',
    title: 'Temp Mail for Amazon: Orders, 2SV and Account Recovery',
    heading: 'Temp mail for Amazon: fine for reading one message, wrong for an account that orders',
    description:
      'Temp mail for Amazon: is it safe? See what a temporary email can and cannot do for orders, two-step verification and account recovery, with a checklist.',
    reviewed: '2026-12-21',
    intro:
      'A temporary inbox can receive one message from Amazon while you look around, but it is a poor home for an account that places orders. Orders, returns, invoices and account recovery all carry on after a seven-day inbox is gone, and Amazon’s own recovery steps begin with the phone number or email on the account. This guide separates what Amazon’s help pages say from what we infer.',
    sections: [
      {
        id: 'amazon-uses',
        heading: 'What Amazon uses your account email for',
        blocks: [
          { ul: [
            '<strong>Editing the address:</strong> Amazon’s <a href="https://digprjsurvey.amazon.com/csad/help/node/GSD587LKW72HKU2V">support options page</a> says that from Your Account you can “access all your personal information and order details,” and that <strong>Login &amp; security</strong> is where you go “To edit your name, email, mobile number, or password.”',
            '<strong>Orders and returns:</strong> the same page says Your Orders is where you can “Access, edit, or cancel orders.” “Track a package.” “Start a return or replacement process.” and “Access an invoice.” Your Returns is where you can “check your returns and refund status.”',
            '<strong>Account recovery:</strong> Amazon’s <a href="https://digprjsurvey.amazon.com/csad/help/node/GU3SL3GTHLHPDQ2H">recovery page for failed two-step verification</a> tells you to enter “the phone number or email associated to your account” and then follow the on-screen steps.',
          ] },
          { p: 'None of the pages we read says which emails Amazon sends for orders, shipping or receipts, or where they go, so this guide makes no claim about them.' },
        ],
      },
      {
        id: 'amazon-risk',
        heading: 'Where a temporary inbox is fine and where it is risky',
        blocks: [
          { ul: [
            '<strong>Fine: testing the emails your own store or app sends.</strong> A receive-only inbox suits that job, and our <a href="/guides/testing-signup-emails/">signup-email testing guide</a> shows how.',
            '<strong>Fine: a single look at one message you will never need again.</strong> Nothing depends on the address afterwards, so it does not matter that it vanishes.',
            '<strong>Risky: an account you will order from.</strong> Order history, returns and invoices sit under the account in Your Orders, and the email on file is one of the two identifiers Amazon’s recovery page asks for.',
            '<strong>Risky: two-step verification.</strong> Amazon’s recovery page says that to protect your account it cannot change your two-step settings until your identity is verified. Our reading is that an inbox that no longer exists gives you nothing to verify with.',
            '<strong>Risky: payment details.</strong> Amazon lists a Payments area “To manage your payment methods and access your transactions.” Do not tie payment methods to an account whose email you may lose.',
          ] },
        ],
      },
      {
        id: 'amazon-steps',
        heading: 'Step by step: a throwaway look at Amazon with an InboxForNow address',
        blocks: [
          { ol: [
            'Ask whether you will order, return or recover anything with this account. If you might, stop here and use an address you keep.',
            'Open the inbox on our <a href="/">home page</a>. A new address lasts 7 days, and each email is deleted 24 hours after it arrives.',
            'Copy the address with the Copy button and paste it into Amazon’s form. The same browser reopens this inbox later. <strong>New address</strong> selects a different one.',
            'Wait for the message. Our inbox highlights a code on the message row when it detects one, but read the message itself before you trust the highlight, and delivery has no fixed arrival time.',
            'If nothing comes, run through the <a href="/guides/email-not-arriving/">missing-email checklist</a> before you request another message.',
            'Right away, sign in to Amazon, open <strong>Your Account</strong> and choose <strong>Login &amp; security</strong>, the area Amazon’s help names for editing your email, and put in an address you keep. Amazon decides what verification that needs.',
            'Press <strong>Delete now</strong> once the permanent address is saved, or simply let the timer run out.',
          ] },
        ],
      },
      {
        id: 'amazon-lifetime',
        heading: 'How long the inbox lives, and why Amazon outlasts it',
        blocks: [
          { p: 'A new InboxForNow address lasts 7 days. While it is live you can renew it, never to more than 7 days ahead, and each email is deleted 24 hours after it arrives. When the timer ends access stops, and a cleanup that runs every 5 minutes hard-deletes the inbox. There is no archive, and an expired inbox cannot be extended or restored.' },
          { p: 'Mail sent to an expired address is rejected as “Inbox not found or expired,” so anything Amazon sends later is lost. Compare that with the jobs Amazon’s page puts under Your Orders and Your Returns: tracking, returns, replacements and invoices. We expect those to come up days or weeks after a purchase, which is our inference rather than an Amazon rule, and even a 7-day address is short next to that.' },
        ],
      },
      {
        id: 'amazon-before',
        heading: 'Before the address expires: a checklist',
        blocks: [
          { ul: [
            '<strong>Swap the email.</strong> Use Login &amp; security to replace the temporary address with one you keep, while you can still read mail sent to the old one.',
            '<strong>Confirm you can reach your orders.</strong> Amazon’s page puts order tracking, returns and invoices under Your Orders, so check that you can open that area after signing in.',
            '<strong>Check your backup route.</strong> Amazon’s recovery page says to “try to sign in with a registered backup method or from a trusted device” before you start recovery, so make sure you have one.',
            '<strong>Copy what you need.</strong> Our inbox drops attachments and keeps nothing after expiry, so note any order number or invoice details you want in your own records.',
            '<strong>Delete the inbox</strong> when you are done, rather than leaving a live address attached to nothing.',
          ] },
        ],
      },
      {
        id: 'amazon-recovery',
        heading: 'If you are already locked out',
        blocks: [
          { p: 'We cannot reopen an expired address, and a new inbox here does not receive mail sent to the old one. Amazon’s recovery page says: “To regain access to your account, you’ll need to verify your identity by signing in.” For two-step problems the page lists these steps.' },
          { ol: [
            'Select <strong>Sign in with Amazon</strong> and enter the phone number or email associated with your account.',
            'Enter your Amazon password. The page says you can also use passkeys or sign-in with a code.',
            'When the two-step code screen appears, select <strong>Didn’t Receive the Code</strong>.',
            'Select <strong>Two-Step Verification Account Recovery</strong> and “Follow the on-screen instructions to complete the verification process to be able to sign in.”',
          ] },
          { p: 'Do not open a second Amazon account to get around a lockout. A second account is a different account and does not give you back the first one.' },
        ],
      },
      {
        id: 'amazon-terms',
        heading: 'What we will not help with',
        blocks: [
          { p: 'We do not help anyone create accounts to sidestep an Amazon restriction or to post fake reviews. Amazon’s own rules decide what is allowed there and we have not quoted them here. Our terms rule out ban evasion and signing up where a platform explicitly prohibits disposable email, and a throwaway address is for keeping clutter out of your inbox, not for gaming a retailer.' },
        ],
      },
    ],
    faqs: [
      { q: 'Is temp mail safe to use for Amazon?', a: 'The inbox itself is not unsafe, but an Amazon account tied to it is at risk. Amazon’s recovery page asks for the phone number or email on the account, and an expired inbox cannot take part in that. Use it only for a one-off look, never for an account that orders. We have not tested our domains with Amazon.' },
      { q: 'Can a temporary email handle Amazon two-step verification?', a: 'No. Our inbox is receive-only and cannot stand in for a registered backup method or a trusted device, which Amazon’s recovery page says to try first. We have not confirmed which two-step methods Amazon offers, so we do not list them here.' },
      { q: 'What happens to my Amazon orders if the inbox expires?', a: 'Amazon’s help places order tracking, returns and invoices under Your Orders in the account, not in the mailbox. You can still sign in with the method you used, but messages sent to the dead address are lost and cannot be recovered by us.' },
      { q: 'How long will an InboxForNow address keep working for Amazon?', a: 'It lasts 7 days, renewable while it is live, and any Amazon email is deleted 24 hours after it arrives. That is far shorter than the life of an Amazon account.' },
      { q: 'How do I change the email on my Amazon account?', a: 'Amazon’s help says Login & security under Your Account is where you edit your email, name, mobile number or password. Do it while you can still read the old inbox, then follow whatever verification Amazon asks for.' },
    ],
    sources: [
      { title: 'Support Options and Customer Service', url: 'https://digprjsurvey.amazon.com/csad/help/node/GSD587LKW72HKU2V', fact: 'Your Orders covers access, tracking, returns and invoices; Login & security is where you edit name, email, mobile number or password; Payments manages payment methods.' },
      { title: 'Recover Your Account after Two-Step Verification Fails', url: 'https://digprjsurvey.amazon.com/csad/help/node/GU3SL3GTHLHPDQ2H', fact: 'Try a registered backup method or trusted device first; recovery requires verifying your identity; steps from the sign-in screen.' },
    ],
    unverified: [
      'Whether Amazon accepts or blocks disposable email domains, including ours',
      'Which emails Amazon sends for orders, shipping and returns, and where it sends them',
      'Which two-step verification methods Amazon offers (the help page that lists them had no readable text)',
      'Amazon’s exact rules on multiple accounts and reviews',
    ],
  },
  {
    slug: 'twitter',
    heading: 'Temp mail for X (Twitter): what an email does for an account you want to keep',
    description:
      'Temp mail for Twitter, now X: what the email on an account does, when a 7-day inbox is fine, and when it puts your handle at risk.',
    reviewed: '2026-12-23',
    intro:
      'On a social network such as X, formerly Twitter, the email on an account usually does three jobs: it confirms the address is yours, it is a route back in after a forgotten password, and it carries notices. A temporary inbox can catch the first message, but it cannot do the later jobs once it expires, so it suits only an account you would not miss. Where X’s own Privacy Policy or Terms of Service settle a point, this guide links to them; the rest is general guidance and is marked as such.',
    sections: [
      {
        id: 'twitter-role',
        heading: 'What an email address does on an account like this',
        blocks: [
          { ul: [
            '<strong>Confirmation:</strong> a code or link that shows the address is really yours, which some features of a site can depend on.',
            '<strong>Recovery:</strong> the usual way back into an account after a forgotten password or a lost device, and often the only way.',
            '<strong>Notices:</strong> alerts about sign-ins, changes and messages, if you leave them switched on.',
          ] },
          { p: 'Those three jobs are general patterns. X’s own documents add some specifics:' },
          { ul: [
            '<strong>Email or phone at signup:</strong> X’s <a href="https://x.com/en/privacy">Privacy Policy</a> lists what you must provide to create an account: a display name, a username, a password, an email address or phone number, a date of birth and your display language, plus sign-in details if you use a third-party login.',
            '<strong>Kept while the account exists:</strong> the same policy says X keeps your email address for the duration of your account.',
            '<strong>Used for account notices:</strong> X’s <a href="https://x.com/en/tos">Terms of Service</a> say that if it suspends or terminates an account, it will make reasonable efforts to notify you at the account’s email address or the next time you try to sign in. Prolonged inactivity is one of the listed reasons.',
          ] },
          { p: 'We have not reviewed X’s Help Center, so the exact steps for confirming an address or resetting a password are not covered here. Look them up there before you rely on them.' },
        ],
      },
      {
        id: 'twitter-fit',
        heading: 'What a disposable address is fine for, and what it is risky for',
        blocks: [
          { ul: [
            '<strong>Fine: a message you read once.</strong> A confirmation code or link you use within minutes, on an account you are prepared to abandon.',
            '<strong>Fine: checking how your own app’s email looks.</strong> Our inbox renders sanitized HTML with external images blocked, which is enough to review a message you control.',
            '<strong>Risky: account recovery.</strong> A reset message sent to a deleted inbox is lost, and nobody can resend it for you.',
            '<strong>Risky: a second sign-in step.</strong> X’s <a href="https://x.com/en/tos">Terms of Service</a> tell you to use two-factor authentication “via an authenticator app or security key.” An email inbox is neither.',
            '<strong>Risky: anything with a payment attached.</strong> If a platform sells a paid tier, receipts and billing notices would go to the address on file, and a dead mailbox misses them while charges continue. We have not confirmed where X’s own receipts go.',
          ] },
        ],
      },
      {
        id: 'twitter-risk',
        heading: 'The risk: losing a handle with the inbox',
        blocks: [
          { p: 'If the only way back into an account is an address that no longer exists, a forgotten password or a new phone can end in a lost account. Followers, saved posts, direct messages and a handle that other people link to go with it, and nobody on our side can reopen an expired inbox or read its messages.' },
          { p: 'Deactivating is time-limited too. X’s <a href="https://x.com/en/privacy">Privacy Policy</a> says an account that was deactivated by accident or wrongfully can still be restored for up to 30 days. The Terms also let X reclaim usernames, so do not count on a handle waiting for you.' },
          { p: 'The cost rises with the account’s value to you. A profile opened to read one thread costs little to lose. A profile you use for work, a community or a creator audience costs a great deal, and a lost handle is hard to explain to the people who follow it.' },
        ],
      },
      {
        id: 'twitter-choose',
        heading: 'Temp inbox, alias or real email: a quick decision table',
        blocks: [
          { ul: [
            '<strong>Reading a link that wants an address first, with nothing to save:</strong> a temporary inbox is fine.',
            '<strong>A test account for an app or integration you are building:</strong> a temporary inbox is a good fit, and our <a href="/guides/testing-signup-emails/">signup-email testing guide</a> covers the checks.',
            '<strong>A personal account you will use for months:</strong> an alias that forwards to a mailbox you control lets you change the destination later without touching the account.',
            '<strong>A work, brand or community account:</strong> your real mailbox, with a strong password and any second sign-in step the platform offers.',
          ] },
        ],
      },
      {
        id: 'twitter-lifetime',
        heading: 'How long the inbox lives, and why that matters for a social signup',
        blocks: [
          { p: 'A new InboxForNow address lasts 7 days, and you can renew it to a full 7 days again while it is live. Your messages go sooner: each email is deleted 24 hours after it arrives. When it ends, access stops and a cleanup that runs every 5 minutes hard-deletes the inbox. It cannot be restored.' },
          { p: 'Verification messages have no fixed arrival time, so a short timer is a real risk during a signup. Extend before you begin, not after the message is late. A signup is also only the start of an account’s life, and an inbox measured in minutes or hours cannot cover the password resets and notices that come later.' },
        ],
      },
      {
        id: 'twitter-steps',
        heading: 'Step by step: starting with an inbox you can lose',
        blocks: [
          { ol: [
            'Decide whether you would miss this account. If so, use a lasting address from the start.',
            'Use the inbox further down this page. The address lasts 7 days, so the timer is not racing the form.',
            'Copy the address with the Copy button and paste it into the signup, in another tab.',
            'Open the message as soon as it lands, enter the code or follow the link, and save your login in a password manager.',
            'If nothing arrives, use the <a href="/guides/email-not-arriving/">missing-email checklist</a> before asking for another message.',
            'Plan the move to a lasting address now, before you spend time building the account.',
          ] },
        ],
      },
      {
        id: 'twitter-move',
        heading: 'Before the inbox expires: moving to a permanent email',
        blocks: [
          { ul: [
            '<strong>Change the address while the old one works.</strong> Open the account settings, find the email option, add the lasting address and finish any verification step. X’s help pages hold the exact steps and we have not reviewed them, so follow those.',
            '<strong>Prove the new route.</strong> Request a password reset and confirm the message reaches the lasting address.',
            '<strong>Add a second sign-in step</strong> with an authenticator app or security key, the two methods X’s Terms name.',
            '<strong>Delete the temporary inbox</strong> with <strong>Delete now</strong> once the change is confirmed.',
          ] },
        ],
      },
      {
        id: 'twitter-rules',
        heading: 'What we will not help with',
        blocks: [
          { p: 'We do not support using throwaway addresses to run spam or bot accounts, harass people, or get back onto a platform after a suspension. X’s <a href="https://x.com/en/privacy">Privacy Policy</a> says it may keep the email address or phone number used to create a suspended account indefinitely, to stop repeat offenders opening new ones, and our terms prohibit ban evasion and abuse. A temporary address is for keeping clutter out of your inbox, not for manipulating a network.' },
        ],
      },
    ],
    faqs: [
      { q: 'Can I use temp mail to sign up for X (Twitter)?', a: 'X’s Privacy Policy says an account needs an email address or a phone number, so an email can be enough on paper. You can try an InboxForNow address for an account you would not mind losing. We have not tested our domains with X, and an expired inbox cannot receive a password reset, so avoid it for any account with followers, messages or a handle you care about.' },
      { q: 'What happens to an X account if its temporary inbox expires?', a: 'The account may keep existing, but a forgotten password could leave you with no route back in, because the reset message would go to a mailbox nobody can open. Add a lasting address while the temporary one still works.' },
      { q: 'Does X block temporary email addresses?', a: 'We do not know. X’s Terms of Service and Privacy Policy do not mention disposable addresses, we have not reviewed its Help Center, and we have not tested our domains, so we make no claim either way. A site that rejects an address does not guarantee a new one on the same domain will fare differently.' },
      { q: 'Can an email inbox handle two-factor sign-in for X?', a: 'Do not plan on it. X’s Terms of Service tell users to use two-factor authentication through an authenticator app or security key, and an email inbox is neither. Set one of those up on any account you want to keep.' },
      { q: 'Do I need a phone number to create an X account?', a: 'X’s Privacy Policy asks for an email address or a phone number, not both. That describes what you provide to open an account; X may still ask for more later, and we have not tested its signup form.' },
      { q: 'Is it okay to make several X accounts with temp mail?', a: 'Not to spam, run bots, harass people or return after a suspension. Our terms prohibit that kind of misuse, X’s own rules govern what is allowed on its platform, and we do not help with it.' },
      { q: 'How long does an InboxForNow address last for a social signup?', a: 'It lasts 7 days in the browser that created it, and you can renew it while it is live. A signup email itself is deleted 24 hours after it arrives. Once the address expires it is deleted for good.' },
    ],
    sources: [
      { title: 'X Privacy Policy', url: 'https://x.com/en/privacy', fact: 'Effective January 15, 2026: what an account needs, how long the email is kept, suspended-account identifiers and the 30-day restore window.' },
      { title: 'X Terms of Service', url: 'https://x.com/en/tos', fact: 'In force from October 9, 2026, with an update due January 17, 2027: notices by account email, inactivity, usernames and two-factor methods.' },
    ],
    unverified: [
      'Whether X accepts or blocks disposable email domains, including ours',
      'Whether X’s signup form asks for a phone number after you give an email address',
      'X’s exact steps for confirming or changing the email on an account',
      'X’s current rules wording on multiple accounts, automation and suspensions',
    ],
  },
  {
    slug: 'steam',
    title: 'Temp Mail for Steam: Steam Guard Codes and Lockout Risk',
    heading: 'Temp mail for Steam: Steam Guard sends its codes to the address you register',
    description:
      'Temp mail for Steam: is it safe? Steam Guard codes go to your registered email, so an expired inbox can lock you out. See the steps, timing and a checklist.',
    reviewed: '2026-12-21',
    intro:
      'Steam sends its Steam Guard codes to the email address registered on the account, and Steam’s own help warns that a password “can be reset with access to your email account.” A seven-day temporary inbox therefore suits almost nothing you would want to keep on Steam, because a game library, purchases and items all outlive the inbox. This guide quotes Steam’s help pages and marks where we are inferring.',
    sections: [
      {
        id: 'steam-role',
        heading: 'What Steam does with your email',
        blocks: [
          { ul: [
            '<strong>Sends Steam Guard codes:</strong> Steam’s <a href="https://help.steampowered.com/en/wizard/HelpWithSteamGuardCode">code help page</a> says “Steam Guard emails are sent to the last email address registered for your Steam account.”',
            '<strong>Asks for a code on new devices:</strong> Steam’s <a href="https://help.steampowered.com/en/faqs/view/06B0-26E6-2CF8-254C">Steam Guard FAQ</a> says that when Steam Guard is enabled “you’ll need to provide a special code to login from an unrecognized device.”',
            '<strong>Turns Guard on by default:</strong> the FAQ says Steam Guard “is enabled by default on your Steam account if your email is verified and you have restarted Steam twice on your computer since verifying your email.”',
            '<strong>Resets passwords:</strong> the FAQ says a password “can be reset with access to your email account.”',
          ] },
          { p: 'Steam puts the dependence plainly: “Steam Guard protects your Steam account by requiring access to your verified email account. This second layer of security depends on your email account also being secure.”' },
        ],
      },
      {
        id: 'steam-risk',
        heading: 'What goes wrong when a temporary inbox expires',
        blocks: [
          { p: 'Once the inbox is deleted, Steam’s emails to that address are rejected. Sign in from a new computer and Steam asks for a code you can no longer receive. The FAQ also says that deauthorizing a device means “a Steam Guard code will be required” the next time it logs in, and that programs which clear internet history or block cookies can make Steam treat the same device as new again and again.' },
          { p: 'The recovery route has the same dependency. Steam’s <a href="https://help.steampowered.com/en/wizard/HelpWithLoginInfo?issueid=409&reset=2">account-email help</a> opens by asking you to “Enter your account name, previous email address or phone number.” An address that has been deleted is not something we can reopen, and a new inbox here is a different mailbox.' },
        ],
      },
      {
        id: 'steam-choose',
        heading: 'Temp inbox, real email or phone app: a quick decision table',
        blocks: [
          { ul: [
            '<strong>Testing emails that your own game or launcher sends:</strong> a temporary inbox is a good fit, and our <a href="/guides/testing-signup-emails/">signup-email testing guide</a> covers it.',
            '<strong>A throwaway account you will never sign in to again:</strong> tolerable, as long as you accept that any later login from a new device will ask for a code at an address you no longer have.',
            '<strong>An account with games, purchases or items:</strong> use a real email you will keep for years.',
            '<strong>Maximum protection:</strong> Steam’s FAQ says getting codes by phone “provides the best level of Steam account security because you’re authorizing your logins with a physical device that you possess.” An email inbox cannot supply those app codes.',
          ] },
        ],
      },
      {
        id: 'steam-steps',
        heading: 'Step by step: getting a Steam Guard email code with an InboxForNow address',
        blocks: [
          { ol: [
            'Use the same live inbox, on our <a href="/">home page</a>, whose address is registered on the account. A new address here is a different mailbox and receives nothing meant for the old one.',
            'Check the timer first. Steam’s code help says to “Wait up to 30 minutes for the email to be delivered,” so press <strong>Renew 7 days</strong> if less than an hour remains.',
            'Sign in to Steam, then return to this browser when it asks for the code.',
            'Open the newest message. Steam says: “Always ensure that you enter the most recent code sent or generated - older codes will not work!”',
            'If nothing arrives, Steam’s help says to exit Steam and log back in, which “will generate a new verification email.” Its code help adds that if you have waited thirty minutes you should attempt to log in again for a new code.',
            'Steam’s FAQ says to contact Steam “if you have not received the verification email after 3 hours.” Our inbox only lasts that long if you extended it, so extend before you wait.',
            'Copy the code before the timer ends, then replace the registered address with one you keep.',
          ] },
          { p: 'Steam’s code help also lists adding <code>support@steampowered.com</code> and <code>noreply@steampowered.com</code> to your trusted senders and checking your spam filter. Those advise how to set up your own mail client, which this receive-only page does not offer.' },
        ],
      },
      {
        id: 'steam-lifetime',
        heading: 'How long the inbox lives against how long Steam can take',
        blocks: [
          { p: 'Every InboxForNow address begins with 7 days. While it is live you can renew it, though never to more than 7 days ahead, and each email is deleted 24 hours after it arrives. Once the timer ends, access stops and a cleanup that runs every 5 minutes hard-deletes the inbox. Nothing is archived, and an expired inbox cannot be extended or recovered.' },
          { p: 'Set that beside Steam’s own timings. Its code help says a delay of up to 30 minutes is possible, its FAQ puts the point for contacting Steam at 3 hours, and Steam asks for a fresh code whenever it sees an unrecognized device. So a 7-day address covers a delayed code, but it still cannot cover a library you will sign in to for years. Our optional 10-minute address can lapse before that code arrives. That second point is our inference, not a Steam rule.' },
        ],
      },
      {
        id: 'steam-before',
        heading: 'Before the address expires: a checklist',
        blocks: [
          { ul: [
            '<strong>Check the account email.</strong> Steam’s FAQ says “A verified address will be marked as ‘Verified’” on your Account Details page.',
            '<strong>Change it to one you keep</strong> while you can still read mail sent to the old one. Steam’s account-email help is the route; we have not walked through its later steps, so we do not describe them.',
            '<strong>Consider the phone app.</strong> The FAQ says you “need to download and install the free Steam Mobile app” to get codes by phone, and that the email option is under Steam, Settings, Security, Manage Steam Guard.',
            '<strong>Deauthorize shared computers.</strong> If you ticked “remember me” on a public computer, the FAQ says to deauthorize from Account Details, Manage Steam Guard.',
            '<strong>Delete the inbox</strong> with <strong>Delete now</strong> when you are done.',
          ] },
        ],
      },
      {
        id: 'steam-safety',
        heading: 'Stay safe: never hand over a code',
        blocks: [
          { p: 'Steam’s FAQ says “Steam will never ask you to provide any Steam Guard files” and “You should never provide your Steam account or personal information to someone claiming to be from Valve or Steam. Steam Support is exclusively handled through help.steampowered.com.” Treat a code the same way. Anyone with access to the inbox session can read its contents, so do not share a screenshot of the inbox, a code or the address and tab with another person.' },
        ],
      },
      {
        id: 'steam-terms',
        heading: 'What we will not help with',
        blocks: [
          { p: 'We do not help anyone make extra accounts to evade a ban or to cheat in trades. Steam’s own agreement decides what is allowed there and we have not quoted it here. Our terms prohibit ban evasion, and a throwaway address is for protecting your inbox, not for gaming a platform.' },
        ],
      },
    ],
    faqs: [
      { q: 'Is temp mail safe to use for Steam?', a: 'The inbox itself is not unsafe, but the account tied to it is at risk. Steam says its codes go to the registered address and that a password can be reset with access to that email, so an expired inbox can lock you out. We have not tested our domains with Steam.' },
      { q: 'Why is my Steam Guard email not arriving at my temp inbox?', a: 'Check that you are watching the inbox whose address is registered on the account, then give it time: Steam’s code help says to wait up to 30 minutes. Log in again for a fresh code if it still has not come, and make sure the inbox timer has not run out.' },
      { q: 'Can I get Steam Mobile Authenticator codes through an email inbox?', a: 'No. Steam’s FAQ describes phone codes as coming from the Steam Mobile app on a device you possess, which a receive-only email inbox cannot provide.' },
      { q: 'What if my Steam email was a temporary inbox that has expired?', a: 'We cannot restore it or its messages. Use Steam’s account-email help, which asks for your account name, previous email address or phone number, and follow Steam’s instructions. A new temporary address does not recover the old mailbox.' },
      { q: 'Will a temporary inbox last long enough for a Steam code?', a: 'Usually. Steam’s help gives waits of up to 30 minutes on one page and 3 hours on another, and a new InboxForNow address lasts 7 days. The optional 10-minute address is too short unless you add time before you request the code.' },
    ],
    sources: [
      { title: 'Steam Guard', url: 'https://help.steampowered.com/en/faqs/view/06B0-26E6-2CF8-254C', fact: 'Codes are needed for unrecognized devices; enabled by default with a verified email; password can be reset with email access; most recent code only; contact Steam after 3 hours.' },
      { title: 'Steam Guard Code Help', url: 'https://help.steampowered.com/en/wizard/HelpWithSteamGuardCode', fact: 'Steam Guard emails go to the last registered address; wait up to 30 minutes; log in again for a new code.' },
      { title: 'Change my email address', url: 'https://help.steampowered.com/en/wizard/HelpWithLoginInfo?issueid=409&reset=2', fact: 'The account-email help opens by asking for your account name, previous email address or phone number.' },
    ],
    unverified: [
      'Whether Steam accepts or blocks disposable email domains, including ours',
      'The steps in Steam’s account-email help after the account lookup form',
      'Why Steam’s help gives different waits for a missing code (30 minutes on the code page, 3 hours in the FAQ)',
      'Steam Subscriber Agreement wording on multiple accounts and account sharing',
    ],
  },
  {
    slug: 'netflix',
    title: 'Temp Mail for Netflix: What Breaks When It Expires',
    heading: 'Temp mail for Netflix: what stops working when the inbox expires',
    description:
      'Temp mail for Netflix: what the email address is used for, what fails when a 7-day inbox expires, safer alias options and fixes for missing codes.',
    reviewed: '2026-12-22',
    intro:
      'A temporary address is a poor choice for a Netflix account you pay for. Netflix uses the address on the account for sign-in codes, password reset links and Household verification, while an InboxForNow inbox lasts 7 days and is deleted for good once its time runs out. Use a mailbox or alias you will still be able to open months from now.',
    sections: [
      {
        id: 'netflix-uses',
        heading: 'What Netflix uses your email address for',
        blocks: [
          { p: 'The address is more than a signup formality. Netflix’s help pages describe these messages:' },
          { ul: [
            '<strong>Signing in:</strong> on phones and in browsers you can enter your email and receive a <a href="https://help.netflix.com/en/node/311830241325668">4-digit sign-in code</a> that expires after 15 minutes. On some TVs you get a sign-in link instead.',
            '<strong>Verifying the address:</strong> at signup Netflix may send a <a href="https://help.netflix.com/en/node/132104">Verify Email</a> button.',
            '<strong>Resetting a password:</strong> you can ask for a <a href="https://help.netflix.com/en/node/365">reset link</a> by email, or by text if a phone number is on the account. The emailed link expires after 24 hours.',
            '<strong>Household checks:</strong> to <a href="https://help.netflix.com/en/node/128339">update your Netflix Household</a>, Netflix emails a verification link that expires after 15 minutes.',
            '<strong>Account and billing messages:</strong> you can switch off many marketing emails, but Netflix says you <a href="https://help.netflix.com/en/node/25">cannot unsubscribe</a> from account messages such as security alerts and billing.',
          ] },
          { p: 'Choosing a password does not end the need for email. Netflix’s sign-in page notes that a code is still sent by email or text even when you choose to sign in with a password.' },
        ],
      },
      {
        id: 'netflix-expiry',
        heading: 'What breaks when a temporary inbox expires',
        blocks: [
          { p: 'An address here lasts 7 days, you can renew it while it is live, and each email is deleted 24 hours after it arrives. Once time runs out, access ends, mail to the address is rejected, and a cleanup that runs every 5 minutes deletes the inbox and its messages. A Netflix subscription, by contrast, <a href="https://help.netflix.com/en/legal/termsofuse">renews automatically until it is cancelled</a>. These are the problems that gap creates:' },
          { ul: [
            '<strong>Signing in on a new phone or TV:</strong> an emailed code or link has nowhere to go. A password or a verified phone number may still work, but you can no longer count on the email route.',
            '<strong>A forgotten password:</strong> the reset email goes to the dead address. Netflix also offers card-based recovery in some regions, but its <a href="https://help.netflix.com/en/node/365">password help</a> says that route sends the reset email to the address already connected to the account.',
            '<strong>A forgotten temporary address:</strong> random inbox names are hard to remember, and Netflix’s <a href="https://help.netflix.com/en/node/126425">lost-access page</a> sends people who cannot reach their email to customer service.',
            '<strong>Bounced mail:</strong> Netflix shows an <a href="https://help.netflix.com/en/node/23">invalid-email banner</a> when a message bounces or is blocked, and its <a href="https://help.netflix.com/en/node/127200">Household help</a> says an invalid email can hide the options for fixing a blocked TV. Our reading is that an expired inbox, which rejects mail, can lead there.',
          ] },
        ],
      },
      {
        id: 'netflix-household',
        heading: 'Household and temporary access codes go to the account owner',
        blocks: [
          { p: 'If a TV or device shows that it is not part of your Netflix Household, and you are travelling or watching temporarily, Netflix can email a link to a temporary code. Its <a href="https://help.netflix.com/en/node/127200">Household help page</a> says the link goes to the account owner’s email address, the 4-digit code expires after 15 minutes, and there is a limit on how many codes a device can request. If the account has no email on file, a text is offered instead.' },
          { p: 'So the person who controls the mailbox effectively controls these checks. If that mailbox was temporary, nobody can open the message. Netflix says to ask someone with access to the account contacts for the code, to share codes only with members of your Household, and notes that if no one has access, you can change the email or phone number.' },
        ],
      },
      {
        id: 'netflix-fit',
        heading: 'When a temporary address is reasonable, and when it is not',
        blocks: [
          { ul: [
            '<strong>Reasonable:</strong> receiving test messages from a signup flow you are building yourself, or a one-off message from a sender where no account, money or recovery depends on the address.',
            '<strong>Not reasonable:</strong> a paid membership, a family or shared-Household account, an account with viewing history and profiles you care about, or anything you may need to sign back into.',
            '<strong>Not a shortcut to free viewing:</strong> Netflix’s help center states that it <a href="https://help.netflix.com/en/node/16282">does not offer free trials</a>, so a new address does not unlock one.',
          ] },
          { p: 'Netflix’s terms also say the service may not be shared outside your household unless you buy an Extra Member account. A spare address changes none of that, and we do not help with getting around account, sharing or payment rules.' },
        ],
      },
      {
        id: 'netflix-alternatives',
        heading: 'Better options: plus addressing, an alias or a second mailbox',
        blocks: [
          { p: 'If the goal is to keep your main inbox tidy, you can do that without losing the account:' },
          { ul: [
            '<strong>Plus addressing:</strong> Gmail documents <a href="https://support.google.com/mail/answer/22370">adding a tag after your username</a>, such as yourname+netflix@gmail.com. The mail arrives in your normal inbox, where a filter can label or archive it.',
            '<strong>A forwarding alias:</strong> an alias service gives you a separate address that relays to your real mailbox. You can switch it off later, but keep it on while the Netflix account exists.',
            '<strong>A second free mailbox:</strong> a lasting account used only for subscriptions. Save its password, and open it from time to time so it stays in use.',
          ] },
          { p: 'Netflix’s <a href="https://help.netflix.com/en/node/134335">email change page</a> sets two limits worth knowing: the address must be between 4 and 50 characters, so a long alias may not fit, and it cannot already be used on another account.' },
        ],
      },
      {
        id: 'netflix-steps',
        heading: 'Steps: set up Netflix on an address you can keep',
        blocks: [
          { ol: [
            'Pick the address first: your own mailbox, a plus address or an alias that forwards to it.',
            'Enter it at signup. Netflix sends a sign-up link, or you can choose to create a password instead.',
            'Verify the address. If no button arrived, open the Security section of your account, select <strong>Email</strong>, then <strong>Send Link</strong>, and tap <strong>Verify Email</strong> in the message.',
            'Add a phone number on the Account page. Netflix says it <a href="https://help.netflix.com/en/node/244">makes sign-in easier</a> and can help you get back in.',
            'Create a password you use nowhere else and store it in a password manager.',
            'Test the recovery route once: request a reset email at netflix.com/loginhelp and check that it arrives.',
          ] },
        ],
      },
      {
        id: 'netflix-move',
        heading: 'Already used a temporary address? Move the account now',
        blocks: [
          { ol: [
            'If the inbox is still open, renew it before doing anything else. Press <strong>Renew 7 days</strong> on the inbox further down this page.',
            'While signed in to Netflix, go to its <a href="https://help.netflix.com/en/node/134335">Change Email page</a>. Leave any Kids profile first.',
            'Enter a lasting address and complete any identity check Netflix asks for. If that check goes to the temporary inbox, you can still read it while the timer runs.',
            'Look for the confirmation email, then request a password reset to prove the new address works.',
          ] },
          { p: 'If the inbox has already expired, we cannot restore it. A device that is still signed in may let you reach the Change Email page. If not, or if Netflix asks for something you no longer have, contact Netflix customer service. Creating a new inbox here gives you a different address, not the old one.' },
        ],
      },
      {
        id: 'netflix-code',
        heading: 'Netflix code or link not arriving? Check these in order',
        blocks: [
          { ol: [
            'Compare the address on the Netflix screen with the one you copied, character by character.',
            'Allow a couple of minutes. Netflix says <a href="https://help.netflix.com/en/node/529303577956964">most links and codes arrive within 2 minutes</a>.',
            'Look in spam, junk and promotions folders if you use a regular mailbox.',
            'Press <strong>Resend code</strong> once and use only the newest one. Links and codes expire 15 minutes after you request them.',
            'With the account owner’s email or phone, choose <strong>Get Help</strong>, then <strong>Use password instead</strong>.',
            'In a regular mailbox, add info@account.netflix.com to your contacts, which Netflix <a href="https://help.netflix.com/en/node/23">recommends</a> when its mail is being blocked.',
            'On an InboxForNow address, check that the timer is still running and the page is connected. If nothing arrives, the sender may not deliver to our domain, so switch to a lasting address. The <a href="/guides/email-not-arriving/">missing-email checklist</a> covers the rest.',
          ] },
          { p: 'If Netflix says it cannot send another code right now, you may have requested too many. Wait a few minutes before trying again, or sign in with your password.' },
        ],
      },
    ],
    faqs: [
      { q: 'Can I use temp mail for Netflix?', a: 'You can type a temporary address into a form, but we do not recommend it for a Netflix account. Sign-in codes, password resets and Household checks go to that address, and an InboxForNow inbox cannot receive anything after it expires. We have not tested our domains with Netflix.' },
      { q: 'Does Netflix block temporary or disposable email addresses?', a: 'We do not know. The Netflix help pages we read do not state a rule about disposable domains, and we have not run a signup to test ours. Even an address that is accepted today can stop receiving when the timer ends.' },
      { q: 'Can I get a Netflix free trial with a new email address?', a: 'No. Netflix’s help center says it does not offer free trials, although you can change your plan or cancel online at any time. A new email address does not change that.' },
      { q: 'How long is a Netflix sign-in code valid?', a: 'Netflix says sign-in codes and links expire 15 minutes after you request them. Password reset links sent by email last 24 hours. If you asked more than once, use the most recent message.' },
      { q: 'What happens to my Netflix account if the temporary email expires?', a: 'The account is separate from the inbox, so it does not vanish, and billing is handled through your payment method. What you lose is every email route: codes, reset links and Household checks. Change the address from a signed-in device, or contact Netflix customer service.' },
      { q: 'Where is the Netflix Household or temporary access code sent?', a: 'To the email address on the account, which belongs to the account owner, or by text if there is no email on file. If you are not the owner, ask someone in your Netflix Household who can open that mailbox.' },
      { q: 'Can I use a Gmail plus address for Netflix?', a: 'Gmail delivers plus addresses to your normal inbox. The Netflix pages we read neither permit nor forbid them, so send yourself a password reset after signup to confirm delivery, and keep the address within Netflix’s 50-character limit.' },
    ],
    sources: [
      { title: 'How to sign in to Netflix', url: 'https://help.netflix.com/en/node/311830241325668', fact: '4-digit sign-in codes expire in 15 minutes; TVs can use a sign-in link; a code is still sent when you choose a password.' },
      { title: 'Fix issues with sign-in or sign-up codes, links, or one-time passwords', url: 'https://help.netflix.com/en/node/529303577956964', fact: 'Most arrive within 2 minutes and expire after 15; resend, use the newest, or use the password with the owner’s email or phone.' },
      { title: 'Email verification', url: 'https://help.netflix.com/en/node/132104', fact: 'Netflix may ask you to verify your email at signup; the Security section can send a new link.' },
      { title: 'How to change or reset your password', url: 'https://help.netflix.com/en/node/365', fact: 'Reset by email or text; emailed link lasts 24 hours; card recovery, where available, emails the address on the account.' },
      { title: 'How to update a Netflix Household', url: 'https://help.netflix.com/en/node/128339', fact: 'A verification link is sent to the account email and expires after 15 minutes.' },
      { title: 'Your TV/device isn’t part of the Netflix Household', url: 'https://help.netflix.com/en/node/127200', fact: 'Temporary access code links go to the account owner’s email; request limits; invalid email can hide options.' },
      { title: 'How to manage email from Netflix', url: 'https://help.netflix.com/en/node/25', fact: 'Account messages such as security alerts and billing cannot be unsubscribed.' },
      { title: 'Netflix says email address is invalid after sign-in', url: 'https://help.netflix.com/en/node/23', fact: 'The banner follows bounced or blocked mail; lists Netflix sender addresses.' },
      { title: 'How to change your account email address', url: 'https://help.netflix.com/en/node/134335', fact: 'Change Email page, possible identity check, 4 to 50 characters, not used on another account.' },
      { title: 'How to update Netflix account information', url: 'https://help.netflix.com/en/node/244', fact: 'A phone number eases sign-in and recovery; changes are confirmed by email.' },
      { title: 'Forgot or lost access to email or phone number', url: 'https://help.netflix.com/en/node/126425', fact: 'Without access to the email or phone, contact Netflix customer service.' },
      { title: 'Netflix Free Trial', url: 'https://help.netflix.com/en/node/16282', fact: 'Netflix does not offer free trials.' },
      { title: 'Netflix Terms of Use', url: 'https://help.netflix.com/en/legal/termsofuse', fact: 'Automatic renewal until terminated; no sharing outside the household without an Extra Member account.' },
      { title: 'Gmail Help: use Gmail aliases', url: 'https://support.google.com/mail/answer/22370', fact: 'Mail sent to username+tag addresses arrives in the same inbox and can be filtered.' },
    ],
    unverified: [
      'Whether Netflix accepts or blocks disposable email domains, including ours',
      'Whether Netflix accepts plus addresses or any particular alias service',
      'What identity check Netflix asks for before an email change',
      'How menus and recovery options differ by country, device and billing partner',
    ],
  },
  {
    slug: 'chatgpt',
    title: 'Temp Email for ChatGPT: What Breaks When It Expires',
    heading: 'Temp email for ChatGPT: check whether you need one at all',
    description:
      'Temp email for ChatGPT? You may not need an account yet. See what OpenAI emails you, what an expired inbox breaks and how to keep your access.',
    reviewed: '2026-12-22',
    intro:
      'If you only want to try ChatGPT, you may not need an email address: OpenAI says it can be used without an account in supported countries. For an account you plan to keep, use an address you own. OpenAI sends verification links, login codes and password resets there, and its help pages say you cannot change the address yourself once you lose that inbox. An InboxForNow address lasts 7 days, and we have not tested whether ChatGPT delivers to our domains.',
    sections: [
      {
        id: 'chatgpt-without',
        heading: 'Try ChatGPT without an account first',
        blocks: [
          { p: 'OpenAI’s <a href="https://help.openai.com/en/articles/9125172-the-chatgpt-home-page">home page help</a> says you can open chatgpt.com and type a prompt before creating an account. It also sets limits on that route:' },
          { ul: [
            'It works in supported countries. Access can vary by location or network, so you may still be asked to sign up before sending a message.',
            'You get one conversation at a time. Starting a new chat means losing access to the current one.',
            'Chats are not saved to an account. They stay available only for the current session in the same browser.',
            'Saved history, chat sharing, custom instructions and data export need an account.',
          ] },
          { p: 'On training, the same page says to turn off <strong>Improve the model for everyone</strong> under Data controls if you want to opt out, and that the setting is saved in your browser. It also advises against sharing sensitive information. A temporary email address would not change either point.' },
        ],
      },
      {
        id: 'chatgpt-uses',
        heading: 'What OpenAI uses your email address for',
        blocks: [
          { p: 'The address is needed well after signup. OpenAI’s help pages describe these messages and checks:' },
          { ul: [
            '<strong>Verifying a new signup:</strong> OpenAI <a href="https://help.openai.com/en/articles/8505609-ive-received-a-verification-email-i-didnt-request">requires new users to verify their email</a>, using a <strong>Verify email address</strong> link in the message.',
            '<strong>Login checks:</strong> on a new device, from an unusual location or before a sensitive change, you may get a <a href="https://help.openai.com/en/articles/9889414-why-am-i-being-asked-to-verify-my-login">six-digit one-time password</a> by email, or an approval prompt in a signed-in mobile app.',
            '<strong>Password resets:</strong> <a href="https://help.openai.com/en/articles/4936828-resetting-or-changing-your-chatgpt-password">Forgot password</a> sends instructions by email when your login is an email address.',
            '<strong>Your own data:</strong> a <a href="https://help.openai.com/en/articles/7260999-exporting-your-chatgpt-history-and-data">data export</a> is announced by email or SMS when it is ready.',
            '<strong>Account actions:</strong> appeal links for <a href="https://help.openai.com/en/articles/10562188">warnings, suspensions and closures</a> arrive in the notification email.',
          ] },
        ],
      },
      {
        id: 'chatgpt-expiry',
        heading: 'What breaks when a temporary inbox expires',
        blocks: [
          { p: 'Our limits are specific. A new address lasts 7 days. You can renew it while it is live, to no more than 7 days ahead, and it is tied to the browser that created it. A login code or link is deleted 24 hours after it arrives. After the timer ends, incoming mail is rejected and a job that runs every 5 minutes deletes the inbox. OpenAI’s account rules run longer than that:' },
          { ul: [
            '<strong>Login and reset mail has nowhere to go.</strong> OpenAI’s <a href="https://help.openai.com/en/articles/7426629-why-cant-i-log-in-to-chatgpt">login guide</a> says that if you no longer have the inbox, “self-serve troubleshooting won’t help”, and that SMS is not an alternative for email-based login or verification.',
            '<strong>The address is stuck.</strong> The <a href="https://help.openai.com/en/articles/4936827-changing-your-openai-account-email-address">email change page</a> requires access to the current inbox and says OpenAI Support cannot make an exception.',
            '<strong>Exports can outlast the inbox.</strong> OpenAI allows up to 7 days for an export to arrive, and the link then lasts 24 hours. An address created on the day you ask can expire just as the export is sent, so renew it partway through.',
            '<strong>Cancelling gets harder.</strong> A plan bought on the web can be <a href="https://help.openai.com/en/articles/7232927-canceling-your-chatgpt-subscription">cancelled through Support</a> without the inbox, but you must give the account email plus two billing details. App Store and Google Play plans are cancelled in the store.',
          ] },
        ],
      },
      {
        id: 'chatgpt-fit',
        heading: 'When a temporary address is reasonable, and when it is not',
        blocks: [
          { ul: [
            '<strong>Reasonable:</strong> testing the signup or notification emails of an app you are building, or receiving a single message where no account, payment or recovery depends on the address.',
            '<strong>Not reasonable:</strong> a ChatGPT account with history you want, a paid plan, an API Platform login, or anything holding work, study or personal material.',
            '<strong>Not a way around limits:</strong> OpenAI’s <a href="https://openai.com/policies/terms-of-use/">Terms of Use</a> forbid getting around rate limits, restrictions or protective measures. We do not help with that, or with returning after a suspension.',
          ] },
          { p: 'Those terms, in the US version we read, also require you to be at least 13 (or the minimum age in your country), to have a parent’s or guardian’s permission if under 18, to give accurate and complete registration information and not to share your login. They do not mention temporary email by name, and we make no claim about how OpenAI treats it.' },
        ],
      },
      {
        id: 'chatgpt-alternatives',
        heading: 'Better options than a temporary inbox',
        blocks: [
          { ul: [
            '<strong>Your own address.</strong> For personal use, OpenAI <a href="https://help.openai.com/en/articles/9125172-the-chatgpt-home-page">recommends an email address you personally own and control</a>. A work address belongs to your employer, and you lose the account’s data if you lose that mailbox.',
            '<strong>A plus address or alias.</strong> Gmail documents <a href="https://support.google.com/mail/answer/22370">adding a word after your username</a>, such as yourname+chatgpt@gmail.com, which lands in your normal inbox. OpenAI’s <a href="https://help.openai.com/en/articles/9019931-creating-a-new-chatgpt-account-after-deletion">account page</a> itself mentions aliases where your provider supports them.',
            '<strong>Apple’s Hide My Email.</strong> Your account then uses a private relay address that forwards to you. Sign in with the same Apple account each time.',
            '<strong>Phone-only signup.</strong> OpenAI offers it to <a href="https://help.openai.com/en/articles/10388702-phone-only-signups">eligible new users</a>, depending on country or region. Paid plans still require a verified email, and a phone-only password reset needs a device you have used before.',
          ] },
          { p: 'If you want a second account for a separate part of your life, such as work and personal, OpenAI documents <a href="https://help.openai.com/en/articles/20001068-using-multiple-chatgpt-accounts-on-web-and-mobile">switching between accounts</a>. Each needs access you can keep.' },
        ],
      },
      {
        id: 'chatgpt-change',
        heading: 'Already used a temporary address? Move it while the inbox is open',
        blocks: [
          { p: 'Timing matters. OpenAI asks you to wait <a href="https://help.openai.com/en/articles/4936827-changing-your-openai-account-email-address">at least 24 hours after creating the account</a> before changing its email yourself, and a new address here lasts 7 days. If you create the account at 09:05 on Monday, the change is allowed from 09:05 on Tuesday, and the inbox closes the following Monday. That leaves about six days to make the switch.' },
          { ol: [
            'Use the same browser. If fewer than two days remain on the address, press <strong>Renew 7 days</strong> before you start.',
            'After the 24-hour wait, sign in to ChatGPT on the web. The iOS and Android apps cannot change the email.',
            'Open <strong>Settings → Account → Email</strong>. If you see <strong>Add a password first</strong>, add one; accounts created with Google, Microsoft or Apple need this.',
            'Enter a lasting address that is not already on another OpenAI account, then select <strong>Send verification email</strong>. Read any sign-in check sent to the temporary inbox.',
            'Enter the code sent to the new address. You will be signed out everywhere, so sign back in with the new address to confirm it works.',
          ] },
          { p: 'This route is closed to Business, Enterprise and Edu workspace members and SSO accounts, who need their administrator. You can change the address up to 2 times in any 24 hours and 20 times in total, and the old address stays reserved for your account.' },
          { p: 'If the inbox has already expired, a new one here is a different address and cannot recover the old mail. OpenAI says you can create a separate account, but chat history and workspaces will not transfer. If you are still signed in somewhere, copy anything you cannot lose before signing out.' },
        ],
      },
      {
        id: 'chatgpt-login',
        heading: 'Sign-in errors: match the method before the inbox',
        blocks: [
          { p: 'A new email address cannot fix a mismatched sign-in method. OpenAI’s <a href="https://help.openai.com/en/articles/7426629-why-cant-i-log-in-to-chatgpt">login guide</a> suggests these checks:' },
          { ul: [
            '<strong>“Wrong authentication method” or “already a user with email”:</strong> use the method you signed up with: password, Google, Microsoft or Apple.',
            '<strong>“This user already exists” at signup:</strong> you probably started earlier. Log in instead of registering again.',
            '<strong>Not sure which address you used:</strong> search your mailboxes for the original OpenAI welcome or verification email, or check <strong>Settings → Account</strong> while still signed in.',
            '<strong>Account deleted or deactivated:</strong> read the email notice. A temporary inbox or new signup does not reopen it.',
          ] },
        ],
      },
      {
        id: 'chatgpt-code',
        heading: 'ChatGPT code or verification email not arriving?',
        blocks: [
          { ol: [
            'Compare the address on the OpenAI screen with the one you copied.',
            'In a regular mailbox, look in spam, junk and quarantine. OpenAI’s pages name more than one sender: noreply@openai.com, noreply@tm.openai.com and otp@tm1.openai.com. Check your blocked list for them.',
            'Request a new code once and use only the newest. After several wrong entries, wait for the lock to expire before trying again.',
            'Got a welcome email but no verification email? OpenAI says to visit chatgpt.com/auth/login and log in with your signup method.',
            'If push approval fails and <strong>Try with email</strong> appears, choose it. You still need the account inbox.',
            'On InboxForNow, confirm the timer is running and the page is connected. There is no spam folder or allowlist here, so if nothing arrives, stop retrying and use a lasting address. See the <a href="/guides/email-not-arriving/">missing-email checklist</a>.',
          ] },
          { p: 'Treat every code as a password: never send one to someone who asks for it, and do not use a shared screen to read it. Keeping notes on another service too? See how <a href="/use-case/notion/">Notion login codes depend on the inbox</a>.' },
        ],
      },
    ],
    faqs: [
      { q: 'Can I use a temporary email for ChatGPT?', a: 'You can type one into a form, but we do not recommend it for an account you want to keep. Login codes and password resets go to that address, and OpenAI says it cannot change the email for you if you lose the inbox. We have not tested our domains with ChatGPT.' },
      { q: 'Can I use ChatGPT without an email address?', a: 'In supported countries you can chat without any account, one conversation at a time and without saved history. OpenAI also offers phone-only signup to some new users, depending on country or region.' },
      { q: 'Does ChatGPT block disposable email addresses?', a: 'We do not know. The OpenAI help pages and US terms we read do not state a rule about disposable domains, and we have not run a signup with ours. Acceptance at signup would not keep an expired inbox receiving.' },
      { q: 'Does ChatGPT require a phone number?', a: 'OpenAI says phone verification is not generally required to create an account or use ChatGPT. It is required to create a first API key, and it may be requested for some Codex sign-ins. InboxForNow cannot receive text messages.' },
      { q: 'What happens to my ChatGPT account if the temporary email expires?', a: 'The account does not disappear with the inbox, but every email route to it stops: login codes, password resets and self-service address changes. A browser that is still signed in does not restore the inbox.' },
      { q: 'How do I change the email on my ChatGPT account?', a: 'On the web, open Settings, Account, then Email. You need access to the current and new inboxes and an account at least 24 hours old, and social-login accounts must add a password first. Managed and SSO accounts have to ask their administrator.' },
      { q: 'Can I reuse an email address after deleting a ChatGPT account?', a: 'OpenAI says an address can be used again 30 days after a self-requested deletion. Deleted accounts and their chats cannot be restored, and a deactivated account follows a different recovery process.' },
    ],
    sources: [
      { title: 'The ChatGPT home page', url: 'https://help.openai.com/en/articles/9125172-the-chatgpt-home-page', fact: 'Use without an account in supported countries; one conversation; not saved; personal email recommended; training opt-out.' },
      { title: 'Verification email you did not request', url: 'https://help.openai.com/en/articles/8505609-ive-received-a-verification-email-i-didnt-request', fact: 'New signups verify their email through a link.' },
      { title: 'Why am I being asked to verify my login?', url: 'https://help.openai.com/en/articles/9889414-why-am-i-being-asked-to-verify-my-login', fact: 'Six-digit codes by email, app approval, “Try with email”, sender addresses.' },
      { title: 'Why can’t I log in to ChatGPT?', url: 'https://help.openai.com/en/articles/7426629-why-cant-i-log-in-to-chatgpt', fact: 'Sign-in method errors, missing codes, lost inbox access.' },
      { title: 'Resetting or changing your ChatGPT password', url: 'https://help.openai.com/en/articles/4936828-resetting-or-changing-your-chatgpt-password', fact: 'Password reset by email.' },
      { title: 'Changing your OpenAI account email address', url: 'https://help.openai.com/en/articles/4936827-changing-your-openai-account-email-address', fact: 'Both inboxes needed, 24-hour wait, web only, managed accounts excluded, 2 per day and 20 in total.' },
      { title: 'Exporting your ChatGPT history and data', url: 'https://help.openai.com/en/articles/7260999-exporting-your-chatgpt-history-and-data', fact: 'Notice by email or SMS; up to 7 days; not available logged out.' },
      { title: 'Warnings, safety suspensions and closures', url: 'https://help.openai.com/en/articles/10562188', fact: 'Appeal links arrive by email.' },
      { title: 'Canceling your ChatGPT subscription', url: 'https://help.openai.com/en/articles/7232927-canceling-your-chatgpt-subscription', fact: 'Cancellation without the inbox needs billing details; store plans are cancelled in the store.' },
      { title: 'Phone-only signups', url: 'https://help.openai.com/en/articles/10388702-phone-only-signups', fact: 'Eligibility by country; email needed for paid plans; reset needs a used device.' },
      { title: 'Using multiple ChatGPT accounts', url: 'https://help.openai.com/en/articles/20001068-using-multiple-chatgpt-accounts-on-web-and-mobile', fact: 'Account switching keeps accounts separate.' },
      { title: 'Creating a new account after deletion', url: 'https://help.openai.com/en/articles/9019931-creating-a-new-chatgpt-account-after-deletion', fact: '30-day wait to reuse an address; aliases; deactivation differs.' },
      { title: 'What does phone verification look like?', url: 'https://help.openai.com/en/articles/8983040-what-does-phone-verification-look-like', fact: 'Not generally required for ChatGPT; required for a first API key.' },
      { title: 'OpenAI Terms of Use (US)', url: 'https://openai.com/policies/terms-of-use/', fact: 'Minimum age, accurate registration, no credential sharing, no circumventing limits.' },
      { title: 'Gmail Help: use Gmail aliases', url: 'https://support.google.com/mail/answer/22370', fact: 'Words added after the username with a plus sign arrive in the same inbox.' },
    ],
    unverified: [
      'Whether ChatGPT accepts or blocks disposable email domains, including ours',
      'Whether any particular plus address or alias service is accepted at signup',
      'Which verification methods and signup options your account or country will show',
      'Terms outside the US version, including those for the EEA, Switzerland and the UK',
    ],
  },
  {
    slug: 'notion',
    title: 'Temp Mail for Notion: Login Codes and Expiry Risks',
    heading: 'Temp mail for Notion: your login codes may go to that inbox',
    description:
      'Temp mail for Notion can lock you out: login codes go to that address. See what breaks on expiry, how to move your account and fix missing codes.',
    reviewed: '2026-12-22',
    intro:
      'Do not put a Notion workspace you care about on a temporary address. Notion can sign you in with a code sent to your email, and if you have no password, changing the address later may require the old inbox. An InboxForNow address lasts 7 days and cannot be reopened once it expires. We have not tested whether Notion delivers to our domains. If you only need to read a page someone shared publicly, you may not need an account at all.',
    sections: [
      {
        id: 'notion-read',
        heading: 'Only reading a shared page? Skip the signup',
        blocks: [
          { p: 'Notion’s <a href="https://www.notion.com/help/sharing-and-permissions">sharing help</a> says that when a page is set to <strong>Anyone on the web with link</strong>, people can open it even if they are not Notion users. You need to log in only to comment or edit. So try the link first.' },
          { p: 'A private invitation is different: a <a href="https://www.notion.com/help/add-members-admins-guests-and-groups">guest receives an email</a> with a link and signs up if they do not already use Notion. The invitation is tied to the address the sender typed, so give a colleague or client an address you will still have.' },
        ],
      },
      {
        id: 'notion-uses',
        heading: 'What Notion emails to your address',
        blocks: [
          { ul: [
            '<strong>Login codes:</strong> one of the listed <a href="https://www.notion.com/help/log-in-and-out">ways to log in</a> is your email address plus a verification code sent to it.',
            '<strong>New login alerts:</strong> a sign-in from a new device may trigger an email with a <strong>This was not me</strong> option.',
            '<strong>Password reset links:</strong> <a href="https://www.notion.com/help/cant-log-in">Forgot password</a> emails a link.',
            '<strong>Verification codes for new addresses:</strong> each <a href="https://www.notion.com/help/secondary-emails">email you add</a> has to be confirmed, and account notifications go to the primary one.',
            '<strong>Export downloads:</strong> a workspace export arrives as an <a href="https://www.notion.com/help/export-your-content">emailed download link</a>.',
          ] },
        ],
      },
      {
        id: 'notion-expiry',
        heading: 'What breaks when a temporary inbox expires',
        blocks: [
          { p: 'On our side, the clock starts at 7 days. You can renew it while the inbox is live, never beyond 7 days ahead, and only from the browser holding it. A Notion code or export email is deleted 24 hours after it arrives. Once time is up delivery is rejected, and a cleanup task running every 5 minutes removes the mailbox. Your Notion pages keep existing, but these routes can stop working:' },
          { ul: [
            '<strong>Code sign-in.</strong> A new code has nowhere to land. A password, passkey, Google or Apple method you set up earlier may still work.',
            '<strong>Changing the address.</strong> Notion says you can <a href="https://www.notion.com/help/cant-log-in">update it from settings if a password is set</a>. Without one, you may be asked to verify through the old address, and then you cannot finish the change there.',
            '<strong>A full export.</strong> Notion allows up to 30 hours to process one. The link lasts 7 days, but we delete the email carrying it 24 hours after it arrives. If email notifications are off, Notion puts the link in your in-app inbox instead.',
            '<strong>Security warnings.</strong> You will not see an alert about a login you did not make.',
          ] },
        ],
      },
      {
        id: 'notion-fit',
        heading: 'When a temporary address is reasonable, and when it is not',
        blocks: [
          { ul: [
            '<strong>Reasonable:</strong> checking the message your own tool or integration causes to be sent, using made-up data in a workspace you control.',
            '<strong>Not reasonable:</strong> notes, a portfolio, client pages, a team workspace, a paid plan, or anything you would be upset to lose.',
            '<strong>Not for limits or bans:</strong> another address is not a way around plan limits or a restriction on an account, and we do not help with that.',
          ] },
          { p: 'Notion’s <a href="https://notion.notion.site/Personal-Use-Terms-of-Service-00e4e5d0f2b9411cbee6493f15779500">Personal Use Terms</a> say you must be over 13 and may not share your login or password. Business use and some paid plans fall under a different agreement. The personal terms also say an organization that provided your email address may be able to see, manage or claim workspaces you make with it, so keep private notes off a work address.' },
        ],
      },
      {
        id: 'notion-alternatives',
        heading: 'Better options than a temporary inbox',
        blocks: [
          { ul: [
            '<strong>Plus address:</strong> Gmail lets you <a href="https://support.google.com/mail/answer/22370">add a tag to your username</a>, such as yourname+notion@gmail.com. Mail reaches your normal inbox, where a filter can sort it. Notion’s pages do not say whether it accepts these, so confirm the signup code arrives.',
            '<strong>Google, Apple or Microsoft sign-in:</strong> Notion matches these to the <a href="https://www.notion.com/help/log-in-and-out">same email on your Notion account</a>.',
            '<strong>Apple’s Hide My Email:</strong> Notion says this creates a brand new account with a relay address that works only with Notion, forwarding to your Apple email. It cannot later be linked to an account you already have.',
            '<strong>A passkey:</strong> Notion supports <a href="https://www.notion.com/help/passkeys">up to five, with or without a password</a>. Add one after signup, but keep a reachable email as the fallback.',
          ] },
        ],
      },
      {
        id: 'notion-setup',
        heading: 'Steps: set up Notion so one lost inbox does not lock you out',
        blocks: [
          { ol: [
            'Sign up with a mailbox or alias you expect to keep.',
            'Add a second address as a backup: open <strong>Settings</strong>, your profile, then <strong>Manage emails</strong>, enter it and confirm the code. Notion allows <a href="https://www.notion.com/help/secondary-emails">up to 5 secondary emails</a>, and any verified one can log in.',
            'Add a passkey under <strong>Account security</strong>. Organizations that require single sign-on cannot use this.',
            'If you set a password, finish <a href="https://www.notion.com/help/two-step-verification">two-step verification</a> with an authenticator app or text message. Notion removes a new password if you do not.',
            'Store the six single-use backup codes somewhere outside Notion.',
            'Before you rely on it, sign in once with each address to confirm the codes arrive.',
          ] },
          { p: 'Workplace accounts can differ. Enterprise owners can disable secondary emails or limit them to approved domains.' },
        ],
      },
      {
        id: 'notion-lost-email',
        heading: 'Already on a temporary address? Move the account now',
        blocks: [
          { ol: [
            'If the inbox is still open, extend it first with <strong>Renew 7 days</strong>, and stay in that browser.',
            'In Notion, open <strong>Settings</strong>, your profile, then <strong>Manage emails</strong>.',
            'Add a lasting address and enter the code Notion sends there. Answer any check sent to the temporary one while you can still read it.',
            'Use the menu beside the new address to select <strong>Make primary</strong>, following the <a href="https://www.notion.com/help/account-settings">account settings steps</a>.',
            'Log out on one device and sign back in with the new address. Only then remove the old one.',
          ] },
          { p: 'If Notion says the lasting address already belongs to another account, do not delete anything in a hurry. Each address can sit on only one account, so it has to be removed from the other account, or that account deleted. <a href="https://www.notion.com/help/delete-your-account">Deletion is permanent</a> and removes workspaces where you were the only member or admin, so export first.' },
          { p: 'If the temporary inbox has already expired, we cannot restore it. With a Notion password set and a working sign-in, change the email in settings. Without them, try Google, Apple or a passkey if already connected, then contact Notion support from the <a href="https://www.notion.com/help/cant-log-in">login help page</a>. A new inbox here is a different address and receives none of the old codes.' },
        ],
      },
      {
        id: 'notion-login',
        heading: 'Signing in to an existing account',
        blocks: [
          { p: 'Use the method already attached to the account. Besides email codes and passwords, Notion lists passkeys, Google, Apple, Microsoft and, for some Business and Enterprise workspaces, SAML single sign-on. If pages seem to be missing after you log in, check which address you used before creating a new workspace. A backup address only helps if you added it while you still had access.' },
          { p: 'Resetting a password works through an emailed link. If you open it and do not set a new password, Notion says the old one is removed and you sign in with temporary codes, which again depend on the inbox.' },
        ],
      },
      {
        id: 'notion-code',
        heading: 'Notion code not arriving? Work through this',
        blocks: [
          { ol: [
            'Check the address on the Notion screen letter by letter against the one you meant.',
            'In a normal mailbox, search spam and filtered folders, including under any plus tag you used.',
            'Request one new code and enter the latest one only.',
            'Try another method already on the account, such as a passkey or your Google sign-in.',
            'On a work address, ask your administrator whether the mail is being filtered or SSO is required.',
            'With InboxForNow, make sure the timer has time left and the page shows a connection. If the message still never appears, the sender may not deliver to our domain, so use a lasting address. The <a href="/guides/email-not-arriving/">receiving checklist</a> explains each failure.',
          ] },
          { p: 'Never forward or read out a login code to someone who contacts you. Using ChatGPT on the same address? Its <a href="/use-case/chatgpt/">recovery rules differ</a>. Testing emails from your own product instead? Start with the <a href="/guides/testing-signup-emails/">signup and reset test checklist</a>.' },
        ],
      },
    ],
    faqs: [
      { q: 'Can I use temp mail for Notion?', a: 'You can type a temporary address into a form, but we advise against it for any workspace you want to keep. Notion can send login codes there, and an expired InboxForNow mailbox cannot receive them. We have not tested Notion signup with our domains.' },
      { q: 'Does Notion block disposable email addresses?', a: 'We do not know. The Notion help pages and personal terms we read do not give a rule about disposable domains, and we have not run a test signup. Being accepted once would not keep the inbox alive for the next code.' },
      { q: 'Can I view a Notion page without an account or email?', a: 'Yes, if the owner shared it with anyone on the web who has the link. Commenting or editing needs a login, and a private guest invitation goes to the email address the sender chose.' },
      { q: 'Can I change my Notion email if I lost access to the old one?', a: 'Often only if a Notion password is set and you can reach settings. Without a password you may be asked to verify through the old address, which you cannot do once it is gone. Notion support is the remaining option.' },
      { q: 'How many email addresses can one Notion account have?', a: 'Notion allows up to five secondary emails on one account. Each must be verified, any of them can be used to log in, and notifications go to the primary. Enterprise policies can restrict this.' },
      { q: 'What happens to my Notion pages if the temporary email expires?', a: 'Expiry of an inbox does not delete a Notion account or its pages. What you lose is every email route to it, so keep any signed-in session, add a lasting address and export what matters.' },
      { q: 'Should I use my work or school email for personal notes?', a: 'Preferably not. Notion’s personal terms say an organization that issued the address may be able to view, manage or take control of workspaces created with it, and you may lose the mailbox when you leave.' },
    ],
    sources: [
      { title: 'Log in and out of Notion', url: 'https://www.notion.com/help/log-in-and-out', fact: 'Login methods, email codes, Apple private address, new login alerts.' },
      { title: 'Can’t log in to Notion', url: 'https://www.notion.com/help/cant-log-in', fact: 'Password reset link; changing a lost email depends on a password.' },
      { title: 'Secondary emails', url: 'https://www.notion.com/help/secondary-emails', fact: 'Up to 5, verified, one account per address, primary gets notifications, Enterprise limits.' },
      { title: 'Account settings and preferences', url: 'https://www.notion.com/help/account-settings', fact: 'Changing the primary email; password then two-step setup.' },
      { title: 'Two-step verification', url: 'https://www.notion.com/help/two-step-verification', fact: 'Required with a password; six single-use backup codes.' },
      { title: 'Passkeys', url: 'https://www.notion.com/help/passkeys', fact: 'Up to five, with or without a password; not for required SSO.' },
      { title: 'Sharing and permissions', url: 'https://www.notion.com/help/sharing-and-permissions', fact: 'Public links open without a Notion account; editing needs login.' },
      { title: 'Add members, admins, guests and groups', url: 'https://www.notion.com/help/add-members-admins-guests-and-groups', fact: 'Guests get an email link and sign up if new.' },
      { title: 'Export your content', url: 'https://www.notion.com/help/export-your-content', fact: 'Up to 30 hours to process; emailed link expires after 7 days; in-app delivery if email is off.' },
      { title: 'Delete your account', url: 'https://www.notion.com/help/delete-your-account', fact: 'Permanent; sole-member and sole-admin workspaces are deleted.' },
      { title: 'Notion Personal Use Terms of Service', url: 'https://notion.notion.site/Personal-Use-Terms-of-Service-00e4e5d0f2b9411cbee6493f15779500', fact: 'Over 13; no login sharing; organization-issued addresses. Last updated September 29, 2025.' },
      { title: 'Gmail Help: use Gmail aliases', url: 'https://support.google.com/mail/answer/22370', fact: 'Plus-tagged addresses deliver to the same inbox and can be filtered.' },
    ],
    unverified: [
      'Whether Notion accepts or blocks disposable email domains, including ours',
      'Whether Notion accepts plus addresses or particular alias services',
      'How long a Notion login code stays valid, which the login pages we read do not state',
      'Which login and recovery options your workspace, region or plan will show',
    ],
  },
  {
    slug: 'discord',
    title: 'Temp Mail for Discord: Verification and Account Risks',
    heading: 'Temp mail for Discord: the verification link is only the start',
    description:
      'Temp mail for Discord can receive a verification link, but resets and change notices go there too. See what breaks on expiry and how to move.',
    reviewed: '2026-12-22',
    intro:
      'A temporary address is a poor base for a Discord account you want to keep. Discord sends password resets and email-change notices to the address on the account, and its help pages say support cannot change that address for you. An InboxForNow address lasts 7 days and never runs more than 7 days ahead. You can use it to receive a message, but we have not tested whether Discord delivers to our domain, and it cannot receive the text message used for phone verification.',
    sections: [
      {
        id: 'discord-verification',
        heading: 'Which verification step is stopping you?',
        blocks: [
          { p: 'Email verification, phone verification and a server’s entry rules are three different things. Match what is on your screen before asking Discord for another email:' },
          { ul: [
            '<strong>A “Resend Verification Email” or “Verify” banner:</strong> follow <a href="#discord-email">the email steps</a>.',
            '<strong>A request for a phone number:</strong> email cannot answer it. See <a href="#discord-phone">phone verification</a>.',
            '<strong>Verified, but unable to talk in one server:</strong> check <a href="#discord-server">the server’s verification level</a>.',
            '<strong>“Invalid email” or “Email is already registered”:</strong> read <a href="#discord-errors">what each error means</a>.',
          ] },
        ],
      },
      {
        id: 'discord-uses',
        heading: 'What Discord uses your email address for',
        blocks: [
          { p: 'Discord’s <a href="https://support.discord.com/hc/en-us/articles/31676852332439-Discord-Sign-Up-and-Registration-Guide">sign-up guide</a> says registration on desktop asks for an email, username, password and date of birth, while the mobile app takes a phone number or an email. It tells you to check the spelling, because otherwise you will not be able to change the address after registration. After that, the address keeps mattering:' },
          { ul: [
            '<strong>Verification:</strong> Discord <a href="https://support.discord.com/hc/en-us/articles/6181726888215-How-to-Verify-Your-Discord-Account">may require a verified email or phone number</a>. Its <a href="https://support.discord.com/hc/en-us/articles/360057027354-How-to-Log-In-to-your-Discord-Account">login guide</a> warns that leaving an account unverified risks losing access to it.',
            '<strong>Password resets:</strong> <a href="https://support.discord.com/hc/en-us/articles/218410947-How-to-Reset-or-Change-Your-Forgotten-Password-on-Discord">Forgot your password</a> emails the instructions, and support cannot reset the password for you.',
            '<strong>Changing the address:</strong> you <a href="https://support.discord.com/hc/en-us/articles/4423385681175-How-to-Change-your-Discord-Account-s-Email">need the current inbox</a> to move to another one.',
            '<strong>Change notices:</strong> once a new address is confirmed, the old one gets <a href="https://support.discord.com/hc/en-us/articles/27299669812375-My-Discord-Email-was-Changed-and-I-Want-to-Undo-It">an email with a button that reverses the change</a> for 48 hours.',
            '<strong>Inactivity warnings:</strong> accounts <a href="https://support.discord.com/hc/en-us/articles/5106714856215-Inactive-Account-Deletion">unused for 2 years or more may be scheduled for deletion</a>, and the warning can come by email or text.',
          ] },
        ],
      },
      {
        id: 'discord-expiry',
        heading: 'What breaks when a temporary inbox expires',
        blocks: [
          { p: 'A new address here runs for 7 days. While it is live, the browser holding it can renew it, up to 7 days ahead, and each email is deleted 24 hours after it arrives. When time runs out, incoming mail is refused and a sweep that runs every 5 minutes deletes what is left. Your Discord account does not vanish with it, but several ways of protecting it do:' },
          { ul: [
            '<strong>Forgotten password.</strong> The instructions go to a mailbox nobody can open. Discord’s <a href="https://discord.com/terms">Terms of Service</a> say that without the account’s email or phone, it may not be able to restore your access or the servers you created.',
            '<strong>Moving to a better address.</strong> Discord’s <a href="https://support.discord.com/hc/en-us/articles/32557375603479-Discord-Login-Email-Troubleshooting-Guide">troubleshooting guide</a> says support cannot change the email and suggests asking your email provider for temporary access. We cannot reopen an expired inbox.',
            '<strong>Undoing a takeover.</strong> Register on Monday at 09:00 and walk away: the inbox closes the following Monday at 09:00. If someone changes the account email that Wednesday, the reversal notice goes to a closed address and its 48 hours run out unread.',
          ] },
          { p: 'Keeping the inbox alive would mean returning to the same browser at least once a week for as long as you keep the account. One missed week ends it.' },
        ],
      },
      {
        id: 'discord-fit',
        heading: 'When a temporary address is reasonable, and when it is not',
        blocks: [
          { ul: [
            '<strong>Reasonable:</strong> one message that no Discord account depends on, such as a download or newsletter form a community points you to, or checking the mail your own bot dashboard sends.',
            '<strong>Only if losing everything is fine:</strong> a short trial account with no purchases, no server of your own and nobody you need to reach again.',
            '<strong>Not reasonable:</strong> your main account, a server you own or moderate, anything with Nitro or other purchases, or an account used for school, work or a community you care about.',
            '<strong>Not allowed:</strong> Discord’s <a href="https://discord.com/guidelines">Community Guidelines</a> forbid making new accounts to get around a permanent removal, and forbid spam, including supplying account-creation tools for it. We do not help with either.',
          ] },
          { p: 'The Terms of Service, effective December 15, 2026, require you to be at least 13 (or older where your country says so) and to give accurate information and keep it accurate. Our reading is that an address which stops working within a day is hard to square with that. The terms do not mention temporary email by name.' },
        ],
      },
      {
        id: 'discord-alternatives',
        heading: 'Better options than a temporary inbox',
        blocks: [
          { ul: [
            '<strong>A mailbox you keep.</strong> Your everyday address, or a free one used only for chat and games, keeps the clutter apart and still receives resets.',
            '<strong>A plus address.</strong> Google’s Workspace help describes <a href="https://support.google.com/a/users/answer/9282734">adding a plus sign and a word before the @</a>, so mail to yourname+discord lands in your own inbox where a filter can sort it. The Discord pages we read do not say whether such addresses work at signup.',
            '<strong>A verified phone number.</strong> Once it is on the account, Discord lets you log in with it, which gives you a second route in.',
            '<strong>Multi-factor authentication.</strong> Discord supports <a href="https://support.discord.com/hc/en-us/articles/219576828-Setting-up-Multi-Factor-Authentication">passkeys, security keys, authenticator apps and SMS</a>, with single-use backup codes. Save those codes, since support cannot remove MFA. It guards the account but does not replace a working email.',
          ] },
          { p: 'Setting up a game library too? <a href="/use-case/steam/">Steam Guard’s email rules</a> raise the same question in a different way.' },
        ],
      },
      {
        id: 'discord-move',
        heading: 'Already used a temporary address? Move while it is open',
        blocks: [
          { ol: [
            'In the browser holding the inbox, press <strong>Renew 7 days</strong> and stay in that browser.',
            'On desktop or browser, open <strong>User Settings</strong> with the cog, stay on <strong>My Account</strong> and press <strong>Edit</strong> beside your email. On mobile, open <strong>Account</strong> and tap the current address.',
            'Follow the pop-up, reading anything Discord sends to the temporary inbox as you go.',
            'Open the lasting mailbox and complete the verification message sent there.',
            'Expect a notice in the temporary inbox with a <strong>Start Account Recovery</strong> button. If you made the change, do not press it. Its genuine links begin with <code>https://discord.com/wasntme/</code>, and anyone holding the link could reverse your move, so never share it. Delete the temporary inbox when you are done.',
            'Log in once with the new address, then turn on multi-factor authentication and store the backup codes.',
          ] },
          { p: 'If the inbox has already expired, look for a device that is still signed in and try a verified phone number at the login page. A new address from us is a different mailbox and receives none of the old mail.' },
        ],
      },
      {
        id: 'discord-email',
        heading: 'Discord verification email not arriving? Resend it',
        blocks: [
          { ol: [
            'Compare the address on your Discord account with the one you copied, domain included. Creating a new inbox here does not change anything at Discord.',
            'On desktop or browser, open <strong>User Settings</strong> with the cog beside your username and press <strong>Resend Verification Email</strong> under My Account.',
            'On mobile, tap your avatar, open <strong>Account</strong> and tap the <strong>Verify</strong> banner.',
            'Open the message and follow its steps while the inbox still has time left.',
          ] },
          { p: 'Discord’s <a href="https://support.discord.com/hc/en-us/articles/213219267-Resending-Verification-Email">resend instructions</a> suggest allowing notifications@discord.com, support@discord.com and noreply@discord.com, then requesting again from a different device. Discord says its support team cannot send verification emails by hand.' },
          { p: 'This inbox has no spam folder or allowlist to adjust. Resend once, then work through the <a href="/guides/email-not-arriving/">missing-email checklist</a>. If nothing appears, the message may never reach our domain, so use a lasting mailbox.' },
        ],
      },
      {
        id: 'discord-phone',
        heading: 'When Discord asks for a phone number',
        blocks: [
          { p: 'Discord’s <a href="https://support.discord.com/hc/en-us/articles/6181726888215-How-to-Verify-Your-Discord-Account">account verification page</a> says you may be asked for a valid mobile number, for example after joining several servers quickly, messaging many people who are not friends, posting faster than a person could or using third-party clients. The number cannot already belong to another account, and VoIP, burner and landline numbers cannot be used.' },
          { p: 'The code arrives as a text message. No email inbox, temporary or permanent, can receive it.' },
        ],
      },
      {
        id: 'discord-server',
        heading: 'Email verified, but still unable to send messages?',
        blocks: [
          { p: 'Server owners choose a <a href="https://support.discord.com/hc/en-us/articles/216679607-Verification-Levels">verification level</a> that members must meet:' },
          { ul: [
            '<strong>Low:</strong> a verified email.',
            '<strong>Medium:</strong> an email that has been verified for longer than five minutes.',
            '<strong>High:</strong> a verified email, more than five minutes on Discord and more than 10 minutes in that server.',
            '<strong>Highest:</strong> everything in High plus a verified phone number.',
          ] },
          { p: 'Discord says a verified phone number supersedes the other requirements. If you meet the level and still cannot post, ask the server’s admins, because another email will not change their settings.' },
        ],
      },
      {
        id: 'discord-errors',
        heading: 'Sign-up and email errors, and what they mean',
        blocks: [
          { ul: [
            '<strong>Invalid email:</strong> Discord suggests waiting 24 hours before using the same address again, then contacting support. A 7-day address outlasts that wait, but a 10-minute one does not unless you add time.',
            '<strong>Email is already registered:</strong> an address can be tied to <a href="https://support.discord.com/hc/en-us/articles/360043677651--Email-is-Already-Registered-Errors">only one account</a>. Log in to that account instead.',
            '<strong>Email does not exist:</strong> no account uses what you typed. Check the spelling, or log in with your phone number.',
            '<strong>Changing your email too fast:</strong> wait 24 hours before trying again.',
            '<strong>A refusal with no clear reason:</strong> the Discord pages we read publish no list of blocked domains, so we cannot tell you why. Use a mailbox the form takes instead of cycling through new addresses.',
          ] },
          { p: 'Unsure which address your account uses? Discord suggests checking a signed-in device, trying <strong>Forgot your Password</strong> with likely addresses and searching your mailboxes for its messages. Support will not tell you.' },
        ],
      },
    ],
    faqs: [
      { q: 'Can I use temp mail for Discord?', a: 'You can type an InboxForNow address into the form, but we advise against it for any account you want to keep. Password resets and change notices go to that address, and the inbox closes when its timer ends. Delivery from Discord is untested.' },
      { q: 'Does Discord block temporary email addresses?', a: 'We do not know. The Discord help pages, terms and guidelines we read give no rule about disposable domains, and we have not run a test signup with ours. A form taking the address would not keep the inbox alive.' },
      { q: 'What happens to my Discord account if the temp email expires?', a: 'The account stays, but email password resets, email changes and change-reversal notices stop reaching you. Discord says it may be unable to restore access for someone without the account’s email or phone.' },
      { q: 'Can Discord support change my email if the inbox is gone?', a: 'No. Discord states that its support team cannot change the email on an account, and you need the current inbox to change it yourself. A signed-in device does not reopen an expired mailbox.' },
      { q: 'Can InboxForNow verify a Discord phone number?', a: 'No. Our inbox is for email and has no number that could take a text. Discord also says VoIP, burner and landline numbers cannot be used for its phone check.' },
      { q: 'Can I delete a Discord account that uses an expired email?', a: 'If you can still sign in, Discord’s steps delete it from User Settings with your password, plus your MFA code if enabled. You must first hand over or delete servers you own, and deletion takes 15 days to process.' },
    ],
    sources: [
      { title: 'Discord sign-up and registration guide', url: 'https://support.discord.com/hc/en-us/articles/31676852332439-Discord-Sign-Up-and-Registration-Guide', fact: 'Desktop signup fields; phone or email on mobile; check the email spelling; one account per address.' },
      { title: 'How to verify your Discord account', url: 'https://support.discord.com/hc/en-us/articles/6181726888215-How-to-Verify-Your-Discord-Account', fact: 'Email or phone verification, what can trigger it, numbers that cannot be used.' },
      { title: 'How to log in to your Discord account', url: 'https://support.discord.com/hc/en-us/articles/360057027354-How-to-Log-In-to-your-Discord-Account', fact: 'Unverified accounts risk losing access; login by email or verified phone.' },
      { title: 'Resending verification email', url: 'https://support.discord.com/hc/en-us/articles/213219267-Resending-Verification-Email', fact: 'Resend controls, sender addresses to allow, no manual sending by support.' },
      { title: 'Reset or change a forgotten password', url: 'https://support.discord.com/hc/en-us/articles/218410947-How-to-Reset-or-Change-Your-Forgotten-Password-on-Discord', fact: 'Reset instructions go to the account email; support cannot reset it.' },
      { title: 'How to change your account’s email', url: 'https://support.discord.com/hc/en-us/articles/4423385681175-How-to-Change-your-Discord-Account-s-Email', fact: 'Current inbox needed; support cannot change the address; desktop and mobile steps.' },
      { title: 'Undo an email change', url: 'https://support.discord.com/hc/en-us/articles/27299669812375-My-Discord-Email-was-Changed-and-I-Want-to-Undo-It', fact: 'Notice to the original address; recovery link valid for 48 hours and not reissued.' },
      { title: 'Login and email troubleshooting', url: 'https://support.discord.com/hc/en-us/articles/32557375603479-Discord-Login-Email-Troubleshooting-Guide', fact: 'Meaning of email errors, 24-hour waits, forgotten or lost email.' },
      { title: '“Email is Already Registered” errors', url: 'https://support.discord.com/hc/en-us/articles/360043677651--Email-is-Already-Registered-Errors', fact: 'One email address per account.' },
      { title: 'Verification levels', url: 'https://support.discord.com/hc/en-us/articles/216679607-Verification-Levels', fact: 'Requirements for each server level; phone verification supersedes them.' },
      { title: 'Setting up multi-factor authentication', url: 'https://support.discord.com/hc/en-us/articles/219576828-Setting-up-Multi-Factor-Authentication', fact: 'Passkeys, authenticator apps, SMS and backup codes; support cannot remove MFA.' },
      { title: 'Inactive account deletion', url: 'https://support.discord.com/hc/en-us/articles/5106714856215-Inactive-Account-Deletion', fact: 'Accounts unused for 2 years or more may be deleted; warning by email or text.' },
      { title: 'How to delete your Discord account', url: 'https://support.discord.com/hc/en-us/articles/212500837-How-to-Delete-your-Discord-Account', fact: 'Password and MFA needed; server ownership first; 15 days to process.' },
      { title: 'Discord Terms of Service', url: 'https://discord.com/terms', fact: 'Minimum age 13; accurate information; recovery may fail without the email or phone.' },
      { title: 'Discord Community Guidelines', url: 'https://discord.com/guidelines', fact: 'No evading permanent enforcement; no spam or account-creation tools for it.' },
      { title: 'Google Workspace: plus-sign addresses', url: 'https://support.google.com/a/users/answer/9282734', fact: 'A word after a plus sign still delivers to your inbox and can be filtered.' },
    ],
    unverified: [
      'Whether Discord accepts or blocks disposable email domains, including ours',
      'Whether Discord accepts plus addresses or particular alias services',
      'How long a Discord verification or password-reset link stays valid',
      'Whether and when Discord asks you to confirm a new login by email',
      'Which signup and verification prompts your account, device or region will show',
    ],
  },
  {
    slug: 'facebook',
    title: 'Temp Mail for Facebook: Why It Can Lock You Out',
    heading: 'Temp mail for Facebook: one account, so give it an address you keep',
    description:
      'Temp mail for Facebook is risky: you get one personal account and resets go to that address. See what expiry breaks and how to move your email.',
    reviewed: '2026-12-22',
    intro:
      'Do not put your Facebook account on a temporary address. Facebook’s terms tell you to create only one account, and that account leans on its email or phone number for password resets and security alerts. A temporary inbox can receive a confirmation link only while it is open: 7 days at first, and never more than 7 days ahead. We have not tested whether Facebook delivers to our domain. If you already signed up that way, the steps to move are below.',
    sections: [
      {
        id: 'facebook-signup',
        heading: 'What Facebook asks for when you sign up',
        blocks: [
          { p: 'Facebook’s <a href="https://www.facebook.com/help/188157731232424">account creation steps</a> say you must be at least 13. On a computer you go to facebook.com, choose <strong>Create new account</strong>, enter your name, email or mobile number, password, date of birth and gender, then confirm the contact you gave.' },
          { p: 'For email, <a href="https://www.facebook.com/help/223900927622502">confirming means opening the link</a> in the message Facebook sends; for a mobile number it is a code by text. Facebook says you may not be able to use the account until you confirm, and an unconfirmed account may be deleted after one year of inactivity.' },
          { p: 'An email address can belong to only one account. Facebook’s page on <a href="https://www.facebook.com/help/175050382551472">signup problems with email</a> adds that keeping more than one personal account is against its Community Standards.' },
        ],
      },
      {
        id: 'facebook-uses',
        heading: 'What Facebook uses your email for afterwards',
        blocks: [
          { ul: [
            '<strong>Resetting a password:</strong> a <a href="https://www.facebook.com/help/213395615347144">reset link goes to your email</a>, and you can only reset a limited number of times a day.',
            '<strong>Finding your account:</strong> if you lose access to the email or the phone number on it, Facebook says <a href="https://www.facebook.com/help/297947214257999">you can use the other one to look it up</a>.',
            '<strong>Safety alerts:</strong> the same page lists notices about account activity, including unrecognized logins, and an extra way to verify yourself at a security checkpoint.',
            '<strong>Adding a new contact:</strong> a <a href="https://www.facebook.com/help/162801153783275">confirmation code goes to the new address</a>.',
          ] },
          { p: 'People often reach for temp mail to avoid tracking, so note that Facebook also says it uses contact information to help improve its ads services. It offers controls over who can see your contact details and who is shown your profile because of them. A separate mailbox you own limits what else is tied to that address without risking your way back in.' },
        ],
      },
      {
        id: 'facebook-expiry',
        heading: 'What happens when the temporary inbox expires',
        blocks: [
          { p: 'On InboxForNow, the clock starts at 7 days, and renewing never leaves more than 7 days remaining. A Facebook alert is deleted 24 hours after it arrives, even sooner than the address. After the clock runs out, new mail bounces and a cleanup job that runs every 5 minutes removes the mailbox. The Facebook account is separate, so here is what is left stranded:' },
          { ul: [
            '<strong>An unconfirmed signup.</strong> The confirmation link disappears with the inbox, and you would have to put a different contact on the account.',
            '<strong>Password reset links.</strong> They are sent to a mailbox that no longer exists.',
            '<strong>Login alerts.</strong> Someone else signing in would not produce a warning you can read.',
            '<strong>Recovery.</strong> Facebook has a route for people without their email, but it asks you to prove the account is yours and its help page does not promise success.',
          ] },
          { p: 'Say you sign up at 18:00 on a Friday. The inbox closes at 18:00 the next Friday. If you forget your password the Thursday after that, it has been gone for six days. Holding it open for a year would take at least 52 renewals from the same browser, with no week missed.' },
        ],
      },
      {
        id: 'facebook-fit',
        heading: 'When a temporary address is reasonable, and when it is not',
        blocks: [
          { ul: [
            '<strong>Reasonable:</strong> a one-off message that has nothing to do with your Facebook login, such as a coupon or download form advertised in a post, or checking the email your own website or app sends.',
            '<strong>Not reasonable:</strong> your personal account, anything you use to run a Page, group, ads or Marketplace sales, or an account other apps sign you in through.',
            '<strong>Not allowed:</strong> a throwaway or second account. The <a href="https://www.facebook.com/terms">Meta Terms of Service</a> require one account of your own, the name you use in everyday life and accurate information. If your account is disabled for a violation, you agree not to create another without permission. We do not help with either.',
          ] },
          { p: 'We know of no good reason to put a personal Facebook account on an address that expires. If you were thinking of an extra profile instead, Facebook says <a href="https://www.facebook.com/help/177166961075240">additional profiles can no longer be created</a> and will be permanently deleted after January 15, 2027.' },
        ],
      },
      {
        id: 'facebook-alternatives',
        heading: 'Better options than a temporary inbox',
        blocks: [
          { ul: [
            '<strong>A mailbox for social accounts.</strong> A free address used only for these keeps promotions away from your main inbox and will still be there for a reset.',
            '<strong>A tagged Gmail-style address.</strong> Google documents that <a href="https://support.google.com/a/users/answer/9282734">a word added after a plus sign</a> still delivers to your own inbox, where you can filter it. The Facebook pages we read do not say whether signup takes such addresses.',
            '<strong>Your mobile number.</strong> Facebook lets you sign up with one instead of email. InboxForNow cannot receive text messages, so this has to be a phone you control.',
            '<strong>A second contact.</strong> Adding another email or number you own gives you something to fall back on if one is lost.',
          ] },
          { p: 'Setting up Instagram as well? It <a href="/use-case/instagram/">warns about the same recovery problem</a> at signup. For chat communities, see how <a href="/use-case/discord/">Discord handles temporary addresses</a>.' },
        ],
      },
      {
        id: 'facebook-move',
        heading: 'Signed up with temp mail? Move it while the inbox is open',
        blocks: [
          { p: 'Press <strong>Renew 7 days</strong> first and stay in that browser. Then pick the route that matches your account.' },
          { p: '<strong>Not confirmed yet:</strong> Facebook documents a fix for a <a href="https://www.facebook.com/help/211541112212070">wrong signup email</a> which, in our reading, suits this case too. Go to <code>facebook.com/confirmemail.php</code>, choose <strong>Update Contact Info</strong>, enter a lasting email or mobile number, click <strong>Add</strong> and confirm it.' },
          { p: '<strong>Already confirmed</strong>, on a computer:' },
          { ol: [
            'Click your profile picture, then <strong>Settings &amp; privacy → Settings → Accounts Center → Personal details → Contact info</strong>.',
            'Choose <strong>Add new contact → Add email</strong>, enter the lasting address, pick the account and click <strong>Next</strong>.',
            'Enter the confirmation code from the new mailbox.',
            'Make the new address your primary one. Facebook says you can change which email is primary.',
            'Select the temporary address and <strong>Delete email</strong>. You may be asked for your Facebook password.',
            'Sign out on one device and back in with the new address before you let the old inbox go.',
          ] },
          { p: 'Facebook’s page describes changing an address as removing one and adding another. We put adding first so the account is never left relying on nothing you can read. Facebook also says it is moving people to Meta Accounts, so menu names may differ for you.' },
        ],
      },
      {
        id: 'facebook-lost',
        heading: 'Inbox already expired? What Facebook offers',
        blocks: [
          { ol: [
            'If any device is still signed in, add a lasting address under Contact info before you sign out.',
            'Try every other email or phone number that might be on the account.',
            'On a device you have used for Facebook before, open <code>facebook.com/login/identify</code> and search for the account.',
            'Choose <strong>No longer have access to these?</strong> if it appears (you may see <strong>Forgot account?</strong> or <strong>Recover</strong> instead) and follow the prompts. Any new contact you give must not have been used on your Facebook account before.',
            'If you think someone else got in, start at <code>facebook.com/hacked</code> on a familiar device.',
          ] },
          { p: 'These come from Facebook’s <a href="https://www.facebook.com/help/132243923516844">recovery page for a lost email or phone</a>. It also suggests asking your email provider to restore the mailbox, which we cannot do: an expired InboxForNow address is deleted, and opening a new one gives you a different address.' },
        ],
      },
      {
        id: 'facebook-code',
        heading: 'Facebook confirmation email or code not arriving?',
        blocks: [
          { ol: [
            'Check the address letter by letter. If it was wrong, correct it with Update Contact Info.',
            'In a regular mailbox, look in spam or junk; Facebook says Gmail users should also <a href="https://www.facebook.com/help/224320090914202">check the Social tab</a>.',
            'Waiting on a reset code? Facebook advises checking your connection, waiting a few minutes and <a href="https://www.facebook.com/help/105487009541643">requesting a new one</a>.',
            'On InboxForNow, confirm the timer is running. There is no spam folder or Social tab here. If nothing arrives, switch to a lasting mailbox or a mobile number and see the <a href="/guides/email-not-arriving/">missing-email checklist</a>.',
          ] },
          { p: 'Before you click anything in an ordinary mailbox, <a href="https://www.facebook.com/help/1634546593478660">check the sender</a>. Facebook lists fb.com, facebook.com, facebookmail.com, instagram.com, meta.com and metamail.com, plus their subdomains, and says it will never ask for your password by email.' },
          { p: 'If you get a message about an account you never made, someone may have typed your address by mistake. Facebook says it <a href="https://www.facebook.com/help/174210495970197">is not added to their account unless confirmed</a>.' },
        ],
      },
    ],
    faqs: [
      { q: 'Can I use temp mail for Facebook?', a: 'You can type an InboxForNow address into the signup form, but we advise against it. You are limited to one personal account and its password resets go to that address, which stops existing when the timer ends.' },
      { q: 'Does Facebook block temporary email addresses?', a: 'We do not know. The Facebook help pages and terms we read state no rule about disposable domains, and we have not run a signup with ours. Getting through the form would not keep the inbox open.' },
      { q: 'Can I sign up for Facebook without an email address?', a: 'Yes. Facebook’s signup accepts a mobile number instead, confirmed with a text message code. InboxForNow has no phone numbers, so that number needs to be yours.' },
      { q: 'Can I make a second Facebook account with a temporary email?', a: 'No. Meta’s terms say to create only one account, and Facebook says more than one personal account breaks its Community Standards. We do not help people work around that.' },
      { q: 'How do I recover Facebook if the temporary email no longer exists?', a: 'Try other contacts on the account, then use facebook.com/login/identify on a familiar device and choose the option saying you no longer have access. You must show the account is yours, and success is not guaranteed.' },
      { q: 'How do I change the email on my Facebook account?', a: 'Open Accounts Center, then Personal details and Contact info. Add the new address, confirm the code, make it primary and delete the old one. Do this while you can still read the old inbox.' },
      { q: 'Will Facebook delete an account I never confirmed?', a: 'It may. Facebook says an account that is not confirmed may be deleted after one year of inactivity, and that you might not be able to use it until you confirm.' },
    ],
    sources: [
      { title: 'How to create a Facebook profile', url: 'https://www.facebook.com/help/188157731232424', fact: 'Minimum age 13; email or mobile number at signup, then confirmation.' },
      { title: 'Confirm your email or mobile number', url: 'https://www.facebook.com/help/223900927622502', fact: 'Email link or SMS code; unconfirmed accounts may be deleted after a year of inactivity.' },
      { title: 'Possible issues creating an account with your email', url: 'https://www.facebook.com/help/175050382551472', fact: 'One account per email; no more than one personal account.' },
      { title: 'Change or reset your password', url: 'https://www.facebook.com/help/213395615347144', fact: 'Reset link by email; daily limit on resets.' },
      { title: 'How Facebook uses your email or mobile number', url: 'https://www.facebook.com/help/297947214257999', fact: 'Login, lookup, safety notices, checkpoints and ads services.' },
      { title: 'Add or remove an email', url: 'https://www.facebook.com/help/162801153783275', fact: 'Accounts Center steps, confirmation code, primary address.' },
      { title: 'Change a wrong signup email', url: 'https://www.facebook.com/help/211541112212070', fact: 'Update Contact Info before confirming.' },
      { title: 'Recover without your email or phone', url: 'https://www.facebook.com/help/132243923516844', fact: 'Other contacts, familiar device, proof of ownership, hacked route.' },
      { title: 'Can’t find your confirmation email', url: 'https://www.facebook.com/help/224320090914202', fact: 'Spam, Gmail Social tab, address check, mobile number instead.' },
      { title: 'Recover your account if you can’t log in', url: 'https://www.facebook.com/help/105487009541643', fact: 'What to check when a reset code does not arrive.' },
      { title: 'Check if an email is really from Facebook', url: 'https://www.facebook.com/help/1634546593478660', fact: 'Sender domains; no password requests by email.' },
      { title: 'About email confirmations', url: 'https://www.facebook.com/help/174210495970197', fact: 'Unconfirmed addresses are not added to another person’s account.' },
      { title: 'About additional Facebook profiles', url: 'https://www.facebook.com/help/177166961075240', fact: 'No new additional profiles; deletion after January 15, 2027.' },
      { title: 'Meta Terms of Service', url: 'https://www.facebook.com/terms', fact: 'One account, everyday name, accurate information, no new account after disabling. Effective January 1, 2025.' },
      { title: 'Google Workspace: plus-sign addresses', url: 'https://support.google.com/a/users/answer/9282734', fact: 'Plus-tagged addresses arrive in the same inbox.' },
    ],
    unverified: [
      'Whether Facebook accepts or blocks disposable email domains, including ours',
      'Whether Facebook accepts plus-tagged addresses or particular alias services',
      'How long a Facebook confirmation link or reset code stays valid',
      'Whether account recovery will succeed in any particular case',
      'Which menus and options you will see while Facebook moves people to Meta Accounts',
    ],
  },
  {
    slug: 'slack',
    title: 'Temp Mail for Slack: Codes, Invites and Lost Access',
    heading: 'Temp mail for Slack: your address is your way back into a workspace',
    description:
      'Temp mail for Slack: what Slack sends to your address, how an expired inbox can lock you out of a workspace, and how to change the email in time.',
    reviewed: '2026-12-23',
    intro:
      'Do not join or create a Slack workspace you care about with a temporary address. Slack’s email sign-in asks you to type a code from your inbox, and password resets go there too. When an InboxForNow inbox expires, both routes stop, and getting back in usually depends on a workspace owner or admin.',
    sections: [
      {
        id: 'slack-uses',
        heading: 'What Slack sends to your email address',
        blocks: [
          { p: 'Slack treats the address as the key to your account and as the place for notices. Its help center describes these messages:' },
          { ul: [
            '<strong>Sign-in codes:</strong> after you enter your address on the <a href="https://slack.com/help/articles/212681477-Sign-in-to-Slack">sign-in screen</a>, you confirm with a passkey, a code from your inbox, or single sign-on where your company requires it.',
            '<strong>Joining:</strong> entering your address at slack.com/signin brings a confirmation code, and an <a href="https://slack.com/help/articles/212675257-Join-a-Slack-workspace">invitation to a workspace</a> arrives as an email with a Join Now button.',
            '<strong>Password reset:</strong> you need the inbox on the account to <a href="https://slack.com/help/articles/201909068-Reset-your-password">reset or add a password</a>.',
            '<strong>Missed messages:</strong> direct message and mention alerts are emailed when you are not active in the app, <a href="https://slack.com/help/articles/218876627-Trouble-receiving-emails-from-Slack">bundled every 15 minutes or every hour</a>.',
          ] },
          { p: 'One address can belong to many workspaces, but Slack creates a separate account in each. Losing the inbox therefore affects every workspace that shares it.' },
        ],
      },
      {
        id: 'slack-expiry',
        heading: 'What an expired inbox costs you in Slack',
        blocks: [
          { p: 'An address here opens with 7 days on the clock. While it is live you can renew it, never beyond 7 days from the present, and each email is deleted 24 hours after it arrives. After that it refuses new mail, and a sweep running every 5 minutes erases it. A Slack account normally has to last much longer. The damage depends on your role:' },
          { ul: [
            '<strong>Invited member:</strong> on a device that is already signed in you may carry on for a while. The next emailed code or password reset has nowhere to land.',
            '<strong>Guest or contractor:</strong> the person who invited you can send a new invitation to a different address, which may mean starting again with a new account.',
            '<strong>Person who created the workspace:</strong> you are its Primary Owner. Slack says nobody can <a href="https://slack.com/help/articles/204475027-Deactivate-a-members-account">deactivate the Primary Owner</a> until that person transfers ownership, so a dead address on the top account is an awkward thing to leave behind.',
          ] },
          { p: 'Your messages do not live in your mailbox. Under Slack’s <a href="https://slack.com/terms-of-service/user">User Terms</a>, content sent in a workspace belongs to the customer who runs it. Losing your address costs you access, while the conversation history stays with the workspace.' },
        ],
      },
      {
        id: 'slack-gate',
        heading: 'Why a throwaway address may not get you in at all',
        blocks: [
          { ul: [
            '<strong>Approved domains:</strong> owners and admins can <a href="https://slack.com/help/articles/115004856503-Manage-how-people-join-your-workspace">let anyone at a chosen email domain join</a>. A temporary domain will not match your company’s.',
            '<strong>Single sign-on:</strong> where a company turns it on, it overrides those signup settings and you sign in through the employer’s identity system.',
            '<strong>Invitations:</strong> an invite goes to one specific address. If the sender typed your work address, a different inbox receives nothing.',
          ] },
          { p: 'Read the rules too. Salesforce’s <a href="https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/policies/ExternalFacing_Services_Policy.pdf">acceptable use policy</a>, which covers Slack, says Slack is not available for consumer purposes because it is meant for businesses and organizations. The User Terms also exclude anyone under 16. Neither document, as far as we read them, mentions temporary addresses, which is not the same as permission.' },
        ],
      },
      {
        id: 'slack-fit',
        heading: 'When is a temporary address reasonable for Slack?',
        blocks: [
          { p: 'Rarely. Slack accounts are built around people who come back, so the fair cases are narrow.' },
          { ul: [
            '<strong>Possibly fine:</strong> receiving one message while you test a signup or notification flow in software you own, with made-up data.',
            '<strong>Poor idea:</strong> an employer or client workspace, a community you want to stay in, a paid workspace, or any workspace you create for other people.',
            '<strong>Not acceptable:</strong> posing as a colleague, or coming back to a workspace that removed you. A new address does not change who was removed, and we do not help with that.',
          ] },
        ],
      },
      {
        id: 'slack-alternatives',
        heading: 'Better ways to keep Slack mail out of your main inbox',
        blocks: [
          { ul: [
            '<strong>Work address for work:</strong> Slack suggests your work email when joining, and a company-domain address when you create a workspace for your business.',
            '<strong>Turn down the email, keep the account:</strong> if clutter is the worry, change notification preferences inside Slack and leave the sign-in address alone.',
            '<strong>Plus addressing:</strong> Gmail lets you add a tag such as yourname+slack@gmail.com and <a href="https://support.google.com/mail/answer/22370">filter what arrives</a>.',
            '<strong>A second mailbox or forwarding alias:</strong> useful for hobby communities, as long as you keep it switched on for as long as you want the membership.',
          ] },
          { p: 'Weighing the same question for a hobby server? See what an address controls on <a href="/use-case/discord/">Discord</a>.' },
        ],
      },
      {
        id: 'slack-change',
        heading: 'Already used a temporary address? Change it while the inbox is open',
        blocks: [
          { p: 'Slack’s <a href="https://slack.com/help/articles/207262907-Change-your-email-address">email change steps</a> ask for your password, so deal with that first.' },
          { ol: [
            'Add time to the inbox with the <strong>Renew 7 days</strong> button further down this page.',
            'No password yet? Choose the reset option in your Slack account settings while the temporary inbox can still receive the link.',
            'Open my.slack.com/account, expand <strong>Email Address</strong>, enter your password and the new address, then select <strong>Update Email</strong>.',
            'In the new mailbox, open the message titled “Confirm your new email address” and confirm it.',
            'If Slack asks you to sign in at that point, use the old address, then save the change.',
            'Repeat for every workspace, because each account is separate.',
          ] },
          { p: 'Companies with single sign-on may block members from editing personal details. In that case ask your IT team to make the change.' },
        ],
      },
      {
        id: 'slack-lost',
        heading: 'The inbox is already gone: what you can still do',
        blocks: [
          { p: 'Ask a workspace owner or admin to update the address on your account. Slack’s password help names this as the route when you cannot reach the mailbox, and notes that admins cannot see or set your password. If two-factor codes are the obstacle, an owner or admin can also <a href="https://slack.com/help/articles/204509068-Set-up-two-factor-authentication">switch off 2FA for your account</a>.' },
          { p: 'If you were the only owner, there is nobody inside the workspace to ask, and your remaining option is Slack support. We do not know what proof it requires. Making a new inbox here will not help, because it produces a different address.' },
        ],
      },
      {
        id: 'slack-code',
        heading: 'Slack code or invitation not arriving?',
        blocks: [
          { ol: [
            'Check the address for typos, and try your other work or personal address: people often created the account with the one they forgot about.',
            'Search spam, junk and any mailbox filters.',
            'On a company mailbox, ask IT to allow mail from @slack.com and @slack-mail.com. Slack mentions both domains.',
            'For a missing invitation, ask the sender to confirm the address and send it again. Owners and admins can see pending invitations.',
            'On an InboxForNow address, check that the timer is running and the page is connected. A sender can refuse our domain, so switch to a lasting address if nothing arrives. The <a href="/guides/email-not-arriving/">delivery troubleshooting guide</a> goes further.',
          ] },
        ],
      },
    ],
    faqs: [
      { q: 'Can I use temp mail for Slack?', a: 'A temporary inbox can display a Slack message if Slack delivers to its domain, which we have not tested. The problem comes later: sign-in codes and resets keep going to that address after the inbox has been deleted.' },
      { q: 'Does Slack block disposable email addresses?', a: 'We found no published rule either way in the help pages or terms we read. A particular workspace can still shut you out by limiting signups to its own email domain or by requiring single sign-on.' },
      { q: 'Can I create a Slack account without an email address?', a: 'Plan on having one. Slack offers Apple and Google sign-in as well as email, but those accounts carry an address too, and frontline members who sign in with a username still receive a verification code by email.' },
      { q: 'Can I change the email on my Slack account later?', a: 'Yes, from your account settings, with your password and a confirmation from the new mailbox. Single sign-on workspaces may not allow it, and each workspace account is changed separately.' },
      { q: 'What happens to my Slack messages if the temporary email expires?', a: 'They stay in the workspace. What you lose is a way to prove the account is yours when Slack asks for a code, so ask an owner or admin to update the address before you need to sign in.' },
      { q: 'I signed in with Apple using a hidden address. Can I move it?', a: 'Slack says you can request a password reset, set a password and then enter a different email in your account settings, or revoke Apple access and create a new account with a visible address.' },
    ],
    sources: [
      { title: 'Sign in to Slack', url: 'https://slack.com/help/articles/212681477-Sign-in-to-Slack', fact: 'Passkey, emailed code or SSO; Apple relay email options.' },
      { title: 'Join a Slack workspace', url: 'https://slack.com/help/articles/212675257-Join-a-Slack-workspace', fact: 'Confirmation code, invitations, separate account per workspace.' },
      { title: 'Change your email address', url: 'https://slack.com/help/articles/207262907-Change-your-email-address', fact: 'Password, confirmation at the new address, SSO restriction.' },
      { title: 'Reset your password', url: 'https://slack.com/help/articles/201909068-Reset-your-password', fact: 'Inbox required; an owner or admin can update the address.' },
      { title: 'Trouble receiving emails from Slack', url: 'https://slack.com/help/articles/218876627-Trouble-receiving-emails-from-Slack', fact: 'Sender domains, invitations and notification batching.' },
      { title: 'Manage how people join your workspace', url: 'https://slack.com/help/articles/115004856503-Manage-how-people-join-your-workspace', fact: 'Approved email domains and the SSO override.' },
      { title: 'Deactivate a member’s account', url: 'https://slack.com/help/articles/204475027-Deactivate-a-members-account', fact: 'The Primary Owner must transfer ownership first.' },
      { title: 'Set up two-factor authentication', url: 'https://slack.com/help/articles/204509068-Set-up-two-factor-authentication', fact: 'Owners and admins can disable 2FA for a locked-out member.' },
      { title: 'Slack User Terms of Service (effective February 17, 2023)', url: 'https://slack.com/terms-of-service/user', fact: 'Workspace content ownership and the age requirement.' },
      { title: 'Salesforce Acceptable Use and External-Facing Services Policy', url: 'https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/policies/ExternalFacing_Services_Policy.pdf', fact: 'Slack is for businesses and organizations, not consumer use.' },
      { title: 'Gmail Help: use Gmail aliases', url: 'https://support.google.com/mail/answer/22370', fact: 'Tagged addresses reach the same mailbox.' },
    ],
    unverified: [
      'Whether Slack accepts or blocks disposable email domains, including ours',
      'How long a Slack confirmation code stays valid',
      'What Slack support asks from an owner who has lost the inbox',
    ],
  },
  {
    slug: 'telegram',
    title: 'Temp Mail for Telegram: Phone Signup and Email Codes',
    heading: 'Temp mail for Telegram: what email can and cannot do there',
    description:
      'Temp mail for Telegram will not replace a phone number. See where Telegram does use email, what an expired inbox breaks and how to move off one.',
    reviewed: '2026-12-23',
    intro:
      'You cannot open a Telegram account with a temporary email address. Telegram accounts hang on a mobile number, and email only appears later, as an optional or requested way to receive login codes or to recover a password. A temporary inbox is a bad home for either job, because both are needed long after the address has gone.',
    sections: [
      {
        id: 'telegram-signup',
        heading: 'Signing up takes a phone number, not an email address',
        blocks: [
          { p: 'Telegram’s <a href="https://telegram.org/faq">FAQ</a> says accounts can only be connected to a mobile number, landlines are not supported, and the number is how Telegram identifies you. A code arrives by SMS or phone call, or inside the Telegram app on a device where you are already signed in. InboxForNow receives email only, so it cannot take any of those codes.' },
          { p: 'That also means a throwaway address does not make you anonymous. Your number stays attached to the account. In the EU, the UK and Australia, the <a href="https://telegram.org/tos">terms of service</a> require users to be at least 18.' },
        ],
      },
      {
        id: 'telegram-uses',
        heading: 'The two places Telegram may ask for your email',
        blocks: [
          { ul: [
            '<strong>Login email:</strong> Telegram’s <a href="https://telegram.org/privacy">privacy policy</a> says some users may be asked for an address so login codes come by email instead of SMS, with Sign in with Google or Apple as options. It is used only for authentication codes and kept until you change it or delete the account.',
            '<strong>Recovery email:</strong> when you switch on Two-Step Verification, you may add an address that receives a code if you forget your password. The policy says it is used for nothing else.',
          ] },
          { p: 'The login email is not always a choice. Telegram’s <a href="https://core.telegram.org/api/auth">developer documentation</a> describes a request you can skip and a stricter one that blocks the app until an address is set up.' },
        ],
      },
      {
        id: 'telegram-expiry',
        heading: 'What goes wrong once the temporary address dies',
        blocks: [
          { p: 'InboxForNow gives a new address 7 days. Renewal is possible while it is still running, up to a ceiling of 7 days ahead. A recovery email is deleted 24 hours after it arrives, and expired inboxes are purged by a job that runs every 5 minutes. Telegram, on the other hand, deletes an unused account only after <a href="https://telegram.org/faq">18 months offline</a> by default. The mismatch shows up like this:' },
          { ul: [
            '<strong>Expired login email:</strong> the next code is sent to a dead address. The app’s own wording says you can <a href="https://translations.telegram.org/en/android/login/LoginEmailResetMessage">change the login email from another device that is signed in</a>; otherwise you can reset it with an SMS code after a waiting period shown on screen.',
            '<strong>Paid reset in some countries:</strong> Telegram’s app text also says that where SMS is expensive, resetting by SMS can <a href="https://translations.telegram.org/en/ios/login/Login.Email.PremiumRequiredText">require a Telegram Premium account</a>.',
            '<strong>Expired recovery email:</strong> you believe you have a safety net and you do not. A signed-in device can <a href="https://core.telegram.org/api/srp">request a password reset that takes 7 days</a>. With no signed-in device and no reachable email, the remaining route in the developer documentation is deleting the account.',
          ] },
        ],
      },
      {
        id: 'telegram-fit',
        heading: 'When is a temporary inbox reasonable around Telegram?',
        blocks: [
          { ul: [
            '<strong>Reasonable:</strong> checking the email that your own bot, website or mini app sends during a test, using invented data and an address you will throw away.',
            '<strong>Not reasonable:</strong> the login email or recovery email on any account with chats, groups, channels or purchases in it.',
            '<strong>Not on offer here:</strong> getting around a ban or a limit on a phone number. A different email address does not change the number, and we will not suggest ways around it.',
          ] },
          { p: 'We found no clause about disposable addresses in Telegram’s terms. That silence does not tell you a code will be delivered to our domain.' },
        ],
      },
      {
        id: 'telegram-alternatives',
        heading: 'Safer choices than a disposable address',
        blocks: [
          { ul: [
            '<strong>Google or Apple sign-in:</strong> if the login email screen offers it, the codes are tied to an account you already maintain.',
            '<strong>A dedicated alias:</strong> a lasting forwarding address used only for Telegram keeps your main address out of the field and can still receive a recovery code years later.',
            '<strong>A passkey:</strong> Telegram says you can set one up on a signed-in device and log in without an SMS code.',
            '<strong>A password manager:</strong> storing the Two-Step Verification password means you rarely need the recovery message at all.',
          ] },
          { p: 'Running groups on more than one chat app? Our <a href="/use-case/discord/">Discord email guide</a> covers the other common one.' },
        ],
      },
      {
        id: 'telegram-move',
        heading: 'Already saved a temporary address? Replace it now',
        blocks: [
          { ol: [
            'Keep at least one device signed in to Telegram until you finish.',
            'If the temporary inbox is still live, add time to it so that any confirmation sent there can be read.',
            'Recovery email: open Settings, then Privacy and Security, then Two-Step Verification, and replace the address. Telegram <a href="https://core.telegram.org/api/srp">verifies a recovery email with a code</a>, so confirm from the new mailbox.',
            'Login email: change it from the signed-in app and enter the code sent to the new address.',
            'Check the list under Settings, then Devices, and remove sessions you do not recognise.',
          ] },
          { p: 'If the inbox already expired, do the same from a signed-in device without delay. A new InboxForNow address is a different one and cannot collect mail meant for the old.' },
        ],
      },
      {
        id: 'telegram-code',
        heading: 'Telegram code not arriving?',
        blocks: [
          { ol: [
            'Read the login screen: it says whether the code went to the app, to SMS or to an email address.',
            'Look for the chat named Telegram, with a blue check, on your other devices.',
            'Enter your number in full international format, starting with the country code.',
            'For an email code, search spam and check the address shown for typos.',
            'If the address is an InboxForNow one, confirm the timer has not ended. Telegram may not deliver to our domain, and the <a href="/guides/email-not-arriving/">missing email steps</a> show how to tell the difference.',
            'Still stuck: the FAQ points to the login support form and the official @smstelegram account. Never send anyone the code itself.',
          ] },
        ],
      },
    ],
    faqs: [
      { q: 'Can I make a Telegram account with temp mail?', a: 'No. Registration is tied to a mobile number. An email address, temporary or not, is only a secondary channel for codes and password recovery after the account exists.' },
      { q: 'Does Telegram require an email address?', a: 'Not from everyone. Telegram says some users are asked to set a login email, and its developer documents show that the request can be made mandatory before the app can be used.' },
      { q: 'Is a temporary email safe as a Telegram recovery email?', a: 'It is worse than useless after expiry, because the settings screen suggests you are covered while the reset code has nowhere to go. Choose a mailbox you expect to own for years.' },
      { q: 'What if I cannot access my Telegram login email?', a: 'Change it from another device that is still signed in. Without one, the app offers a reset by SMS code after a wait, and in some countries it says that needs Telegram Premium.' },
      { q: 'Does Telegram block disposable email addresses?', a: 'We do not know. The FAQ, privacy policy and terms we read say nothing about disposable domains, and we have not tried ours on the login email screen.' },
      { q: 'Will temp mail hide my phone number on Telegram?', a: 'No. The address and the number are separate fields, and changing one does nothing to the other. Who can see your number is controlled inside Telegram’s privacy settings.' },
    ],
    sources: [
      { title: 'Telegram FAQ', url: 'https://telegram.org/faq', fact: 'Mobile numbers only, code delivery, passkeys, Devices list, 18-month inactivity default, login support.' },
      { title: 'Telegram Privacy Policy', url: 'https://telegram.org/privacy', fact: 'Separate login and recovery addresses and what each is used for.' },
      { title: 'Telegram Terms of Service', url: 'https://telegram.org/tos', fact: 'Minimum age of 18 for the EU, UK and Australia.' },
      { title: 'Telegram API: authorization', url: 'https://core.telegram.org/api/auth', fact: 'Skippable and mandatory login email setup; email reset.' },
      { title: 'Telegram API: two-factor authentication', url: 'https://core.telegram.org/api/srp', fact: 'Recovery email verification, 7-day reset from a signed-in session, account deletion as last resort.' },
      { title: 'Telegram app text: reset login email', url: 'https://translations.telegram.org/en/android/login/LoginEmailResetMessage', fact: 'Change from another device, or reset by SMS after a wait.' },
      { title: 'Telegram app text: Premium required for reset', url: 'https://translations.telegram.org/en/ios/login/Login.Email.PremiumRequiredText', fact: 'SMS reset can require Premium where SMS is costly.' },
    ],
    unverified: [
      'Whether Telegram accepts or blocks disposable email domains, including ours',
      'Who is asked for a login email, and how long the reset wait is',
      'The exact menu path for changing a login email in each Telegram app',
    ],
  },
  {
    slug: 'epic-games',
    title: 'Temp Mail for Epic Games and Fortnite: What Can Go Wrong',
    heading: 'Temp mail for Epic Games: do not park a game library on a timer',
    description:
      'Temp mail for Epic Games or Fortnite puts your games and skins on a timer. See what breaks when the inbox expires, and safer ways to avoid spam.',
    reviewed: '2026-12-23',
    intro:
      'Do not register an Epic Games account you intend to play on with a temporary address. That includes Fortnite, which uses the same account. Purchases and progress pile up over months, while an InboxForNow inbox is measured in minutes and hours. This page does not report Epic’s own account rules, because we have not reviewed its help pages or terms. It covers what an expiring address does and how to protect a game account.',
    sections: [
      {
        id: 'epic-stakes',
        heading: 'What a game account collects over time',
        blocks: [
          { p: 'A signup form makes the email field look like a formality. The value arrives later, and it is worth listing before you choose an address:' },
          { ul: [
            '<strong>Things you paid for:</strong> games, add-ons and any in-game currency or cosmetic items.',
            '<strong>Things you earned:</strong> save progress, ranks, rewards and unlocks that money cannot replace.',
            '<strong>Connections:</strong> friends lists and any console or platform profiles you link to the account.',
            '<strong>Evidence:</strong> order confirmations that show when you bought something and with which address.',
          ] },
          { p: 'If even one line applies, the account deserves a mailbox that will still open next year.' },
        ],
      },
      {
        id: 'epic-expiry',
        heading: 'What an expired inbox takes away',
        blocks: [
          { p: 'Here is the clock on our side. A new address lasts 7 days, you can renew it to at most 7 days from the current time while it is still open, and each email is deleted 24 hours after it arrives. A cleanup task that runs every 5 minutes removes inboxes whose time is up. Attachments are dropped on arrival, so this is no place to file a receipt either.' },
          { p: 'Picture a normal sequence. You sign up on a Friday evening, read one confirmation and close the tab. Three weeks later you sign in on a friend’s console, or you forget the password after a school break. Most online services answer both moments by writing to the address on file. That address now rejects mail, and nobody, including us, can bring it back.' },
          { ul: [
            '<strong>A code sent by email</strong> has no destination.',
            '<strong>A password reset</strong> cannot be completed from the dead inbox.',
            '<strong>A warning about an unfamiliar sign-in</strong> is never seen, which is often the most costly gap.',
            '<strong>An email change</strong> that requires approval from the old address may stall.',
          ] },
        ],
      },
      {
        id: 'epic-fit',
        heading: 'When a temporary address is reasonable for gamers',
        blocks: [
          { ul: [
            '<strong>Reasonable:</strong> a throwaway message with no account behind it, or testing the signup email of a fan site or tournament tool that you are building yourself.',
            '<strong>Unreasonable:</strong> any account you buy on, any account a child will keep playing, and any account linked to a console.',
            '<strong>Off the table:</strong> extra accounts to repeat a giveaway, to get around a suspension or to sell on. Those can breach a game’s rules, and we give no instructions for them.',
          ] },
          { p: 'Giveaways are the usual temptation. A second account splits your library, so the free title ends up somewhere you may never sign into again.' },
        ],
      },
      {
        id: 'epic-family',
        heading: 'Setting up an account for a child',
        blocks: [
          { p: 'Young players rarely think about recovery, so the adult should. Before handing over the controller:' },
          { ul: [
            'Use a mailbox a parent or guardian controls, not an address the child invented for one evening.',
            'Keep the password with the adult, in a password manager, and check whether purchases can require approval.',
            'Look through the account and device settings for parental controls, spending limits and chat options.',
            'Tell the child that offers of free items in exchange for a password or login code are a common trick, and that codes are never shared.',
          ] },
        ],
      },
      {
        id: 'epic-alternatives',
        heading: 'Keep the spam down without losing the account',
        blocks: [
          { ul: [
            '<strong>A plus address:</strong> Gmail documents <a href="https://support.google.com/mail/answer/22370">tags such as yourname+games@gmail.com</a>, which you can filter into their own label.',
            '<strong>A gaming-only mailbox:</strong> one lasting account for every game store keeps marketing away from work and school mail.',
            '<strong>A forwarding alias</strong> that you control and do not intend to switch off.',
          ] },
          { p: 'Then harden the account itself. The US cybersecurity agency CISA advises a <a href="https://www.cisa.gov/audiences/individuals-and-families/use-strong-passwords">unique password of at least 16 characters</a> for every account, ideally kept in a password manager, and <a href="https://www.cisa.gov/audiences/individuals-and-families/mfa">multifactor authentication</a> wherever it is offered. Protect the mailbox the same way, since whoever opens it can usually reset the rest.' },
          { p: 'Playing across stores? We cover <a href="/use-case/steam/">Steam account email</a> and <a href="/use-case/roblox/">Roblox accounts for children</a> separately.' },
        ],
      },
      {
        id: 'epic-move',
        heading: 'Signed up with a temporary address already?',
        blocks: [
          { ol: [
            'Stay signed in wherever you are, and open the inbox tab if it still exists.',
            'Press <strong>Renew 7 days</strong> on the inbox further down this page before touching the account.',
            'Find the email setting in your Epic account and enter a mailbox you own.',
            'Read any approval message in whichever inbox receives it, old or new.',
            'Sign out and back in, then request one password reset to prove that mail reaches the new address.',
          ] },
          { p: 'If the temporary inbox has gone, a session that is still signed in is your best chance, so do not log out to experiment. Failing that, contact Epic’s official support and gather what you can: the old address, your display name, payment records from your bank or card and any console profile that was linked. Do not pay strangers who promise to recover accounts.' },
        ],
      },
      {
        id: 'epic-code',
        heading: 'Verification email not arriving?',
        blocks: [
          { ol: [
            'Check the spelling of the address shown on the signup screen.',
            'Search spam, junk and promotions folders in a regular mailbox.',
            'Ask for one resend, then use only the latest message.',
            'Confirm you are on Epic’s real website or app before typing any code.',
            'With an InboxForNow address, make sure the countdown is still running. A sender may decline our domain, and requesting again will not fix that; change to a lasting address. See <a href="/guides/email-not-arriving/">why verification emails go missing</a>.',
          ] },
        ],
      },
    ],
    faqs: [
      { q: 'Can I use temp mail for Epic Games or Fortnite?', a: 'We advise against it for any account you will play on. We have not tested whether Epic’s signup will deliver to our domains, and even a delivered code does not stop the address dying when its timer ends.' },
      { q: 'Does Epic Games block disposable email addresses?', a: 'This page has no verified answer. We have not reviewed Epic’s rules, so check its current terms and signup messages rather than relying on reports from other players.' },
      { q: 'Can I recover an Epic account if the temporary email is gone?', a: 'Not through this inbox. Try a device that is still signed in, then go to Epic’s official support with proof of ownership. Nobody can promise that support will restore it.' },
      { q: 'Should my child use a temporary email to keep spam away?', a: 'No. A parent-controlled mailbox or alias keeps the spam contained and also lets an adult see security alerts and purchase confirmations.' },
      { q: 'Is it safe to keep receipts in a temporary inbox?', a: 'No. Messages are deleted with the inbox and attachments are not kept. Purchase records belong in a mailbox you can search months later.' },
      { q: 'What about the free games offered to new accounts?', a: 'Claim offers on the one account you actually keep. A second account made just for a giveaway scatters your library and may break the store’s rules.' },
    ],
    sources: [
      { title: 'CISA: use strong passwords', url: 'https://www.cisa.gov/audiences/individuals-and-families/use-strong-passwords', fact: 'Long, unique passwords and password managers. General advice, not Epic-specific.' },
      { title: 'CISA: turn on multifactor authentication', url: 'https://www.cisa.gov/audiences/individuals-and-families/mfa', fact: 'A second sign-in step where an account offers it. General advice.' },
      { title: 'Gmail Help: use Gmail aliases', url: 'https://support.google.com/mail/answer/22370', fact: 'Plus-tagged addresses deliver to the main mailbox.' },
    ],
    unverified: [
      'Every Epic Games account rule: signup, verification, email changes, recovery and parental controls',
      'Whether Epic accepts or blocks disposable email domains, including ours',
      'What proof Epic support asks for when an email address is lost',
    ],
  },
  {
    slug: 'roblox',
    title: 'Temp Mail for Roblox: Keep the Account Recoverable',
    heading: 'Temp mail for Roblox: a note for players and parents',
    description:
      'Temp mail for Roblox is a poor idea, especially for children. See how parent controls and account recovery depend on an email you can still open.',
    reviewed: '2026-12-23',
    intro:
      'Please do not put a Roblox account on a temporary email address, and do not use one in place of a parent’s. Parent controls are set up through email, and recovering a protected account can require it. A temporary inbox disappears long before a game account stops mattering. If you are a young player, ask a parent or guardian to help with this step.',
    sections: [
      {
        id: 'roblox-uses',
        heading: 'Where an email address matters on Roblox',
        blocks: [
          { ul: [
            '<strong>Linking a parent:</strong> a child enters the parent’s address under Parental Controls, and Roblox <a href="https://about.roblox.com/parental-controls">emails instructions</a> for creating and linking the parent account.',
            '<strong>Parent updates:</strong> linked parents get email when controls change as a child grows older.',
            '<strong>Getting back in:</strong> for accounts with 2-Step Verification, Roblox’s security team announced that recovery typically needs <a href="https://devforum.roblox.com/t/upcoming-changes-to-account-recovery-for-users-with-2sv/4326491">two verification methods</a>. Its example pairs an email challenge with a phone challenge.',
          ] },
          { p: 'Phone numbers can be added only from age 13 under that announcement, while passkeys and backup codes are available at every age. For a younger player, losing the email route therefore leaves fewer ways back.' },
        ],
      },
      {
        id: 'roblox-expiry',
        heading: 'What happens when a temporary inbox runs out',
        blocks: [
          { p: 'On InboxForNow an address lives for 7 days unless someone renews it, and no renewal reaches more than 7 days ahead. A message to a parent is deleted 24 hours after it arrives. When the time is up the address stops taking mail, and a clean-up every 5 minutes deletes what was in it. There is no archive and no way for a parent to reopen it later.' },
          { ul: [
            '<strong>A linking email sent after expiry</strong> never reaches the adult, so the controls are not set up.',
            '<strong>A parent account built on a dead address</strong> loses the updates meant to keep that adult informed.',
            '<strong>A recovery check by email</strong> cannot be answered, which matters when a password is forgotten or an account is taken over.',
          ] },
        ],
      },
      {
        id: 'roblox-parents',
        heading: 'Parents: link your own email in a few minutes',
        blocks: [
          { p: 'Roblox describes two kinds of younger-user accounts, Roblox Kids (ages 5 to 8 in most regions) and Roblox Select (9 to 15 in most regions), and says parents can <a href="https://about.roblox.com/safety">manage settings through a linked account</a>.' },
          { ol: [
            'Sit with your child and open Settings, then Parental Controls, on their account.',
            'Choose Add parent and type an address that only you can open.',
            'Follow the message in your inbox. Have a government ID or a credit card ready, because Roblox verifies that you are an adult.',
            'Once linked, review the content rating, chat, screen time and monthly spending limit.',
          ] },
          { p: 'Not ready for a separate account? Roblox says you can also approve requests on the child’s device and create a parent PIN. Rules and settings differ between countries, so trust what your own screen shows.' },
        ],
      },
      {
        id: 'roblox-safety',
        heading: 'Keeping the account safe, whatever address you choose',
        blocks: [
          { ul: [
            '<strong>Turn on 2-Step Verification</strong>, then add a passkey or save backup codes somewhere an adult can find them.',
            '<strong>Never give out a password or code.</strong> No friend, trade or “free Robux” page needs it.',
            '<strong>Be wary of links.</strong> Roblox’s <a href="https://about.roblox.com/community-standards">Community Standards</a> ban misleading links meant to get into other people’s accounts, but a ban does not stop every attempt.',
            '<strong>Do not buy, sell or borrow accounts.</strong> The same standards prohibit off-platform trading of account access.',
          ] },
        ],
      },
      {
        id: 'roblox-fit',
        heading: 'Is there any reasonable use for temp mail here?',
        blocks: [
          { p: 'Only well away from the player’s account. An adult developer testing the sign-up email of their own companion website can use a disposable inbox with invented details. That is very different from a player’s login.' },
          { p: 'A spare address is also no way around a suspension. The Community Standards prohibit creating or using an account to avoid action taken against another one, and we will not help with it.' },
          { p: 'For keeping marketing out of a family mailbox, use a parent-owned alias, or a Gmail <a href="https://support.google.com/mail/answer/22370">plus address</a> with a filter. Both still deliver security messages to an adult.' },
          { p: 'If your household also has a PC game library, our <a href="/use-case/epic-games/">Epic Games notes</a> explain what rests on that login.' },
        ],
      },
      {
        id: 'roblox-move',
        heading: 'Already used a temporary address? Fix it together',
        blocks: [
          { ol: [
            'Do this now, on a device where the account is still signed in, and do not log out.',
            'If the temporary inbox is open, press <strong>Renew 7 days</strong> on the inbox further down this page, in case a confirmation goes there.',
            'Open Settings, then Account Info, and replace the email with a parent’s or another lasting one.',
            'Open the message Roblox sends to confirm the change, in whichever mailbox receives it.',
            'Add a passkey, save backup codes and link the parent account.',
          ] },
          { p: 'If the inbox has already expired and nobody is signed in, contact Roblox Support from its official site. Gather the username, when the account was made and proof of any purchases. We cannot restore the old address, and recovery is not certain.' },
        ],
      },
      {
        id: 'roblox-code',
        heading: 'Roblox email not showing up?',
        blocks: [
          { ol: [
            'Look for a spelling mistake in the address that was typed.',
            'Check the spam or junk folder of the parent’s mailbox.',
            'Wait a few minutes and ask for one more message rather than many.',
            'Type roblox.com yourself instead of following a link someone sent you.',
            'If it is an InboxForNow address, the sender may not deliver to our domain or the timer may have ended. Use a lasting address, and see the <a href="/guides/email-not-arriving/">checklist for emails that never arrive</a>.',
          ] },
        ],
      },
    ],
    faqs: [
      { q: 'Can my child use temp mail to sign up for Roblox?', a: 'We strongly advise against it. Use an adult’s lasting address for anything tied to safety or recovery, and stay involved when settings ask for an email.' },
      { q: 'Does Roblox block disposable email addresses?', a: 'We do not know. The pages we reviewed do not say, and we have not tested our domains. A delivered message today also says nothing about recovery next month.' },
      { q: 'Does a parent need an email address for Roblox parental controls?', a: 'For a linked parent account, yes: the linking instructions are sent by email and an age check follows. Roblox also offers approval on the child’s own device with a parent PIN.' },
      { q: 'Can I get my Roblox account back if the temporary email expired?', a: 'Possibly, if a device is still signed in or another verification method was saved. Otherwise ask Roblox Support. This inbox cannot be brought back.' },
      { q: 'What should a child do if someone asks for their email or password?', a: 'Say no, leave the chat and tell a parent or guardian. Roblox’s rules limit sharing personal information, passwords included.' },
      { q: 'Are passkeys and backup codes a replacement for a real email?', a: 'They are extra ways in, not a replacement. Keep the email current as well, so that two methods are available if recovery asks for them.' },
    ],
    sources: [
      { title: 'Roblox: parental controls', url: 'https://about.roblox.com/parental-controls', fact: 'Email-based parent linking, age verification, parent PIN, spending and screen limits.' },
      { title: 'Roblox: safety', url: 'https://about.roblox.com/safety', fact: 'Kids and Select account age bands and parent management.' },
      { title: 'Roblox Community Standards', url: 'https://about.roblox.com/community-standards', fact: 'Personal information, phishing, account trading and enforcement avoidance.' },
      { title: 'Roblox security team: recovery changes for 2SV accounts (February 2026)', url: 'https://devforum.roblox.com/t/upcoming-changes-to-account-recovery-for-users-with-2sv/4326491', fact: 'Two methods for recovery; phone from age 13; passkeys and backup codes for all ages.' },
      { title: 'Gmail Help: use Gmail aliases', url: 'https://support.google.com/mail/answer/22370', fact: 'Tagged addresses arrive in the main inbox.' },
    ],
    unverified: [
      'Whether Roblox accepts or blocks disposable email domains, including ours',
      'Roblox’s current steps for adding or changing an email, and its Terms of Use',
      'How Roblox Support handles an account whose email is lost',
    ],
  },
  {
    slug: 'twitch',
    title: 'Temp Mail for Twitch: Login Codes, Chat and Recovery',
    heading: 'Temp mail for Twitch: the new-device code is the trap',
    description:
      'Temp mail for Twitch: a new-device login can send a code to your email. See what an expired inbox breaks, chat checks and how to change it.',
    reviewed: '2026-12-23',
    intro:
      'Keep temporary mail away from a Twitch account you plan to use again. Twitch can email a six-character code when you sign in from a device it does not recognise, and it uses the same address for password recovery. An inbox that expired last week cannot receive either one. A second account does not need a new address anyway: Twitch lets one verified email serve several.',
    sections: [
      {
        id: 'twitch-uses',
        heading: 'Why Twitch wants an email address',
        blocks: [
          { p: 'You can <a href="https://help.twitch.tv/s/article/creating-an-account-with-twitch?language=en_US">create a Twitch account</a> with either a phone number or an email, or through Google, Apple or Amazon. If you pick email, a six-digit code arrives and has to be entered within 5 minutes. After signup the address keeps working for you:' },
          { ul: [
            '<strong>Security checks:</strong> the <a href="https://help.twitch.tv/s/article/new-device-and-location-verification?language=en_US">login verification code</a> goes by email when the address is verified and two-factor authentication is off.',
            '<strong>Recovery and notices:</strong> Twitch’s <a href="https://help.twitch.tv/s/article/twitch-account-settings?language=en_US">settings guide</a> lists account recovery, notifications and newsletters.',
            '<strong>Chat:</strong> a streamer can <a href="https://help.twitch.tv/s/article/chat-verification-settings?language=en_US">require a verified email</a> before you may type in their channel.',
            '<strong>Two-factor setup:</strong> the email must be verified before you can <a href="https://help.twitch.tv/s/article/two-factor-authentication?language=en_US">turn on 2FA</a>, which Affiliates are required to do.',
          ] },
        ],
      },
      {
        id: 'twitch-expiry',
        heading: 'What an expired inbox breaks, in order',
        blocks: [
          { p: 'First, the numbers for this inbox: it starts with 7 days, can be renewed while live to a maximum of 7 days ahead, and is wiped by a job that runs every 5 minutes once it lapses. Each email goes sooner, 24 hours after it arrives. Twitch accounts have no such deadline, so the failures show up later.' },
          { ul: [
            '<strong>Next week:</strong> you log in on a phone or a new computer and the code goes to an address that no longer exists.',
            '<strong>After clearing cookies:</strong> Twitch says a familiar device can be asked to verify again, so “I never log out” is not protection.',
            '<strong>Forgotten password:</strong> the reset link needs the old inbox, unless a phone number is on the account.',
            '<strong>Lost phone as well:</strong> with neither contact method and no backup codes, Twitch’s <a href="https://help.twitch.tv/s/article/twitch-account-access-login-issues-guide?language=en_US">access guide</a> leaves support as the remaining route.',
          ] },
          { p: 'What is at risk depends on the account: followed channels and subscriptions for a viewer; a channel name, an audience and possibly payouts for a streamer.' },
        ],
      },
      {
        id: 'twitch-rules',
        heading: 'Rules that matter before you pick an address',
        blocks: [
          { ul: [
            '<strong>Age:</strong> the <a href="https://legal.twitch.com/en/legal/terms-of-service/">Terms of Service</a> set 13 as the minimum, 16 in Australia, or higher where local law says so. Anyone under adult age needs a supervising parent or guardian who agrees to the terms.',
            '<strong>Accurate details:</strong> the same terms ask for registration information that is true and current.',
            '<strong>Shared consequences:</strong> Twitch says that when an email-verified account is suspended, accounts tied to that address are suspended too.',
            '<strong>Removed users:</strong> the terms require that you have not previously been removed from Twitch. A fresh address changes nothing about that, and we offer no way around it.',
          ] },
          { p: 'We saw no sentence about disposable email in the terms or the articles used here. Treat that as unknown, not as approval.' },
        ],
      },
      {
        id: 'twitch-fit',
        heading: 'When is temporary mail reasonable for Twitch users?',
        blocks: [
          { ul: [
            '<strong>Reasonable:</strong> previewing the emails your own stream tool or companion site sends, with test data.',
            '<strong>Poor idea:</strong> your viewing account, any channel you stream from, anything with a subscription, and a teenager’s account.',
          ] },
          { p: 'If the real aim is fewer marketing messages, switch them off under notification settings. You keep login codes arriving while the newsletters stop.' },
        ],
      },
      {
        id: 'twitch-alternatives',
        heading: 'Alternatives that keep the codes coming',
        blocks: [
          { ul: [
            '<strong>Your existing address:</strong> because one email can cover more than one Twitch account, a separate alt for moderation or testing does not call for a throwaway.',
            '<strong>A plus address or alias:</strong> Gmail delivers <a href="https://support.google.com/mail/answer/22370">yourname+twitch@gmail.com</a> to your normal inbox, where a filter can tidy it.',
            '<strong>A streaming mailbox:</strong> creators often keep channel business apart from personal mail. Make it a lasting one with its own strong password and two-step sign-in.',
          ] },
          { p: 'Streamers who also run a community server can check how <a href="/use-case/discord/">Discord relies on email</a>.' },
        ],
      },
      {
        id: 'twitch-move',
        heading: 'Already on a temporary address? Switch before you log out',
        blocks: [
          { ol: [
            'Do not sign out, and do not clear cookies.',
            'Extend the inbox if it is still alive, using <strong>Renew 7 days</strong> on the panel below.',
            'Visit twitch.tv/settings/security and change the email to a lasting one.',
            'Verify the new address from its own mailbox.',
            'Add a phone number as a second route back, then consider two-factor authentication and save its backup codes.',
          ] },
          { p: 'Accounts created with a social login may not allow the email to be edited. Twitch directs those users to support.' },
          { p: 'Inbox already gone and you are signed out? Use a phone number if the account has one. Otherwise contact Twitch Support with your username and whatever old contact details you remember. A new InboxForNow address does not help.' },
        ],
      },
      {
        id: 'twitch-code',
        heading: 'Twitch code not arriving?',
        blocks: [
          { ol: [
            'Use the Resend code option, then give it 10 to 15 minutes. Too many requests can trigger a limit that Twitch says lasts 24 hours.',
            'Look in spam, and in a regular mailbox check blocked senders and forwarding rules.',
            'Add no-reply@twitch.tv and account-notifications@twitch.tv to your safe senders, as Twitch suggests.',
            'If the code is rejected, wait a few minutes, request a new one and paste it without spaces.',
            'On InboxForNow, check that the timer is running. Twitch may not send to our domain, in which case only a different address helps; our <a href="/guides/email-not-arriving/">email delivery checklist</a> explains how to narrow it down.',
          ] },
        ],
      },
    ],
    faqs: [
      { q: 'Can I use temp mail for Twitch?', a: 'For an account you will return to, no. The signup code is only the first message; device checks and password resets follow, and they go to the address on file. Delivery to our domains is untested.' },
      { q: 'Can I make a second Twitch account with the same email?', a: 'Yes. Twitch says a verified email or phone number can be used on more than one account, so there is no need to invent a new address for a legitimate second channel.' },
      { q: 'How long do I have to enter the Twitch signup code?', a: 'Twitch’s account creation article says to enter the six-digit code within 5 minutes. If it lapses, check the address and request another.' },
      { q: 'Do I need a verified email to chat on Twitch?', a: 'It depends on the channel. Streamers can require a verified email, a verified phone number, both or neither, and can exempt some viewers.' },
      { q: 'I turned on two-factor authentication. Does email still matter?', a: 'Yes. A verified email is needed to set it up and stays the address for password resets and notices. The codes themselves come by text message or authenticator app.' },
      { q: 'Does Twitch block disposable email addresses?', a: 'Unknown. Nothing we reviewed says either way, and an address that receives one code still disappears when its timer finishes.' },
    ],
    sources: [
      { title: 'Twitch Help: creating an account', url: 'https://help.twitch.tv/s/article/creating-an-account-with-twitch?language=en_US', fact: 'Phone, email or social signup; 5-minute code; one email on several accounts.' },
      { title: 'Twitch Help: new device and location verification', url: 'https://help.twitch.tv/s/article/new-device-and-location-verification?language=en_US', fact: 'Six-character email code, resend, rate limit and sender addresses.' },
      { title: 'Twitch Help: account access and login issues', url: 'https://help.twitch.tv/s/article/twitch-account-access-login-issues-guide?language=en_US', fact: 'Options after losing email, phone or both.' },
      { title: 'Twitch Help: account settings', url: 'https://help.twitch.tv/s/article/twitch-account-settings?language=en_US', fact: 'What the bound email is used for.' },
      { title: 'Twitch Help: chat verification settings', url: 'https://help.twitch.tv/s/article/chat-verification-settings?language=en_US', fact: 'Channel email and phone requirements; suspension across tied accounts.' },
      { title: 'Twitch Help: two-factor authentication', url: 'https://help.twitch.tv/s/article/two-factor-authentication?language=en_US', fact: 'Verified email required before setup; Affiliates need 2FA.' },
      { title: 'Twitch Terms of Service', url: 'https://legal.twitch.com/en/legal/terms-of-service/', fact: 'Minimum age, supervision, accurate information and prior removal.' },
      { title: 'Gmail Help: use Gmail aliases', url: 'https://support.google.com/mail/answer/22370', fact: 'Plus-tag delivery to one mailbox.' },
    ],
    unverified: [
      'Whether Twitch accepts or blocks disposable email domains, including ours',
      'Whether support can restore an account whose only email is lost',
      'How often a particular device will be asked to verify again',
    ],
  },
  {
    slug: 'paypal',
    title: 'Temp Mail for PayPal: Why Not, and Sandbox Testing',
    heading: 'Temp mail for PayPal: never on a real account',
    imageAlt: 'Why PayPal needs a lasting email, with sandbox testing notes — InboxForNow',
    description:
      'Do not use temp mail for a real PayPal account. See what PayPal emails you, what an expired inbox costs and why sandbox mail never reaches it.',
    reviewed: '2026-12-23',
    intro:
      'Do not use a temporary email address for a real PayPal account. It holds money and is tied to your identity, PayPal sends a notice of each transaction to your primary address, and its user agreement makes you responsible for keeping that address current. Developers testing payments should use PayPal’s sandbox, where PayPal’s own test emails never leave PayPal.',
    sections: [
      {
        id: 'paypal-uses',
        heading: 'What rides on your PayPal email address',
        blocks: [
          { p: 'These points come from the <a href="https://www.paypal.com/us/legalhub/paypal/useragreement-full">PayPal User Agreement</a> for US accounts:' },
          { ul: [
            '<strong>Transaction notices:</strong> PayPal emails your primary address about each transaction and asks you to check that each one was authorised.',
            '<strong>Your duty to keep it current:</strong> the email address and other contact details in your profile must stay up to date.',
            '<strong>Truthful details:</strong> giving false or misleading information about your identity or account is a restricted activity, which can lead to limits or closure.',
            '<strong>Age:</strong> an individual opening a US account must be at least 18, or the age of majority in their state.',
          ] },
          { p: 'The agreement we read does not use the words disposable or temporary about email addresses. Our reading is that an address which stops existing within a day cannot satisfy a duty to keep it current.' },
        ],
      },
      {
        id: 'paypal-expiry',
        heading: 'What an expired inbox can cost you',
        blocks: [
          { p: 'InboxForNow is built to forget. Addresses begin with 7 days on them; you may renew that while the inbox is live, but never past 7 days from that moment, and each email is deleted 24 hours after it arrives. Once the time runs out, mail is refused and a purge every 5 minutes removes what was stored. On a payment account the consequences are financial:' },
          { ul: [
            '<strong>A payment you did not make goes unseen.</strong> The notice that should have warned you bounces.',
            '<strong>Reporting windows keep running.</strong> The agreement says that if you do not report an unauthorised transfer within 60 days of the statement, you may not get back money lost after that, where earlier notice could have stopped it.',
            '<strong>Email-based checks fail.</strong> Any code or confirmation sent to the old address is unreadable, including one needed to change the address.',
            '<strong>Money sent to you by email</strong> may be addressed to an inbox you cannot open.',
          ] },
        ],
      },
      {
        id: 'paypal-fit',
        heading: 'Is a temporary address ever reasonable here?',
        blocks: [
          { p: 'For the PayPal account itself, no. That covers personal accounts, business accounts and a “quick one-off checkout” that still creates a profile. It also covers the developer account you sign in with: PayPal emails a verification to it, and its guide suggests an account you are willing to share with your team.' },
          { p: 'The agreement also prohibits opening additional accounts with information that is not your own, and getting around a limitation or suspension. A spare address is not a fix for a restricted account, and we will not help treat it as one.' },
          { p: 'The one fair use is downstream of PayPal: receiving email that your own shop or app sends while you test it.' },
        ],
      },
      {
        id: 'paypal-sandbox',
        heading: 'Testing payments: use the PayPal sandbox',
        blocks: [
          { p: 'The <a href="https://developer.paypal.com/sandbox-testing/overview">sandbox</a> is a test copy of PayPal where no real money moves. PayPal’s developer pages describe how its accounts and mail work:' },
          { ul: [
            '<strong>Ready-made buyers and sellers:</strong> the dashboard creates <a href="https://developer.paypal.com/sandbox-testing/accounts">sandbox accounts with generated addresses</a>, such as sb-something@personal.example.com. No inbox of yours is needed.',
            '<strong>Own details if you like:</strong> when creating an account you can set the email address, password, balance and cards yourself.',
            '<strong>Mail stays inside:</strong> sandbox email notifications are <a href="https://developer.paypal.com/sandbox-testing/calls">never sent outside the sandbox</a>. Read them on the account’s Notifications page or by signing in at sandbox.paypal.com.',
          ] },
          { p: 'So a temporary inbox will not catch a PayPal sandbox receipt. Waiting for one there is a common wrong turn when debugging.' },
        ],
      },
      {
        id: 'paypal-yourmail',
        heading: 'Checking the email your own checkout sends',
        blocks: [
          { p: 'Your order confirmation is a different message: your code sends it, not PayPal. The sandbox’s generated addresses sit on example.com, which cannot receive real mail, so redirect the recipient in your test environment.' },
          { ol: [
            'Create a fresh inbox below and add time if the run will be long.',
            'In staging only, set that address as the order contact, or as the email on a sandbox buyer you create for this run.',
            'Complete a sandbox payment with invented names and items.',
            'Open the message your app sent. Check the amount, currency, order number and links.',
            'Burn the inbox afterwards, and never copy live customer data into it.',
          ] },
          { p: 'The <a href="/guides/testing-signup-emails/">email testing checklist</a> has more cases, and our <a href="/use-case/stripe/">Stripe notes</a> cover the equivalent on that platform.' },
        ],
      },
      {
        id: 'paypal-move',
        heading: 'A temporary address is already on your account',
        blocks: [
          { ol: [
            'If the inbox is still open, extend it at once so that confirmations can be read.',
            'Sign in by typing paypal.com yourself and add a lasting address in your account profile.',
            'Complete the confirmation PayPal asks for and make the lasting address primary.',
            'Review recent activity and linked bank accounts and cards.',
          ] },
          { p: 'If the inbox has expired and you cannot sign in or confirm a change, contact PayPal customer service; we cannot reopen an address. If you think your login details were stolen, the agreement gives (888) 221-1161 for US accounts.' },
        ],
      },
      {
        id: 'paypal-code',
        heading: 'PayPal email missing?',
        blocks: [
          { ol: [
            'Ask which environment you are in. Sandbox mail is on the Notifications page, not in any mailbox.',
            'For a live account, confirm which address is primary; notices go there, not to the others.',
            'Search spam and filtered folders.',
            'Sign in directly and check account activity instead of trusting a forwarded or unexpected message.',
            'If you are waiting on InboxForNow for your own app’s mail, check your sending logs and the timer, then work through <a href="/guides/email-not-arriving/">missing email troubleshooting</a>.',
          ] },
        ],
      },
    ],
    faqs: [
      { q: 'Can I use temp mail for PayPal?', a: 'You should not. A real account needs an address you can read for as long as it exists, because transaction notices and account checks go there. Money is at stake if they are missed.' },
      { q: 'Does PayPal block disposable email addresses?', a: 'We have not tested it and found no statement in the sources used here. Whether a signup form takes an address matters much less than whether you will still be able to read it.' },
      { q: 'Do PayPal sandbox emails arrive in a temporary inbox?', a: 'No. PayPal says sandbox email notifications are never sent outside the sandbox. They appear on the Notifications page of the sandbox account concerned.' },
      { q: 'Which email should a developer account use?', a: 'A lasting one that the team can maintain. It receives a verification message and controls your sandbox accounts and app credentials, so an expiring address is a poor owner.' },
      { q: 'Can I use temp mail to pay once without tying up my real email?', a: 'Not for an account you open. If the goal is less clutter, use an alias or a plus address that stays active, so receipts and dispute messages still reach you.' },
      { q: 'What if someone sent money to my temporary address?', a: 'Ask the sender to check their own activity and cancel the payment if PayPal still allows it, then resend to your lasting address. Do not expect the old inbox to return.' },
    ],
    sources: [
      { title: 'PayPal User Agreement (United States)', url: 'https://www.paypal.com/us/legalhub/paypal/useragreement-full', fact: 'Age, current contact details, notices to the primary address, restricted activities and reporting time limits.' },
      { title: 'PayPal Developer: sandbox testing guide', url: 'https://developer.paypal.com/sandbox-testing/overview', fact: 'What the sandbox is; developer account verification and team sharing.' },
      { title: 'PayPal Developer: sandbox accounts', url: 'https://developer.paypal.com/sandbox-testing/accounts', fact: 'Generated or custom test account addresses.' },
      { title: 'PayPal Developer: make test requests', url: 'https://developer.paypal.com/sandbox-testing/calls', fact: 'Sandbox notifications are not sent outside the sandbox.' },
    ],
    unverified: [
      'Whether PayPal accepts or blocks disposable email domains, including ours',
      'The current on-screen steps for changing a primary email (PayPal’s help pages were not reviewed)',
      'Outcome of any recovery or dispute after an address is lost',
    ],
  },
  {
    slug: 'stripe',
    title: 'Temp Mail for Stripe: Real Accounts vs Test Email',
    heading: 'Temp mail for Stripe: keep it off the account, mind it in testing',
    imageAlt: 'Lasting email for Stripe accounts, and sandbox email testing — InboxForNow',
    description:
      'Keep temp mail off a real Stripe account. For developers: what Stripe sandboxes email, who can receive it and how to test your own app’s mail.',
    reviewed: '2026-12-23',
    intro:
      'Never register a real Stripe account with a temporary address. The account controls payments and payouts for a business, and Stripe’s agreement treats a notice emailed to you as received, whether or not you can still open the inbox. In testing, the surprise runs the other way: Stripe sandboxes send no customer email by default.',
    sections: [
      {
        id: 'stripe-uses',
        heading: 'What Stripe does with the account email',
        blocks: [
          { ul: [
            '<strong>Login name:</strong> your username is <a href="https://support.stripe.com/questions/trouble-signing-in">the address you registered</a>.',
            '<strong>Legal notices:</strong> under the <a href="https://stripe.com/legal/ssa">Stripe Services Agreement</a>, dispute notices go to the account email, and a message counts as received once it is sent by email, posted to the Dashboard or delivered another listed way.',
            '<strong>Proving it is you:</strong> changing the account email can require a link sent to the current or backup address.',
            '<strong>Security alerts and support:</strong> Stripe lets you add a backup email for these, which is worth doing.',
          ] },
          { p: 'On age, the agreement’s general terms start at 13, require an adult representative below the age of majority, and are stricter in some countries.' },
        ],
      },
      {
        id: 'stripe-expiry',
        heading: 'What an expired inbox does to a Stripe account',
        blocks: [
          { p: 'Our inboxes are short-lived by design. Each one opens with 7 days, accepts renewals only while alive and only up to 7 days out, and is cleared by a task that runs every 5 minutes after expiry. A Stripe notice is deleted 24 hours after it arrives. Against a business account that means:' },
          { ul: [
            '<strong>Verification links have nowhere to go,</strong> so a routine change of details can stall.',
            '<strong>Bounces can stick.</strong> Stripe says that after a message bounces it <a href="https://support.stripe.com/questions/not-receiving-email-sent-from-stripe">might stop sending to that address</a>.',
            '<strong>Self-service ends.</strong> If you cannot sign in and cannot read the address, Stripe’s help treats the owner account as inaccessible and you have to <a href="https://support.stripe.com/questions/change-the-email-address-associated-with-a-stripe-account">change the account owner</a> through its process.',
          ] },
        ],
      },
      {
        id: 'stripe-fit',
        heading: 'When a disposable inbox is reasonable, and when it is not',
        blocks: [
          { ul: [
            '<strong>Never:</strong> the owner or administrator login, a connected account you will be paid through, or a team member’s seat.',
            '<strong>Reasonable:</strong> as a pretend customer while testing the email your own application sends, with invented data and test keys.',
            '<strong>Also not:</strong> opening accounts to dodge a review, a restriction or the restricted business rules. We will not help with that.',
          ] },
          { p: 'For the owner login, use an address the company controls and more than one person can reach in an emergency, such as a role alias on your own domain.' },
        ],
      },
      {
        id: 'stripe-sandbox',
        heading: 'What Stripe emails from a sandbox',
        blocks: [
          { p: 'A <a href="https://docs.stripe.com/sandboxes">sandbox</a> is an isolated test environment where card networks never see the payment. Its email behaviour catches many developers out:' },
          { ul: [
            '<strong>Nothing by default.</strong> Paying an invoice does not mail a receipt, according to Stripe’s <a href="https://docs.stripe.com/testing-use-cases">testing use cases</a>.',
            '<strong>Manual sends are possible</strong> from the Dashboard for an invoice or a paid receipt. To check them, Stripe says to set your team’s email on the Customer object or in <code>receipt_email</code>.',
            '<strong>Billing reminders</strong> such as failed payment or trial ending notices can be tested with the <a href="https://docs.stripe.com/billing/revenue-recovery/customer-emails">confirmed address of an active team member</a>.',
            '<strong>API sends are silent:</strong> calling <a href="https://docs.stripe.com/api/invoices/send">send invoice</a> in a sandbox fires the event but emails nobody.',
          ] },
          { p: 'In short, to see mail that Stripe itself sends, use a team mailbox. A temporary address is the wrong tool for that job.' },
        ],
      },
      {
        id: 'stripe-yourmail',
        heading: 'Where InboxForNow helps: your own fulfilment email',
        blocks: [
          { p: 'Most integrations send their own message after a payment succeeds, usually from a webhook. That mail leaves your system, so you can point it anywhere in a test.' },
          { ol: [
            'Copy a fresh address from the inbox below.',
            'Pass it as <code>customer_email</code> when your test code creates a Checkout Session.',
            'Pay with one of Stripe’s <a href="https://docs.stripe.com/testing">test cards</a>.',
            'Wait for your app’s email and check the total, product, links and unsubscribe or support details.',
            'Repeat with a declined test card to confirm that no “thank you” goes out.',
          ] },
          { p: 'One catch specific to us: InboxForNow matches the address exactly and rejects tagged variants. Stripe’s special formats, such as <code>+location_US</code> for simulating a country or <code>+test_email</code> for ACH debit mail, need a mailbox that supports plus addressing. Our <a href="/guides/testing-signup-emails/">QA checklist for test email</a> and the <a href="/use-case/paypal/">PayPal sandbox notes</a> may also help.' },
        ],
      },
      {
        id: 'stripe-move',
        heading: 'Move a Stripe account off a temporary address',
        blocks: [
          { ol: [
            'Extend the inbox first if it still exists: the old address may need to approve the change.',
            'In the Dashboard, open the profile menu and choose Personal details.',
            'Enter the company address and save, then pick a verification method you can complete.',
            'Click the link in the current mailbox if asked, then confirm from the new one.',
            'Sign in with the new address and add a backup email.',
          ] },
          { p: 'Signed in but unable to verify? Stripe says to contact support and explain exactly that. Locked out completely, follow its owner-change route and expect to prove who you are.' },
        ],
      },
      {
        id: 'stripe-code',
        heading: 'Stripe email not arriving?',
        blocks: [
          { ol: [
            'Check whether you are in a sandbox. Silence there is normal for automatic customer mail.',
            'Confirm the address under Personal details, and look for a warning that sending has failed.',
            'Search spam and filters; company mail systems may need to allow @stripe.com.',
            'Request the message again, since Stripe says blocked emails are not resent on their own.',
            'For your app’s mail on InboxForNow, check sending logs and the countdown, then see <a href="/guides/email-not-arriving/">troubleshooting undelivered email</a>.',
          ] },
        ],
      },
    ],
    faqs: [
      { q: 'Can I create a Stripe account with temp mail?', a: 'You should not. The address is your username, receives verification links and counts for notices, so losing it can lock a business out of its own payments.' },
      { q: 'Does Stripe block disposable email addresses?', a: 'We have no verified answer and have not attempted a signup. The Services Agreement we read does not mention disposable addresses, which is not an invitation to use one.' },
      { q: 'Why does my test payment not send a receipt email?', a: 'Sandboxes do not email customers by default. You can send a receipt manually from the Dashboard, using your team’s email address to verify it.' },
      { q: 'Can I use example.com or a temporary address as a test customer?', a: 'For data your own code handles, a temporary address lets you read what your app sends. For email that Stripe sends from a sandbox, use a confirmed team member address instead.' },
      { q: 'Does InboxForNow support the plus suffixes Stripe uses in testing?', a: 'No. Only the exact address shown is accepted, so location and test_email suffixes will be rejected. Use a mailbox with plus addressing for those cases.' },
      { q: 'Should a freelancer set up a client’s Stripe account with a throwaway email?', a: 'No. Have the client create it with an address they control, then invite you as a team member, so ownership never depends on an inbox that vanishes.' },
    ],
    sources: [
      { title: 'Stripe Services Agreement (last modified September 28, 2026)', url: 'https://stripe.com/legal/ssa', fact: 'Age rules, electronic communications and dispute notices.' },
      { title: 'Stripe Support: change the account email', url: 'https://support.stripe.com/questions/change-the-email-address-associated-with-a-stripe-account', fact: 'Verification steps, confirmation and the owner-change route.' },
      { title: 'Stripe Support: trouble signing in', url: 'https://support.stripe.com/questions/trouble-signing-in', fact: 'The registered email is the username.' },
      { title: 'Stripe Support: not receiving email', url: 'https://support.stripe.com/questions/not-receiving-email-sent-from-stripe', fact: 'Bounces, resending, backup email and allowed domains.' },
      { title: 'Stripe Docs: sandboxes', url: 'https://docs.stripe.com/sandboxes', fact: 'Isolated testing without card network processing.' },
      { title: 'Stripe Docs: testing use cases', url: 'https://docs.stripe.com/testing-use-cases', fact: 'No customer email by default; manual sends.' },
      { title: 'Stripe Docs: customer emails', url: 'https://docs.stripe.com/billing/revenue-recovery/customer-emails', fact: 'Confirmed team member address for sandbox reminders.' },
      { title: 'Stripe API: send an invoice', url: 'https://docs.stripe.com/api/invoices/send', fact: 'No email from sandbox requests.' },
      { title: 'Stripe Docs: testing', url: 'https://docs.stripe.com/testing', fact: 'Test cards, location suffixes and the ACH test_email format.' },
    ],
    unverified: [
      'Whether Stripe accepts or blocks disposable email domains, including ours',
      'Whether a manually sent sandbox receipt would reach an address outside your team',
      'What evidence Stripe asks for during an owner change',
    ],
  },
  {
    slug: 'claude',
    title: 'Temp Mail for Claude: The Email Cannot Be Changed',
    heading: 'Temp mail for Claude: a choice you cannot undo later',
    description:
      'Temp mail for Claude is a one-way door: Claude can sign you in by email link and the account address cannot be changed. See what to use instead.',
    reviewed: '2026-12-23',
    intro:
      'Do not create a Claude account with a temporary email address. Anthropic’s help center says the email on a Claude account cannot currently be changed, and email sign-in works through a link sent to it, with no password to fall back on. When the inbox expires, you cannot move the account and you may not be able to open it again.',
    sections: [
      {
        id: 'claude-uses',
        heading: 'How Claude uses your email address',
        blocks: [
          { ul: [
            '<strong>Signing in:</strong> choosing Continue with email sends a message titled “Secure link to log in to Claude.ai”. Opening it on a second device shows a code to type on the first one. Google and Apple sign-in are the other routes on the <a href="https://support.claude.com/en/articles/13189465-log-in-to-your-claude-account">login help page</a>.',
            '<strong>No password:</strong> the same page says you cannot set a dedicated Claude password.',
            '<strong>Other devices:</strong> you reach the same chats elsewhere by entering the same address.',
            '<strong>Legal notices:</strong> Anthropic’s <a href="https://www.anthropic.com/legal/consumer-terms">Consumer Terms</a> say messages sent using your account information satisfy legal notice requirements.',
          ] },
          { p: 'A new account also asks for a <a href="https://support.claude.com/en/articles/8287232-verify-your-phone-number">phone number that can receive a text</a>. An email inbox cannot do that, and internet-based numbers such as Google Voice are not accepted.' },
        ],
      },
      {
        id: 'claude-expiry',
        heading: 'What you lose when the inbox expires',
        blocks: [
          { p: 'A new address on this site counts down from 7 days. You can renew it while it is open, to no more than 7 days ahead, and each email is deleted 24 hours after it arrives. After the address lapses a clean-up running every 5 minutes erases it. Now put a Claude account on top of that timer:' },
          { ul: [
            '<strong>Signed out, new phone or cleared browser:</strong> the login link goes to an address that rejects mail.',
            '<strong>Saved conversations and projects:</strong> they stay in an account you can no longer get into.',
            '<strong>A paid plan:</strong> the charge is tied to your payment method, not to whether you can read the inbox. Anthropic asks people who lost their email to write to support from a working address, copying the old one, to have the subscription cancelled.',
            '<strong>Your phone number:</strong> it stays linked to the old account. One number can verify at most three accounts, and freeing it means asking support.',
          ] },
        ],
      },
      {
        id: 'claude-terms',
        heading: 'What Anthropic’s rules say',
        blocks: [
          { ul: [
            'You must be at least 18, or older if the consent age where you live is higher.',
            'Account information has to be correct, current and complete. An expired address is not current.',
            'You may not share your login, or let someone else use the account.',
            'The <a href="https://www.anthropic.com/legal/aup">Usage Policy</a> forbids creating accounts to avoid detection or getting around a ban with another account. We give no help with either.',
          ] },
          { p: 'Neither document mentions disposable email by name. If you use a work address, note that the terms say the account may be linked to your organisation’s account, with notice to you first.' },
        ],
      },
      {
        id: 'claude-fit',
        heading: 'Is there a sensible use for a temporary address?',
        blocks: [
          { p: 'Not as the login for an assistant you intend to return to, even on the free plan. Chat history is usually what people miss, and it builds up faster than expected. A temporary inbox is reasonable for testing email from an app you are building with Claude’s API, where the test recipient is your own throwaway and the Claude account itself sits on a lasting address.' },
        ],
      },
      {
        id: 'claude-alternatives',
        heading: 'What to use if you want privacy or less clutter',
        blocks: [
          { ul: [
            '<strong>Apple Hide My Email:</strong> Claude’s help page covers it. The private relay address forwards to your real inbox, so keep forwarding switched on.',
            '<strong>A lasting alias:</strong> an address used only for AI tools, pointing at a mailbox you keep.',
            '<strong>Google sign-in:</strong> convenient if that Google account is itself permanent.',
            '<strong>A plus address:</strong> Gmail documents <a href="https://support.google.com/mail/answer/22370">tagged addresses</a>; Claude’s pages do not say whether they are accepted, so test before paying.',
          ] },
          { p: 'Choosing between assistants? Compare the account notes for <a href="/use-case/chatgpt/">ChatGPT</a> and <a href="/use-case/gemini/">Gemini</a>.' },
        ],
      },
      {
        id: 'claude-switch',
        heading: 'You already used a temporary address',
        blocks: [
          { p: 'There is no email edit, so the fix is a fresh account on a lasting address. Act while you can still sign in.' },
          { ol: [
            'Keep the signed-in browser or app open and do not log out.',
            'Export your data from the account before anything else.',
            'If you pay, cancel under Settings, then Billing. Anthropic asks for this at least 24 hours before the next billing date to avoid another charge.',
            'Ask support to unlink your phone number if you want to verify the new account with it.',
            'Create the new account, then delete the old one under Settings, then Account. Deletion is permanent.',
          ] },
          { p: 'Apps where you signed in with Claude may treat the new account as a stranger, so add another login to them first. The <a href="https://support.claude.com/en/articles/8452276-how-do-i-change-the-email-address-associated-with-my-account">change-of-email help page</a> sets out this sequence.' },
        ],
      },
      {
        id: 'claude-code',
        heading: 'Claude login email not arriving?',
        blocks: [
          { ol: [
            'Confirm the address on screen, including the ending.',
            'Check spam and any server quarantine for mail from @mail.anthropic.com, and allow that domain.',
            'Wait a few minutes, then try once more.',
            'If the link opens on the wrong device, copy the code it shows back to the device that asked.',
            'On a work or school address, ask IT about email filtering. On InboxForNow, the sender may simply not deliver to our domain; use another address, and see our <a href="/guides/email-not-arriving/">guide to missing sign-in email</a>.',
          ] },
          { p: 'A message about your phone number is a separate step, covered by the phone verification article.' },
        ],
      },
    ],
    faqs: [
      { q: 'Can I use temp mail for Claude?', a: 'It is a poor idea. Even if a login link reaches the temporary inbox, you will need another link later and the account address cannot be swapped. We have not tested whether delivery works.' },
      { q: 'Can I change the email on my Claude account?', a: 'No. Anthropic says it is not currently possible. The workaround is to cancel any plan, unlink the phone number if needed, delete the old account and open a new one.' },
      { q: 'Does Claude have a password I could use instead of email?', a: 'There is no dedicated Claude password. You sign in with an emailed link, with Google or with Apple, depending on how the account was made and which app you use.' },
      { q: 'Can temp mail get around Claude’s phone verification?', a: 'No. The phone step is a text message to a real number from a supported location, and an email address plays no part in it.' },
      { q: 'Does Anthropic block disposable email domains?', a: 'We have not found a published statement. The terms ask for current account details, which is reason enough to choose an address that will keep existing.' },
      { q: 'I lost the inbox but still pay for Claude. What now?', a: 'Write to Anthropic support from an address you can read, copy the lost one, and ask them to cancel the subscription tied to it. Keep an eye on your card statement.' },
    ],
    sources: [
      { title: 'Claude Help: log in to your Claude account', url: 'https://support.claude.com/en/articles/13189465-log-in-to-your-claude-account', fact: 'Email link, code on a second device, no password, Apple relay, sender domain.' },
      { title: 'Claude Help: change the account email', url: 'https://support.claude.com/en/articles/8452276-how-do-i-change-the-email-address-associated-with-my-account', fact: 'Email cannot be changed; cancel, unlink, delete; export first.' },
      { title: 'Claude Help: verify your phone number', url: 'https://support.claude.com/en/articles/8287232-verify-your-phone-number', fact: 'SMS requirement, excluded number types, three accounts per number.' },
      { title: 'Anthropic Consumer Terms', url: 'https://www.anthropic.com/legal/consumer-terms', fact: 'Age, current account information, notices, credential sharing, work domains.' },
      { title: 'Anthropic Usage Policy', url: 'https://www.anthropic.com/legal/aup', fact: 'No ban circumvention or accounts created to avoid detection.' },
      { title: 'Gmail Help: use Gmail aliases', url: 'https://support.google.com/mail/answer/22370', fact: 'How tagged Gmail addresses deliver.' },
    ],
    unverified: [
      'Whether Claude accepts or blocks disposable email domains, including ours',
      'Whether Claude accepts plus-tagged addresses',
      'What Anthropic support can restore for an account with a lost inbox',
    ],
  },
  {
    slug: 'gemini',
    title: 'Temp Mail for Gemini: Check If You Need an Account',
    heading: 'Temp mail for Gemini: you are really making a Google Account',
    description:
      'Temp mail for Gemini is rarely needed, as some features work signed out. See what a Google Account on an expiring email loses and how to fix it.',
    reviewed: '2026-12-23',
    intro:
      'If you just want to try Gemini, open gemini.google.com first: Google says some features work without signing in. Anything more, including saved history, needs a Google Account, and that account should not rest on a temporary address. It is the sign-in for far more than a chatbot, and its notices and recovery messages can follow the email you gave.',
    sections: [
      {
        id: 'gemini-noaccount',
        heading: 'Do you need an email address at all?',
        blocks: [
          { p: 'Google’s <a href="https://support.google.com/gemini/answer/13278668">sign-in requirements for Gemini Apps</a> say you can use some features of the web app signed out. To save your history or use more, you sign in with a personal Google Account, or with a work or school account that an administrator has enabled.' },
          { p: 'You may already have one. Google notes that anyone who has signed in to <a href="https://support.google.com/accounts/answer/27441">Gmail, Maps, YouTube or another product</a> has a Google Account and can reuse it. That removes the need for any new address.' },
          { p: 'Ages matter: 13 or your country’s minimum for a personal or school account, and 18 with a work account.' },
        ],
      },
      {
        id: 'gemini-uses',
        heading: 'What Google sends to a non-Gmail sign-up address',
        blocks: [
          { p: 'You can create a Google Account with an address you already own. When you do, that mailbox takes on several jobs:' },
          { ul: [
            '<strong>Account creation:</strong> Google sends a <a href="https://support.google.com/accounts/answer/63950">verification code</a>, and without verifying you cannot finish creating the account.',
            '<strong>Sign-in name:</strong> the address is how you identify yourself to Google services.',
            '<strong>Notifications:</strong> account messages go to the non-Google address you signed up with unless you change the contact email.',
          ] },
          { p: 'So a temporary inbox may get you through the first screen and then sit at the centre of an account that also covers Drive, YouTube and Play.' },
        ],
      },
      {
        id: 'gemini-expiry',
        heading: 'What an expired inbox breaks',
        blocks: [
          { p: 'Here an address begins with 7 days. While it is running you can renew it, though never more than 7 days from the current moment, and each email is deleted 24 hours after it arrives. Our scheduled clean-up, which runs every 5 minutes, then deletes expired inboxes. A Google Account outlives that by years.' },
          { ul: [
            '<strong>Security alerts arrive nowhere,</strong> so a stranger’s sign-in can pass unnoticed.',
            '<strong>Verification prompts stall</strong> if Google asks you to confirm the address again.',
            '<strong>Recovery gets harder.</strong> Google says recovery information cannot be added once you are locked out or in the recovery process.',
            '<strong>Your chats go with the account.</strong> Losing access to it means losing access to saved Gemini history.',
          ] },
        ],
      },
      {
        id: 'gemini-fit',
        heading: 'Reasonable and unreasonable uses',
        blocks: [
          { ul: [
            '<strong>Reasonable:</strong> using our inbox as the recipient while testing mail from a program you wrote, including one that calls the Gemini API.',
            '<strong>Not reasonable:</strong> the sign-up or recovery address of any Google Account you want to keep, above all one with a paid plan, files or photos.',
            '<strong>Not something we support:</strong> churning out accounts to stretch free limits or to get around an age rule or an account block.',
          ] },
        ],
      },
      {
        id: 'gemini-alternatives',
        heading: 'Better choices than a disposable address',
        blocks: [
          { ul: [
            '<strong>Stay signed out</strong> for a quick question, and keep personal details out of the prompt.',
            '<strong>Use the account you have,</strong> after checking its recovery phone and email.',
            '<strong>Make a separate Gmail address</strong> if you want AI experiments apart from your main life. It comes with its own lasting inbox.',
            '<strong>Use another permanent mailbox</strong> you already own, if you prefer no new Gmail.',
          ] },
          { p: 'Weighing other assistants too? See the email rules we found for <a href="/use-case/claude/">Claude</a> and <a href="/use-case/chatgpt/">ChatGPT</a>.' },
        ],
      },
      {
        id: 'gemini-fix',
        heading: 'Built a Google Account on temporary mail? Repair it now',
        blocks: [
          { p: 'Timing matters here. Google warns that after you change recovery details it <a href="https://support.google.com/accounts/answer/183723">may send codes to the previous ones for 7 days</a>, longer than our longest inbox. Stay signed in throughout.' },
          { ol: [
            'Extend the temporary inbox to the maximum while it still exists.',
            'Add a recovery email and a recovery phone that you control. A new phone number can take up to 7 days to take effect.',
            'Add a lasting <a href="https://support.google.com/accounts/answer/176347">alternate email</a> and click the link Google sends to it.',
            'For a permanent fix, Google says a non-Gmail account can switch by <a href="https://support.google.com/accounts/answer/19870">adding Gmail to the account</a>.',
            'Check the contact email, so notifications reach a mailbox you read.',
          ] },
          { p: 'Already locked out and the inbox gone? Try Google’s account recovery; Google decides the outcome. We cannot bring back the old address, because ours are generated at random.' },
        ],
      },
      {
        id: 'gemini-code',
        heading: 'Google verification code not arriving?',
        blocks: [
          { ol: [
            'Check the address you typed. A small typo means the code went to someone else’s mailbox or nowhere.',
            'Look in spam and bulk folders.',
            'Add account-verification-noreply@google.com to your address book and ask for a new message.',
            'If a verification link fails, paste it into the address bar, or request a fresh one if it expired.',
            'On InboxForNow, confirm the countdown has time left. Google may not send to our domain; switch to a lasting address rather than retrying. Our <a href="/guides/email-not-arriving/">guide to codes that never show up</a> helps separate the causes.',
          ] },
        ],
      },
    ],
    faqs: [
      { q: 'Can I use Gemini with temp mail?', a: 'Only indirectly, as the address on a new Google Account, and we advise against it. A temporary inbox is not a Gmail account and will usually be gone by the time the account next writes to you.' },
      { q: 'Can I use Gemini without signing in?', a: 'Google says some features of the web app are available without signing in. Saving history and other features need a Google Account.' },
      { q: 'Does Google accept disposable email addresses for new accounts?', a: 'We do not know. Google documents sign-up with an existing address and a code, but we have not tested whether that code reaches our domains.' },
      { q: 'How old do I have to be to use Gemini?', a: 'With a personal or school Google Account, at least 13 or the minimum age in your country. With a work account, 18.' },
      { q: 'Is a Google Account the same as a Gmail address?', a: 'No. Google treats them as separate: an account can sign in with a non-Google address, and Gmail is one of the services it can include.' },
      { q: 'Can a work or school address be used instead?', a: 'A work or school Google Account works with Gemini only if the administrator allows it, and the organization controls that account. Keep personal chats on a personal one.' },
    ],
    sources: [
      { title: 'Gemini Apps Help: what you need to sign in', url: 'https://support.google.com/gemini/answer/13278668', fact: 'Signed-out use, account types and age limits.' },
      { title: 'Google Account Help: create a Google Account', url: 'https://support.google.com/accounts/answer/27441', fact: 'Existing email sign-up, account versus Gmail, notification address.' },
      { title: 'Google Account Help: verify your account', url: 'https://support.google.com/accounts/answer/63950', fact: 'Code to a non-Google address and delivery troubleshooting.' },
      { title: 'Google Account Help: recovery information', url: 'https://support.google.com/accounts/answer/183723', fact: 'Recovery details, lockout limit and the 7-day transition.' },
      { title: 'Google Account Help: alternate email', url: 'https://support.google.com/accounts/answer/176347', fact: 'Adding and verifying another sign-in address.' },
      { title: 'Google Account Help: change your account email', url: 'https://support.google.com/accounts/answer/19870', fact: 'Moving from a non-Gmail to a Gmail address.' },
    ],
    unverified: [
      'Whether Google accepts or blocks disposable email domains, including ours',
      'Whether a particular new account will also be asked for a phone number',
      'What Google’s account recovery will decide in any case',
    ],
  },
];

export const guideMap = Object.fromEntries(guides.map((g) => [g.slug, g])) as Record<string, UseCaseGuide>;
