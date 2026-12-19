// Long-form guidance for the Instagram, TikTok, YouTube, Venmo, Reddit and Spotify use-case pages.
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
  slug: 'instagram' | 'tiktok' | 'youtube' | 'venmo' | 'reddit' | 'spotify';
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
  {
    slug: 'venmo',
    heading: 'Temporary email for Venmo: why a payment account needs an inbox you keep',
    description:
      'Can you use temp mail for Venmo? Venmo is a regulated money app that verifies your email, phone and identity. See why a 10-minute inbox is a bad fit and how to switch to a lasting address.',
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
    heading: 'Temp mail for Reddit: what an email does for an account you want to keep',
    description:
      'Thinking of temp mail for Reddit? An email on a Reddit account typically handles verification, password resets and notices. See where a 10-minute inbox is fine and where you risk losing the account.',
    reviewed: '2026-12-19',
    intro:
      'On most websites, including social ones like Reddit, the email on an account is what you use to verify it, reset a forgotten password and receive notifications. A temporary inbox that expires after ten minutes can receive the first message, but it cannot do any of the later jobs, so it only suits an account you are happy to lose.',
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
            'Open an inbox here and extend the timer before you begin so you are not racing it. It can run up to 24 hours.',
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
    heading: 'Temp mail for Spotify: fine for a free-tier try, wrong for Premium',
    description:
      'Temp mail for Spotify: is it safe? See what Spotify uses your email for, why a 10-minute inbox is a poor fit for Premium or a family plan, and how to change the email later.',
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
];

export const guideMap = Object.fromEntries(guides.map((g) => [g.slug, g])) as Record<string, UseCaseGuide>;
