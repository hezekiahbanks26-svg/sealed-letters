export interface KeepsakeCard {
  id: string;
  stamp: string;
  title: string;
  excerpt: string;
  detail: string;
  marginNote: string;
}

export interface OpeningVerdict {
  label: string;
  leftLabel: string;
  leftValue: number;
  rightLabel: string;
  rightValue: number;
  note: string;
}

export interface LetterData {
  /** URL identifier used in `#<slug>` or `?to=<slug>` */
  slug: string;
  /** Short name or initial stamped on the wax seal and postmark */
  recipientShort: string;
  /** Recipient's display name */
  recipientFull: string;
  /** Signed name shown in cursive at the very end */
  senderName: string;
  /** Optional email address for pre-filled reply button */
  replyEmail?: string;
  /** Postmark city / label */
  locationStamp: string;
  yearClosing: string;
  yearNext: string;
  /** ISO-8601 unlock timestamp with timezone offset */
  unlockAtIso: string;
  /** Secret `?preview=<key>` bypass so you can test before unlock time */
  previewKey: string;
  /** Optional audio path in `/public`, e.g. `./voice-note.mp3` */
  voiceNotePath?: string;

  chapterLabels: readonly [string, string, string, string, string, string];

  lockScreen: {
    teaser: string;
    handNote: string;
  };

  envelope: {
    subtitle: string;
    cardQuote: string;
    cardSubnote: string;
  };

  opening: {
    eyebrow: string;
    headingLead: string;
    headingAccent: string;
    paragraphs: string[];
    meterQuestion?: string;
    meterTieBadge?: string;
    verdicts?: OpeningVerdict[];
  };

  facade: {
    eyebrow: string;
    headingLead: string;
    headingAccent: string;
    paragraphs: string[];
    frontEyebrow: string;
    frontQuote: string;
    frontSubnote: string;
    backEyebrow: string;
    backQuote: string;
    backHandNote: string;
  };

  keepsakes: {
    eyebrow: string;
    headingLead: string;
    headingAccent: string;
    intro: string;
    cards: KeepsakeCard[];
  };

  voucher: {
    eyebrow: string;
    headingLead: string;
    headingAccent: string;
    paragraphs: string[];
    badge: string;
    forLabel: string;
    title: string;
    items: string[];
    claimedLabel: string;
    unclaimedLabel: string;
    claimButton: string;
    claimedButton: string;
  };

  forYou: {
    eyebrow: string;
    headingLead: string;
    headingAccent: string;
    headingTail: string;
    bodyParagraph: string;
    highlightQuote: string;
    closingParagraph: string;
  };

  midnight: {
    headingLead: string;
    headingAccent: string;
    intro: string;
    handNote: string;
    lanternPrompt: string;
    lanternButton: string;
    lanternLitMessage: string;
    confessionLead: string;
    confessionButton: string;
    revealLine: string;
    revealSubnote: string;
    replyButtonLabel: string;
    replySubject: string;
    replyPlaceholder: string;
  };

  /** Plain text version used for "Copy full letter" */
  fullLetterText: string;
}
