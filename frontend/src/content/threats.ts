export type LessonStatus = 'published' | 'overview';

export interface SourceReference {
  title: string;
  publisher: string;
  url: string;
}

export interface LessonContent {
  definition: string;
  whyItMatters: string;
  howItWorks: string[];
  timeline: { title: string; detail: string }[];
  manipulation: string;
  warningSigns: string[];
  consequences: string[];
  prevention: string[];
  response: string[];
  misconceptions: { claim: string; correction: string }[];
  objectives: string[];
  fictionalEmail: {
    sender: string;
    subject: string;
    body: string;
    annotations: { label: string; explanation: string }[];
  };
}

export interface Threat {
  slug: string;
  name: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate';
  minutes?: number;
  status: LessonStatus;
  summary: string;
  intro: string;
  signs: string[];
  steps: string[];
  related: string[];
  tags: string[];
  objectives: string[];
  reviewedAt?: string;
  references: SourceReference[];
  content?: LessonContent;
}

const groups: [string, string[]][] = [
  ['Phishing & impersonation', ['Email phishing', 'Spear phishing', 'SMS phishing (smishing)', 'Voice phishing (vishing)', 'QR-code phishing (quishing)', 'Social media phishing', 'Clone phishing', 'Impersonation scams', 'Business email compromise', 'Tech-support scams']],
  ['Social engineering & financial deception', ['Romance and confidence scams', 'Fake job and recruitment scams', 'Urgency and authority manipulation', 'Investment scams', 'Cryptocurrency scams', 'Fake online shopping', 'Advance-fee scams', 'Payment and QR-code fraud', 'Rental and real-estate scams']],
  ['Account & identity', ['Account takeover', 'Credential theft', 'Password reuse attacks', 'SIM swapping', 'Identity theft', 'Session and account hijacking']],
  ['Malware & data', ['Ransomware', 'Spyware', 'Trojan malware', 'Malicious mobile applications', 'Data theft and information breaches']],
];

const generalSigns = [
  'The contact is unexpected or difficult to verify independently.',
  'There is pressure to act quickly, keep a secret, or skip normal checks.',
  'The request involves sensitive information, money, or an unfamiliar link or file.',
];

const generalSteps = [
  'Pause before responding. Contact the organization or person using a method you already trust.',
  'Do not share passwords, one-time codes, or payment details in response to an unexpected request.',
  'If you already acted, use a trusted device to secure affected accounts and ask someone you trust for help.',
];

