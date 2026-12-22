import type { GuideFaq, GuideSection, GuideSource } from './usecase-guides';

// Content for /guides/edu-temp-mail/.
//
// Rules for editing this file:
// - A claim about .edu eligibility or a student programme needs a page that was actually read,
//   listed in `sources` and linked inline. EDUCAUSE's own pages are not quoted here because
//   none was read; the .edu rules come from NTIA and IANA.
// - InboxForNow has no .edu domain. Never add steps for getting a school address or student
//   discount that the reader is not entitled to.
const iana = 'https://www.iana.org/domains/root/db/edu.html';
const ntia = 'https://www.ntia.gov/page/edu-cooperative-agreement';
const amendment9 = 'https://www.ntia.gov/files/ntia/publications/eduamend9.pdf';
const amendment28 = 'https://www.ntia.gov/files/ntia/publications/edu_cooperative_agreement_amendment_28.pdf';
const amendment32 = 'https://www.ntia.gov/files/ntia/publications/edu01_amendment_32.pdf';
const amendment34 = 'https://www.ntia.gov/sites/default/files/2026-09/amendment-34.pdf';
const unidays = 'https://www.myunidays.com/US/en-US/terms-of-service';
const studentBeans = 'https://www.studentbeans.com/en-us/us/accounts/info/terms';
const spotify = 'https://support.spotify.com/us/article/premium-student/';
const spotifyCheck = 'https://support.spotify.com/us/article/student-verification-not-working/';
const github = 'https://docs.github.com/en/education/about-github-education/github-education-for-students/apply-to-github-education-as-a-student';

const link = (url: string, text: string) => `<a href="${url}">${text}</a>`;

