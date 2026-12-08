export interface LearningPathDefinition {
  slug: string;
  name: string;
  description: string;
  topicSlugs: string[];
}

export const learningPaths: LearningPathDefinition[] = [
  {
    slug: 'digital-safety-fundamentals', name: 'Digital Safety Fundamentals',
    description: 'Build steady habits for everyday online activity.',
    topicSlugs: ['email-phishing', 'impersonation-scams', 'account-takeover', 'identity-theft', 'fake-online-shopping'],
  },
  {
    slug: 'recognizing-online-scams', name: 'Recognizing Online Scams',
    description: 'Practice spotting pressure and checking unexpected requests.',
    topicSlugs: ['email-phishing', 'sms-phishing-smishing', 'voice-phishing-vishing', 'fake-job-and-recruitment-scams', 'urgency-and-authority-manipulation', 'investment-scams', 'romance-and-confidence-scams'],
  },
  {
    slug: 'email-and-messaging-safety', name: 'Email and Messaging Safety',
    description: 'Explore safer ways to handle messages, links, and requests.',
    topicSlugs: ['email-phishing', 'spear-phishing', 'sms-phishing-smishing', 'voice-phishing-vishing', 'qr-code-phishing-quishing', 'clone-phishing', 'business-email-compromise', 'tech-support-scams'],
  },
  {
    slug: 'social-media-safety', name: 'Social Media Safety',
    description: 'Think through impersonation and unexpected social contact.',
    topicSlugs: ['social-media-phishing', 'romance-and-confidence-scams', 'impersonation-scams', 'account-takeover'],
  },
  {
    slug: 'account-and-password-protection', name: 'Account and Password Protection',
    description: 'Understand account access risks and protective next steps.',
    topicSlugs: ['account-takeover', 'credential-theft', 'password-reuse-attacks', 'sim-swapping', 'identity-theft', 'session-and-account-hijacking'],
  },
  {
    slug: 'mobile-device-safety', name: 'Mobile Device Safety',
    description: 'Learn about unexpected apps, messages, and device concerns.',
    topicSlugs: ['malicious-mobile-applications', 'spyware', 'trojan-malware', 'ransomware', 'qr-code-phishing-quishing', 'sim-swapping'],
  },
  {
    slug: 'financial-and-shopping-safety', name: 'Financial and Shopping Safety',
    description: 'Pause and verify before payment, investment, or purchase decisions.',
    topicSlugs: ['investment-scams', 'cryptocurrency-scams', 'fake-online-shopping', 'payment-and-qr-code-fraud', 'advance-fee-scams', 'rental-and-real-estate-scams', 'fake-job-and-recruitment-scams'],
  },
  {
    slug: 'incident-response-fundamentals', name: 'Incident Response Fundamentals',
    description: 'Choose calm first steps if an account or device may be affected.',
    topicSlugs: ['email-phishing', 'account-takeover', 'identity-theft', 'ransomware', 'spyware', 'data-theft-and-information-breaches'],
  },
];