const phishingLesson: LessonContent = {
  definition: 'Email phishing is a deceptive email that pretends to come from a trusted person or organization to influence you to click a link, open an attachment, share information, or send money.',
  whyItMatters: 'A convincing message can lead to a harmful download, a stolen password, an unwanted payment, or disclosure of personal information. A suspicious message is not proof that your device or account has been affected.',
  howItWorks: [
    'A sender uses a familiar name, service, or situation to make contact feel expected.',
    'The message gives a reason to act, such as checking a delivery or fixing an account issue.',
    'A link, attachment, reply, or payment request moves the conversation toward the sender’s goal.',
    'If someone responds, the sender may ask for more information or try to use what was shared.',
  ],
  timeline: [
    { title: 'A message arrives', detail: 'The inbox shows a fictional delivery update that the learner did not expect.' },
    { title: 'A decision is requested', detail: 'The message says a small fee is needed quickly and includes a link.' },
    { title: 'Pause and verify', detail: 'The recipient avoids the link and checks the delivery through the official app or a trusted contact route.' },
    { title: 'Report and move on', detail: 'If suspicious, the message can be reported using the email provider’s tools and then deleted.' },
  ],
  manipulation: 'Phishing can borrow trust, create urgency, or use a believable everyday story. These pressures can catch anyone off guard; they do not mean the recipient was careless.',
  warningSigns: [
    'The message was unexpected or does not fit what you were doing.',
    'It pushes you to act quickly or uses an emotional threat or reward.',
    'The sender address or reply route does not match the organization’s known contact details. Sender names and addresses can be misleading, so this clue alone is not a verdict.',
    'It asks for a password, one-time code, payment, or personal details through an unexpected link or reply.',
    'It includes an unexpected attachment or link. Do not open it just to inspect it.',
  ],
  consequences: [
    'A person may be led to share a password or personal information.',
    'An attachment or download may create a device-security concern.',
    'A person may be pressured into a payment or further contact.',
  ],
  prevention: [
    'For an unexpected request, open the service’s official app or type its known address yourself instead of using the message link.',
    'Verify through a phone number or contact route you already trust, not details supplied in the message.',
    'Use unique passwords and turn on multi-factor authentication where available.',
    'Use your email provider’s report-spam or report-phishing option for suspicious messages.',
  ],
  response: [
    'If you only received the message, do not reply, open attachments, or follow its links. Report it through your email provider and delete it.',
    'If you entered a password, go directly to the real service from a trusted device, change that password, and review active sessions and recovery options. Change it anywhere else it was reused.',
    'If you shared a one-time code, payment details, or money, tell a trusted adult or support person and contact the relevant service or financial provider using its official contact route.',
    'If you opened an attachment or installed something, avoid entering more information and ask a trusted adult or qualified support person to help check the device.',
  ],
  misconceptions: [
    { claim: 'Only messages with spelling mistakes are phishing.', correction: 'A message can look polished and still be deceptive. Grammar alone cannot verify a sender.' },
    { claim: 'A familiar logo proves the email is real.', correction: 'Images and display names can be copied. Check the request using a separate trusted route.' },
    { claim: 'If I clicked once, my device is definitely compromised.', correction: 'A click by itself does not tell you what happened. Do not enter more information; ask for help if a download started or details were shared.' },
  ],
  objectives: [
    'Describe phishing in everyday language.',
    'Identify several warning signs without treating any single sign as proof.',
    'Choose a safer way to verify an unexpected request.',
    'Name a useful first step if information was already shared.',
  ],
  fictionalEmail: {
    sender: 'Parcel Desk <updates@parcel-notices.example>',
    subject: 'Delivery update: please check your details',
    body: 'A delivery is waiting. Use the button below today to confirm a small handling fee. If you did not order anything, sign in to review your account.',
    annotations: [
      { label: 'Unexpected sender', explanation: 'The message arrives without a delivery the recipient recognizes. Verify through the shop or delivery service already used.' },
      { label: 'Pressure to act', explanation: 'The deadline encourages a quick choice. Urgency is a reason to pause and check independently.' },
      { label: 'Payment and sign-in request', explanation: 'The message combines a fee with an account sign-in prompt. Do not provide payment or account details through an unexpected message.' },
    ],
  },
};

const customIntros: Record<string, string> = {
  'Email phishing': phishingLesson.definition,
  'SMS phishing (smishing)': 'A text message uses a false story—such as a delivery issue or account alert—to push you toward a link or reply.',
  'Voice phishing (vishing)': 'A caller pretends to represent a trusted organization and pressures you to share information or follow instructions.',
  'Fake online shopping': 'A storefront or listing may imitate a real shop, advertise implausible deals, or take payment without delivering what was promised.',
  'Account takeover': 'Someone gains access to an account and may use it to view private information, impersonate you, or lock you out.',
  Ransomware: 'Malicious software can block access to files or systems and demand payment. Recovery should involve trusted technical help.',
};

const phishingReferences: SourceReference[] = [
  { title: 'Avoid Phishing Scams with Three Simple Tips', publisher: 'Cybersecurity and Infrastructure Security Agency (CISA)', url: 'https://www.cisa.gov/sites/default/files/2024-09/Secure-Our-World-Phishing-Tip-Sheet.pdf' },
  { title: 'How To Recognize and Avoid Phishing Scams', publisher: 'Federal Trade Commission (FTC)', url: 'https://consumer.ftc.gov/articles/how-recognize-avoid-phishing-scams' },
];