export const eduGuide: {
  heading: string;
  title: string;
  description: string;
  intro: string;
  sections: GuideSection[];
  faqs: GuideFaq[];
  sources: GuideSource[];
  unverified: string[];
} = {
  heading: 'Edu temp mail: we don’t offer .edu addresses, and here is why',
  title: 'Edu Temp Mail: No .edu Address Here, and Why · InboxForNow',
  description:
    'Looking for edu temp mail? InboxForNow has no .edu addresses. See who can register .edu, how student discounts check enrollment, and what temp mail suits.',
  intro:
    'InboxForNow does <strong>not</strong> provide .edu email addresses. An inbox created here gets an address at <code>veqla.com</code>, an ordinary .com domain. If a form asks for a school address or proof that you study somewhere, our address will not give it either one. This page explains what .edu is, why a temporary mail service is not an organisation that can register it, and where a short-lived inbox still helps a student.',
  sections: [
    {
      id: 'short-answer',
      heading: 'The short answer',
      blocks: [
        { ul: [
          '<strong>Can InboxForNow make a .edu address?</strong> No. The address is generated for you on <code>veqla.com</code>, and you cannot switch it to another domain.',
          '<strong>Can it pass a student check?</strong> Treat the answer as no. The address says nothing about where you are enrolled.',
          '<strong>Is there a legitimate shortcut?</strong> No. A school address comes from the school, and student pricing is for people who are students.',
          '<strong>Is temp mail still useful to students?</strong> Yes, for sign-ups that have nothing to do with student status and that you will not need to recover.',
        ] },
      ],
    },
    {
      id: 'what-is-edu',
      heading: 'What a .edu address is',
      blocks: [
        { p: `.edu is a top-level domain, the last part of a name such as <code>university.edu</code>. ${link(iana, 'IANA’s root zone record for .edu')} names EDUCAUSE as its manager. The US National Telecommunications and Information Administration (NTIA) says on its ${link(ntia, '.edu Cooperative Agreement page')} that it “has a cooperative agreement with EDUCAUSE for the management of the .edu domain name space,” and describes the domain as “established for use by educational institutions” and “generally restricted to use by postsecondary institutions.”` },
        { p: 'So there are two different things here. The <strong>domain</strong> is registered by an organisation. A <strong>mailbox</strong> on that domain, such as a student’s address, is created by whoever runs the mail system for that organisation. Registering at a website does not create one, and an address is not a .edu address unless .edu is the very end of it. Something like <code>name@college.edu.example.com</code> belongs to <code>example.com</code>. A country domain that contains the letters, such as one ending in <code>.edu.au</code>, is a separate namespace under that country code.' },
      ],
    },
    {
      id: 'eligibility',
      heading: 'Who can register a .edu domain',
      blocks: [
        { p: `The eligibility rules are part of the agreement between the US Department of Commerce and EDUCAUSE, and changes to them are published as amendments. ${link(amendment9, 'Amendment 9, from October 2004')}, set out two categories:` },
        { ul: [
          '<strong>Accredited institutions:</strong> “postsecondary institutions accredited by one of the agencies on the Department of Education list of National Recognized Accrediting Agencies.”',
          '<strong>System or district offices:</strong> university system offices, state coordinating boards, community college district offices and equivalent bodies in the United States whose principal activity is managing and governing such institutions, and which a state, local or national government has set up or recognised to do it.',
        ] },
        { p: `${link(amendment28, 'Amendment 28, effective April 2016')}, added certain associations and non-profits whose members are mostly colleges, universities and other educational organisations, “provided that at least 75 percent of their Institutional members are themselves eligible.” ${link(amendment32, 'Amendment 32, from June 2021')}, let eligible institutions register up to two .edu names and granted a specific exemption for some Department of Defense entities.` },
        { p: `The arrangement is current. ${link(amendment34, 'Amendment 34, signed in September 2026')}, extends the agreement to September 30, 2031 and authorises a $184 fee for new and renewal .edu registrations after January 1, 2027. It states that the agreement’s other terms are unchanged. Paying a fee is a step for a registrant; it is not what makes anyone eligible.` },
      ],
    },
    {
      id: 'why-not',
      heading: 'Why a temp mail service cannot legitimately issue .edu addresses',
      blocks: [
        { p: 'Read the categories again with a disposable inbox service in mind. It is not an accredited college, not a system office that governs colleges, and not an association of them. It therefore has no basis to register a .edu domain of its own. An address that really ends in .edu would have to sit on a domain held by some other organisation, which controls that domain and its mail.' },
        { p: 'We have not examined other services that advertise “edu temp mail,” so we make no claim about what any particular one does. Before using such an address, it is worth asking three questions:' },
        { ul: [
          '<strong>Does the address actually end in .edu?</strong> A name that merely contains “edu” is not the same thing.',
          '<strong>Whose domain is it?</strong> If it belongs to a school, did that school give the service permission to hand out mailboxes? A service that cannot say is asking you to use somebody else’s identity.',
          '<strong>Who else can read the mail?</strong> Whoever runs a mail system can see and control what arrives there, including password-reset links for anything you registered with that address.',
        ] },
        { p: 'This page gives no method for getting a school address you are not entitled to, and we do not intend to add one.' },
      ],
    },
    {
      id: 'verification',
      heading: 'Student discounts check enrollment, not just an ending',
      blocks: [
        { p: 'If a student price is what you are after, note that these programmes do more than look for .edu at the end of an address:' },
        { ul: [
          `<strong>Spotify:</strong> its ${link(spotify, 'Premium Student page')} says eligible college and university students get the discount and “need to renew and reverify every 12 months.” You log into your school’s portal or upload proof of enrollment, and “You don’t need to register your student email address to your Spotify account to be eligible for the discount.” Its ${link(spotifyCheck, 'verification help page')} says an uploaded document must be an official one from your university or college “that clearly indicates your enrollment in the current term.”`,
          `<strong>GitHub Education:</strong> the ${link(github, 'student application page')} requires that you are enrolled in a degree- or diploma-granting program and that you “Provide documents that prove your current student status.”`,
          `<strong>Student Beans:</strong> its ${link(studentBeans, 'member terms')} describe a verification service that includes “the use of automated tools, document checks, and one-time passcode delivery.”`,
        ] },
        { p: 'A fake or borrowed school address does not produce an enrollment record, a school login or a current student document. Even where a form accepts an address at first, a programme that reverifies can ask again later.' },
      ],
    },
    {
      id: 'terms',
      heading: 'Claiming to be a student can breach the terms you agree to',
      blocks: [
        { p: `This is not only a matter of the code failing to arrive. ${link(unidays, 'UNiDAYS’ terms')} make you promise that the information you submit is “true, accurate, and complete,” and agree that you will not “falsify any element of Verification.” UNiDAYS reserves the right to deny verification or to cancel or suspend an account if it detects or suspects a violation, and says fraudulent activity may be reported to law-enforcement agencies.` },
        { p: `The ${link(studentBeans, 'Student Beans terms')} list “Impersonate others or misrepresent your consumer group status” among the things members agree not to do. Submitting false information can lead to access being suspended or permanently disabled, with or without notice, and to further action where appropriate.` },
        { p: 'The practical cost can be more than losing one discount: an account you rely on can be closed. If you are not currently a student, choose a regular plan, a free tier or an offer that does not ask for student status.' },
      ],
    },
    {
      id: 'really-a-student',
      heading: 'If you are a student and need verification',
      blocks: [
        { ol: [
          'Ask your school’s IT help desk or admissions office whether you are issued an email address, and when it becomes active. Use that address where a programme asks for a school email.',
          `Not every school issues one. GitHub’s page says that if your institution does not issue academic emails, you should provide official documentation explaining that policy, such as a school webpage or a letter on letterhead.`,
          'Read which documents the programme accepts before uploading anything, and send them only through the programme’s own verification flow, never to a temporary inbox or an unfamiliar site.',
          'Register discounts with an address you will still control at renewal time. A reverification notice sent to an expired inbox is lost.',
        ] },
      ],
    },
    {
      id: 'good-uses',
      heading: 'What a temporary inbox is good for when you are a student',
      blocks: [
        { p: 'A temporary address is useful when a site wants an email only so it can send you one thing now. Sensible examples:' },
        { ul: [
          '<strong>Newsletter and mailing-list sign-ups</strong> that you only want to sample, such as a site that gates a study-tips PDF behind an email box.',
          '<strong>One-off downloads</strong> where the link arrives by email and you will save the file immediately. Attachments are not kept, so the email needs to contain a link.',
          '<strong>Trials that do not require student status</strong> and hold nothing you want to keep. If a trial takes a payment card, use a lasting address instead, so billing and renewal notices reach you.',
          '<strong>Coursework that sends email:</strong> if you are building a sign-up form for a class project, a fresh address gives you a clean recipient. Our <a href="/guides/testing-signup-emails/">signup email testing guide</a> walks through it.',
          '<strong>Keeping your school inbox clean:</strong> marketing sign-ups that go to a temporary address never start arriving next to messages from your instructors.',
        ] },
        { p: 'Some sites reject disposable domains. When that happens, use an address the site supports, and do not use new inboxes to repeat a free trial or get around a limit.' },
      ],
    },
    {
      id: 'how-it-works',
      heading: 'What you get from InboxForNow',
      blocks: [
        { ol: [
          '<a href="/">Open the inbox</a>. An address at <code>veqla.com</code> is created without an account or your name.',
          'Copy the address into the permitted form and keep the tab open while you wait.',
          'The timer starts at 10 minutes. You can add 10 minutes, 1 hour or 24 hours while the inbox is active, with at most 24 hours remaining.',
          'Read the message or copy the code. Images, styles, scripts, forms and attachments are removed, and you cannot reply or forward.',
          'Delete the inbox when done. Otherwise access ends at expiry, and a cleanup job that runs every 5 minutes hard-deletes the stored mail.',
        ] },
      ],
    },
    {
      id: 'which-address',
      heading: 'Which address should you use?',
      blocks: [
        { ul: [
          '<strong>Coursework, grades, financial aid, anything from your school:</strong> your school address.',
          '<strong>A student discount:</strong> whatever the programme asks for, backed by real enrollment.',
          '<strong>Purchases, subscriptions, software licences and accounts with your work in them:</strong> a personal address or lasting alias that will survive graduation.',
          '<strong>A newsletter taster or a single download:</strong> a temporary inbox.',
          '<strong>Testing mail your own project sends:</strong> a temporary inbox for a quick manual check, or a local mail catcher for repeatable tests.',
        ] },
        { p: 'The test is simple: will you need to receive mail at this address again? A password reset, a receipt or a reverification request can arrive months later. If the answer is yes or maybe, do not use an inbox that expires. See <a href="/use-case/">platform-specific limits</a> for services where this matters.' },
      ],
    },
  ],
  faqs: [
    { q: 'Does InboxForNow give out .edu email addresses?', a: 'No. Inboxes are created at veqla.com, which is a .com domain. There is no .edu option, paid or free.' },
    { q: 'Can a temp mail service legitimately issue a .edu address?', a: 'Not on its own domain. The published .edu categories cover accredited postsecondary institutions, their system or district offices and certain associations of them. A disposable inbox service is none of these.' },
    { q: 'How do I get a real .edu email address?', a: 'It comes from a school that holds a .edu domain. If you are enrolled or newly admitted, ask your school whether and when you get one. Some schools issue no student email at all.' },
    { q: 'Will a temporary email pass student verification?', a: 'Do not expect it to. The student programmes described on this page look at enrollment through school logins, documents or other checks, and an InboxForNow address shows nothing about enrollment.' },
    { q: 'Can I get into trouble for using a fake student email?', a: 'UNiDAYS and Student Beans both prohibit falsifying or misrepresenting student status in their terms, and both say they can suspend access. Read the terms of the programme you are dealing with.' },
    { q: 'What if my school does not issue email addresses?', a: 'Use the programme’s document route if it has one. GitHub Education asks for official documentation explaining the school’s policy, and Spotify lets students upload proof of enrollment.' },
    { q: 'What can a student safely use temp mail for?', a: 'Low-stakes, one-time messages that have nothing to do with student status: sampling a newsletter, fetching an emailed download link, or testing mail that your own class project sends.' },
  ],
  sources: [
    { title: 'IANA: .edu root zone record', url: iana, fact: 'EDUCAUSE is listed as the manager of .edu.' },
    { title: 'NTIA: .edu Cooperative Agreement', url: ntia, fact: 'NTIA’s agreement with EDUCAUSE and the general restriction to postsecondary institutions.' },
    { title: 'NTIA: Amendment 9 (2004)', url: amendment9, fact: 'The accredited-institution and system or district office eligibility categories.' },
    { title: 'NTIA: Amendment 28 (2016)', url: amendment28, fact: 'Eligibility for certain associations and non-profits.' },
    { title: 'NTIA: Amendment 32 (2021)', url: amendment32, fact: 'Up to two names per eligible institution and a Department of Defense exemption.' },
    { title: 'NTIA: Amendment 34 (2026)', url: amendment34, fact: 'Extension to 2031 and the registration fee from 2027.' },
    { title: 'Spotify Support: Premium Student', url: spotify, fact: 'Who is eligible, yearly reverification and the proof requested.' },
    { title: 'Spotify Support: Premium Student verification', url: spotifyCheck, fact: 'What an uploaded enrollment document must show.' },
    { title: 'GitHub Docs: apply to GitHub Education as a student', url: github, fact: 'Enrollment and document requirements, including schools without academic email.' },
    { title: 'UNiDAYS: Terms of Service', url: unidays, fact: 'The accuracy promise, the ban on falsifying verification and possible consequences.' },
    { title: 'Student Beans: Member Terms and Conditions', url: studentBeans, fact: 'Verification methods, the ban on misrepresenting status and suspension.' },
  ],
  unverified: [
    'The current wording of EDUCAUSE’s own eligibility page. The categories above come from NTIA’s published amendments.',
    'Whether every existing holder of a .edu domain meets the categories described here.',
    'Whether any particular site or student programme accepts or blocks mail at veqla.com.',
    'The student terms that apply outside the United States, or the rules of programmes not named here. Terms change, so read the live page before you apply.',
  ],
};
