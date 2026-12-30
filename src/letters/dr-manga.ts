import { LetterData } from './types';

export const drMangaLetter: LetterData = {
  slug: 'dr-manga',
  recipientShort: 'M',
  recipientFull: 'Dr Manga',
  senderName: 'Hezekiah',
  replyEmail: 'hezekiahbanks@gmail.com',
  locationStamp: 'KEBBI → KADUNA',
  yearClosing: '2026',
  yearNext: '2027',
  /** Dec 31, 2026 at 11:45 PM WAT (UTC+1 / Africa/Lagos) */
  unlockAtIso: '2026-12-31T23:45:00+01:00',
  previewKey: 'for-manga',
  voiceNotePath: '',

  chapterLabels: ['Opening', 'The Truth', 'Thank Yous', 'Reminder', 'Time', '2027'],

  lockScreen: {
    teaser:
      'I put together something I probably wouldn’t have the boldness to say out loud. It’s sealed until the end of the year.',
    handNote: '“for your eyes only — no evidence kept”',
  },

  envelope: {
    subtitle: 'Dr Manga, good evening. I finally wrote down the things I keep to myself.',
    cardQuote: '“Omo, anyway I talk am, e go collect am like that.”',
    cardSubnote: 'my one honest confession for 2026',
  },

  opening: {
    eyebrow: 'Chapter I · Good Evening, Dr Manga',
    headingLead: 'I wish I had the boldness to say',
    headingAccent: 'half of this out loud.',
    paragraphs: [
      'Dr Manga, good evening. I wish I had the courage to tell you even half of the things I’m about to write here — but omo, anyway I talk am, e go collect am like that.',
      'So I’ll start with the simplest truth I know: I love you. I love you so, so much. I love you enough that I find myself wanting to do certain things simply because of you.',
      'Meeting you is one of the best things to ever happen to me. You came at a point when my life wasn’t necessarily at its best — and wasn’t at its worst — and I watched you stay, even while everything was going through its own motions.',
    ],
  },

  facade: {
    eyebrow: 'Chapter II · The Thing I Refuse to Gamble With',
    headingLead: 'I act like it doesn’t cross my mind —',
    headingAccent: 'and then you come right back.',
    paragraphs: [
      'I’ve asked myself so many times: “Should I just try this thing with Dr Manga?” You are more than enough. I love you so much. And I know you love me too.',
      'Call me a coward if you want, but you are the one aspect of my life I refuse to gamble with. I’d rather ache with the idea of what could be than break with the idea that it wasn’t meant to be.',
    ],
    frontEyebrow: 'What I pretend on most days',
    frontQuote: '“I’m fine. I can just tuck this feeling away.”',
    frontSubnote: '— acting like certain things don’t exist when you’re not right in front of me',
    backEyebrow: 'What actually happens',
    backQuote: 'Even when I manage it for a few days, you always find your way back into my mind.',
    backHandNote: 'honestly? I still don’t know what to do with you.',
  },

  keepsakes: {
    eyebrow: 'Chapter III · Things I’m Quietly Grateful For',
    headingLead: 'If I never say it enough, hear it',
    headingAccent: 'tonight.',
    intro: 'Tap each stamped note to unfold what meeting you has meant to me.',
    cards: [
      {
        id: 'believing',
        stamp: 'NO. 01',
        title: 'Believing in Me',
        excerpt: 'For seeing me clearly when I was still figuring things out.',
        detail:
          'Thank you for believing in me without hesitation. That quiet trust meant more than I ever let on.',
        marginNote: 'steadfast',
      },
      {
        id: 'loving',
        stamp: 'NO. 02',
        title: 'Loving Me',
        excerpt: 'Even through seasons that weren’t simple.',
        detail:
          'Thank you for loving me the way you do — honestly, deeply, and even when I wasn’t the easiest person to read.',
        marginNote: 'rare kind',
      },
      {
        id: 'sacrifices',
        stamp: 'NO. 03',
        title: 'Your Sacrifices',
        excerpt: 'The quiet things you gave up that I never took for granted.',
        detail:
          'Thank you for every single sacrifice you’ve made for me. I see it, I remember it, and I carry it with gratitude.',
        marginNote: 'never unseen',
      },
      {
        id: 'closeness',
        stamp: 'NO. 04',
        title: 'Holding Me Close',
        excerpt: 'Moments that stayed with me long after they passed.',
        detail:
          'Thank you for kissing me. Thank you for holding me. Thank you for letting me feel safe and wanted in your arms.',
        marginNote: 'soft landing',
      },
      {
        id: 'kebbi',
        stamp: 'NO. 05',
        title: 'Kebbi State',
        excerpt: 'You turned a whole chapter of my life into something warm.',
        detail:
          'Thank you for making Kebbi a wonderful experience. I genuinely don’t want to know what my life would have looked like if I hadn’t met you there — and I’m glad I never will.',
        marginNote: 'my favorite plot twist',
      },
      {
        id: 'important',
        stamp: 'NO. 06',
        title: 'Just Being You',
        excerpt: 'If anything ever happens to this world, remember one thing.',
        detail:
          'If anyone ever tells you anything — know that I love you, genuinely, from the very bottom of my heart. And I am endlessly thankful you exist in my life.',
        marginNote: 'always true',
      },
    ],
  },

  voucher: {
    eyebrow: 'Chapter IV · A Permanent Reminder',
    headingLead: 'Whenever you forget who you are,',
    headingAccent: 'open this.',
    paragraphs: [
      'Honestly, whenever you worry about your life, it looks a little funny to me — because in my head I’m just thinking: “No be Dr Manga? Abeg, she’ll figure things out. No be her?”',
      'I trust you that much. I believe in you that much. Still, in the rare event you need a reminder of who you are, keep this.',
    ],
    badge: 'Redeemable Anytime · No Expiration',
    forLabel: 'for Dr Manga',
    title: 'One Reminder From Your #1 Believer',
    items: [
      'Unfiltered reassurance that you are more than capable of everything ahead of you.',
      'Proof that someone out here is quietly rooting for your biggest 2027 wins.',
      'I’m here — whenever you need someone in your corner.',
    ],
    claimedLabel: 'Kept safe (evidence optional)',
    unclaimedLabel: 'Waiting whenever you need it',
    claimButton: 'Keep this reminder',
    claimedButton: 'Saved to your pocket',
  },

  forYou: {
    eyebrow: 'Chapter V · Between Me & Time',
    headingLead: 'I hope',
    headingAccent: '2027 makes more sense',
    headingTail: 'for both of us.',
    bodyParagraph:
      'You know me — I always say “time will tell” when it comes to us. Even when I act calm about it, it boggles me just as much as it boggles you. I just rarely show it.',
    highlightQuote:
      '“Even if we are not what time tells, just know this whole thing is something else entirely.”',
    closingParagraph:
      'Thank you for being such an important part of my life. I genuinely can’t wait to watch all the amazing things you accomplish in 2027.',
  },

  midnight: {
    headingLead: 'My one time a year saying it out loud,',
    headingAccent: 'Dr Manga.',
    intro: 'I love you, I trust you so much, and I believe in you more than you know.',
    handNote:
      '(This message is going to self-destruct so you have zero evidence that says I do. 😉)',
    lanternPrompt: 'Light a quiet wish for whatever 2027 holds for us.',
    lanternButton: 'Light a 2027 lantern',
    lanternLitMessage:
      'Here’s to clarity, softer days, and everything amazing waiting for you in 2027.',
    confessionLead: 'Before this message disappears into thin air:',
    confessionButton: 'Hear it one last time',
    revealLine: 'I love you, Dr Manga.',
    revealSubnote: 'Hopefully I see you quite early in 2027.',
    replyButtonLabel: 'Send a quiet note back?',
    replySubject: 'Before it self-destructs — from Dr Manga',
    replyPlaceholder: 'Say whatever’s on your mind…',
  },

  fullLetterText: [
    'Dr Manga, good evening.',
    '',
    "I wish I had the boldness to say half the things I'm about to tell you — but omo, anyway I talk am, e go collect am like that.",
    '',
    'I love you. I love you so, so much. I love you enough that I find myself wanting to do certain things simply because of you.',
    '',
    "Meeting you is one of the best things to ever happen to me. You came at a point when my life wasn't necessarily at its best and wasn't at its worst — and I watched you stay, even while my life was going through its own motions.",
    '',
    "You are the one aspect of my life I refuse to gamble with. I've asked myself multiple times if I should just try this thing with you — you're more than enough, I love you so much, and you love me too. But I don't want to be with you if it isn't a sure thing, because it would break me if it ended up not being one. Call me a coward, but that's just how I am.",
    '',
    "I'm very good at acting like certain things don't exist when they're not right in front of me — yet even when I manage it for a few days, you always come back into my mind. Honestly, I don't know what to do with you.",
    '',
    "If anyone ever tells you anything, know one thing: I love you, genuinely, from the bottom of my heart. Thank you for believing in me, for loving me, for the sacrifices you've made, for kissing me, for holding me, and for making Kebbi a wonderful experience. I genuinely don't want to know what my life would have been like if I hadn't met you there — and I'm happy I never will.",
    '',
    "I hope 2027 makes a lot more sense for both of us. It boggles me just as much as it boggles you, even if I never show it. When you worry about your life, it genuinely looks funny to me — no be Dr Manga? You'll figure things out. But if you ever need help remembering who you are, I'm here.",
    '',
    "This is the one time in the year I'm going to say it this plainly. This message is going to self-destruct so you have zero evidence — thank you for being an important part of my life. I love you, I trust you, and I believe in you.",
    '',
    'Hopefully I see you quite early in 2027.',
    '',
    '— Hezekiah',
  ].join('\n'),
};