function slugify(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export const threats: Threat[] = groups.flatMap(([category, names]) => names.map((name, index) => {
  const isPublished = name === 'Email phishing';
  const slug = slugify(name);
  return {
    slug,
    name,
    category,
    difficulty: index < 6 ? 'Beginner' as const : 'Intermediate' as const,
    ...(isPublished ? { minutes: 5, status: 'published' as const } : { status: 'overview' as const }),
    summary: isPublished
      ? 'Learn how deceptive emails use trust and pressure, how to verify requests, and what to do if information was shared.'
      : `A topic overview of ${name.toLowerCase()}. Detailed, reviewed lesson content is still in development.`,
    intro: customIntros[name] ?? `${name} describes a way people may be manipulated, accounts or information put at risk, or harmful software introduced. The details vary, so focus on context and verification rather than one clue alone.`,
    signs: isPublished ? phishingLesson.warningSigns : generalSigns,
    steps: isPublished ? phishingLesson.response : generalSteps,
    related: [],
    tags: [category.toLowerCase(), slug],
    objectives: isPublished ? phishingLesson.objectives : [],
    ...(isPublished ? { reviewedAt: '2026-12-08', references: phishingReferences, content: phishingLesson } : { references: [] }),
  };
}));

const relatedTopics: Record<string, string[]> = {
  'email-phishing': ['spear-phishing', 'sms-phishing-smishing'],
  'spear-phishing': ['email-phishing', 'business-email-compromise'],
  'sms-phishing-smishing': ['email-phishing', 'qr-code-phishing-quishing'],
  'voice-phishing-vishing': ['impersonation-scams', 'sms-phishing-smishing'],
  'qr-code-phishing-quishing': ['sms-phishing-smishing', 'fake-online-shopping'],
  'social-media-phishing': ['impersonation-scams', 'romance-and-confidence-scams'],
  'clone-phishing': ['email-phishing', 'business-email-compromise'],
  'impersonation-scams': ['voice-phishing-vishing', 'tech-support-scams'],
  'business-email-compromise': ['spear-phishing', 'impersonation-scams'],
  'tech-support-scams': ['impersonation-scams', 'spyware'],
  'romance-and-confidence-scams': ['investment-scams', 'urgency-and-authority-manipulation'],
  'fake-job-and-recruitment-scams': ['advance-fee-scams', 'impersonation-scams'],
  'urgency-and-authority-manipulation': ['email-phishing', 'impersonation-scams'],
  'investment-scams': ['cryptocurrency-scams', 'advance-fee-scams'],
  'cryptocurrency-scams': ['investment-scams', 'account-takeover'],
  'fake-online-shopping': ['payment-and-qr-code-fraud', 'qr-code-phishing-quishing'],
  'advance-fee-scams': ['fake-job-and-recruitment-scams', 'rental-and-real-estate-scams'],
  'payment-and-qr-code-fraud': ['fake-online-shopping', 'qr-code-phishing-quishing'],
  'rental-and-real-estate-scams': ['advance-fee-scams', 'fake-job-and-recruitment-scams'],
  'account-takeover': ['credential-theft', 'session-and-account-hijacking'],
  'credential-theft': ['email-phishing', 'password-reuse-attacks'],
  'password-reuse-attacks': ['credential-theft', 'account-takeover'],
  'sim-swapping': ['account-takeover', 'identity-theft'],
  'identity-theft': ['data-theft-and-information-breaches', 'account-takeover'],
  'session-and-account-hijacking': ['account-takeover', 'spyware'],
  ransomware: ['trojan-malware', 'data-theft-and-information-breaches'],
  spyware: ['malicious-mobile-applications', 'trojan-malware'],
  'trojan-malware': ['spyware', 'ransomware'],
  'malicious-mobile-applications': ['spyware', 'trojan-malware'],
  'data-theft-and-information-breaches': ['identity-theft', 'credential-theft'],
};

threats.forEach((threat) => {
  threat.related = relatedTopics[threat.slug] ?? [];
});

export const publishedLessons = threats.filter((threat) => threat.status === 'published' && threat.content !== undefined);
export const threatBySlug = (slug: string): Threat | undefined => threats.find((threat) => threat.slug === slug);
