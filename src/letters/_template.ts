import { LetterData } from './types';

/**
 * Starter template for writing a letter to someone else!
 *
 * Steps to add a new recipient:
 * 1. Copy this file to `src/letters/<name>.ts` (for example `src/letters/tunde.ts`).
 * 2. Customize the text, `slug`, `unlockAtIso`, and `previewKey`.
 * 3. Import and register it inside `src/letters/index.ts`.
 * 4. Share the link: `https://<your-site>/#<slug>` (or `?to=<slug>`).
 */
export const templateLetter: LetterData = {
  slug: 'friend-name',
  recipientShort: 'F',
  recipientFull: 'Friend',
  senderName: 'Hezekiah',
  replyEmail: 'hezekiahbanks@gmail.com',
  locationStamp: 'KADUNA',
  yearClosing: '2026',
  yearNext: '2027',
  unlockAtIso: '2026-12-31T23:45:00+01:00',
  previewKey: 'preview-friend',
  voiceNotePath: '',

  chapterLabels: ['Opening', 'The Year', 'Thank Yous', 'Raincheck', 'For You', '2027'],

  lockScreen: {
    teaser: 'I wrote something for you before the year ends. Come back when this timer hits zero.',
    handNote: '“don’t peek early!”',
  },

  envelope: {
    subtitle: 'Before 2026 wraps up, I wanted to leave you a quick note.',
    cardQuote: '“Thank you for being part of my year.”',
    cardSubnote: 'a quiet note for you',
  },

  opening: {
    eyebrow: 'Chapter I · Before I Find the Words',
    headingLead: 'Hey, I wanted to',
    headingAccent: 'thank you.',
    paragraphs: [
      'Write your opening paragraph here.',
      'Add a second short, heartfelt paragraph here.',
    ],
  },

  facade: {
    eyebrow: 'Chapter II · Looking Back',
    headingLead: 'A moment I’ll',
    headingAccent: 'remember.',
    paragraphs: [
      'Share a memory or a moment from the year that meant a lot to you.',
    ],
    frontEyebrow: 'What the year looked like',
    frontQuote: '“A busy, wild year.”',
    frontSubnote: '— on the surface',
    backEyebrow: 'What actually mattered',
    backQuote: 'Having you in my corner made all the difference.',
    backHandNote: 'truly grateful for you.',
  },

  keepsakes: {
    eyebrow: 'Chapter III · Little Thank Yous',
    headingLead: 'A few things I appreciate about',
    headingAccent: 'you.',
    intro: 'Tap each card to unfold a note.',
    cards: [
      {
        id: 'k1',
        stamp: 'NO. 01',
        title: 'Your Kindness',
        excerpt: 'A short teaser line.',
        detail: 'Write a specific memory or thank-you here.',
        marginNote: 'appreciated',
      },
      {
        id: 'k2',
        stamp: 'NO. 02',
        title: 'Showing Up',
        excerpt: 'Another short teaser.',
        detail: 'Write another specific note here.',
        marginNote: 'grateful',
      },
    ],
  },

  voucher: {
    eyebrow: 'Chapter IV · A Small Promise',
    headingLead: 'Here’s a little',
    headingAccent: 'raincheck.',
    paragraphs: [
      'Write a playful or sincere promise for the new year.',
    ],
    badge: 'Official Raincheck · No Expiration',
    forLabel: 'for you only',
    title: 'One Proper Hangout on Me',
    items: [
      'Good food and zero rush.',
      'Catching up properly in 2027.',
    ],
    claimedLabel: 'Claimed & saved',
    unclaimedLabel: 'Waiting to be claimed',
    claimButton: 'Keep this voucher',
    claimedButton: 'Saved!',
  },

  forYou: {
    eyebrow: 'Chapter V · Wishing You Well',
    headingLead: 'Here’s to',
    headingAccent: 'brighter',
    headingTail: 'days ahead.',
    bodyParagraph: 'Write your wish for them heading into the new year.',
    highlightQuote: '“May 2027 be kind to you in every way.”',
    closingParagraph: 'Thank you again for being part of my 2026.',
  },

  midnight: {
    headingLead: 'Happy New Year,',
    headingAccent: 'friend.',
    intro: 'Excited for everything 2027 has waiting for you.',
    handNote: 'feel free to send a note back anytime.',
    lanternPrompt: 'Light a wish for 2027.',
    lanternButton: 'Light the 2027 lantern',
    lanternLitMessage: 'Here’s to peace, growth, and great memories in 2027.',
    confessionLead: 'Just wanted to remind you before midnight:',
    confessionButton: 'Open final note',
    revealLine: 'Grateful for you.',
    revealSubnote: 'Take care of yourself. Happy New Year!',
    replyButtonLabel: 'Send a note back?',
    replySubject: 'My 2027 Note',
    replyPlaceholder: 'Write a quick reply…',
  },

  fullLetterText: 'Write your plain-text copy of the full letter here.\n\n— Hezekiah',
};
