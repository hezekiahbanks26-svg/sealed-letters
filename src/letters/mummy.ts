import { LetterData } from './types';

export const mummyLetter: LetterData = {
  slug: 'mummy',
  recipientShort: 'M',
  recipientFull: 'Mummy',
  senderName: 'Hezekiah',
  replyEmail: 'hezekiahbanks@gmail.com',
  locationStamp: 'KADUNA',
  yearClosing: '2026',
  yearNext: '2027',
  /** Dec 31, 2026 at 11:45 PM WAT (UTC+1 / Africa/Lagos) */
  unlockAtIso: '2026-12-31T23:45:00+01:00',
  previewKey: 'for-mummy',
  voiceNotePath: '',

  chapterLabels: ['Opening', 'Listening', 'Thank Yous', 'Not Alone', '2027 Hopes', '2027'],

  lockScreen: {
    teaser:
      'Mummy, if you’re seeing this, it’s probably close to New Year or New Year itself. Sealed until the timer hits zero.',
    handNote: '“for my number one supporter”',
  },

  envelope: {
    subtitle: 'Mummy, good evening. Here’s a quiet note from your son before 2026 wraps up.',
    cardQuote: '“You believed in me when I couldn’t believe in myself.”',
    cardSubnote: 'with all my love & respect · 2026 → 2027',
  },

  opening: {
    eyebrow: 'Chapter I · Mummy, Good Evening',
    headingLead: 'Thank you for being my',
    headingAccent: '#1 supporter in 2026.',
    paragraphs: [
      'Thank you for your love, your care, and your support. Thank you for believing in me during times when I couldn’t even believe in myself.',
      'Thank you for every single time you somehow managed to push me just a little bit more forward — and make me believe in myself just a little bit more.',
      'The regard in which I hold you? You’ll never truly know until I’m finished showing you.',
    ],
  },

  facade: {
    eyebrow: 'Chapter II · You Actually Listened',
    headingLead: 'You never treated me like I was just a',
    headingAccent: 'small boy.',
    paragraphs: [
      'I still remember when we had to talk about who I was becoming — when I worried I was becoming hard or cruel, and had to explain I was becoming what I needed to become for our family to survive.',
      'Thank you for accepting that responsibility with me. Thank you for listening — and for taking what I say into consideration, even when I don’t always say it in the best way.',
    ],
    frontEyebrow: 'What you could have easily said',
    frontQuote: '“He’s just my son, just a small boy — I can’t learn from him.”',
    frontSubnote: '— how easy it would have been to brush me aside',
    backEyebrow: 'What you chose to do instead',
    backQuote:
      'You listened. You respected me. As far as I’m concerned, that is one of your greatest strengths.',
    backHandNote: 'I will never take that lightly, Mummy.',
  },

  keepsakes: {
    eyebrow: 'Chapter III · Things I Carry With Me',
    headingLead: 'This barely scratches the surface of what I',
    headingAccent: 'want to do for you.',
    intro: 'Tap each stamped note to unfold what your love meant to me this year.',
    cards: [
      {
        id: 'believing',
        stamp: 'NO. 01',
        title: 'Believing When I Couldn’t',
        excerpt: 'Pushing me just a little bit further forward.',
        detail:
          'In the moments I had zero faith in myself, you somehow found a way to pour enough belief into me to keep going.',
        marginNote: 'my anchor',
      },
      {
        id: 'shame',
        stamp: 'NO. 02',
        title: 'Covering My Shame',
        excerpt: 'Protecting me with grace when things were heavy.',
        detail:
          'Thank you for every single time you covered my shame, loved me quietly, and cared for me without making me feel small.',
        marginNote: 'pure grace',
      },
      {
        id: 'respect',
        stamp: 'NO. 03',
        title: 'Respecting My Voice',
        excerpt: 'Even when I didn’t phrase things the best way.',
        detail:
          'Thank you for listening, for taking the things I say seriously, and for giving your son genuine respect.',
        marginNote: 'rare mother',
      },
      {
        id: 'loneliness',
        stamp: 'NO. 04',
        title: 'There Through My Loneliness',
        excerpt: 'Even when I felt completely alone.',
        detail:
          'Honestly, I feel alone a lot of the time — and somehow, you have always been right there through my loneliness.',
        marginNote: 'always present',
      },
      {
        id: 'fighter',
        stamp: 'NO. 05',
        title: 'The Spirit of a Fighter',
        excerpt: 'Your strength, your grace, your resilience.',
        detail:
          'I value your strength. I value the grace upon your life. I admire the spirit of a fighter in you — and your resilience in your marriage.',
        marginNote: 'admirable strength',
      },
      {
        id: 'step-by-step',
        stamp: 'NO. 06',
        title: 'One Step at a Time',
        excerpt: 'Doing my best to make you proud.',
        detail:
          'In 2026 I realized that building everything I want to give you is a slow, step-by-step process. I’m still climbing it — just for you.',
        marginNote: 'still climbing',
      },
    ],
  },

  voucher: {
    eyebrow: 'Chapter IV · One Thing I Want for You in 2027',
    headingLead: 'Please realize that',
    headingAccent: 'you are not alone.',
    paragraphs: [
      'The exact same way you always try to make me realize I’m not alone — I want you to know that in 2027, you are not alone either.',
      'If 2026 taught us anything, it’s that we’re fighting this together.',
    ],
    badge: 'From Your Son · 2027 Promise',
    forLabel: 'for Mummy',
    title: 'Never Fighting Alone in 2027',
    items: [
      'I am right here to fight your battles with you — every step of the way.',
      'And Daddy is joining us in 2027 too, so don’t worry.',
      'Still working every day to make you genuinely proud of your son.',
    ],
    claimedLabel: 'Held close by your son',
    unclaimedLabel: 'Promise waiting for 2027',
    claimButton: 'Keep this promise',
    claimedButton: 'Always with you, Mum',
  },

  forYou: {
    eyebrow: 'Chapter V · A Quiet Honest Moment',
    headingLead: 'I get so tired sometimes —',
    headingAccent: 'and I still have high hopes',
    headingTail: 'for us.',
    bodyParagraph:
      'Spiritually, emotionally, physically, mentally — I’m tired in a lot of areas right now. My love life? In shambles (definitely a conversation we need to have another time because I genuinely need help there!).',
    highlightQuote:
      '“As long as we are all diligent and focused in 2027, I don’t think there is anything we can’t accomplish.”',
    closingParagraph:
      'Thank you for never letting me forget who I am. I’m honestly just doing my best to make you proud, Mummy.',
  },

  midnight: {
    headingLead: 'Here’s to 2027 and the',
    headingAccent: 'wonderful things ahead.',
    intro: 'With diligence, focus, and God’s grace — there is nothing we can’t accomplish.',
    handNote: '(and yes, we’ll definitely talk about my love life later 😅)',
    lanternPrompt: 'Light a lantern for rest, strength, and victory for our whole family in 2027.',
    lanternButton: 'Light our 2027 lantern',
    lanternLitMessage:
      'You are never alone, Mummy. Here’s to joy, peace, and every dream coming alive in 2027.',
    confessionLead: 'Before 2026 closes out, from the very bottom of my heart:',
    confessionButton: 'Read it one more time',
    revealLine: 'I love you so, so much.',
    revealSubnote: 'Happy New Year, Mummy. Thank you for everything.',
    replyButtonLabel: 'Send a note back?',
    replySubject: '2027 Together — from Mummy',
    replyPlaceholder: 'Write a quick word or prayer for 2027…',
  },

  fullLetterText: [
    'Mummy, good evening.',
    '',
    "If you're reading this, it's probably close to New Year or New Year itself. Thank you for being my number one supporter in 2026. Thank you for your love, your care, and for believing in me in times when I couldn't even believe in myself.",
    '',
    "Thank you for every single time you somehow pushed me just a little bit forward, and for all the times you covered my shame. Thank you for accepting the responsibility I had to take on — when I worried about becoming too hard and had to explain I was becoming what our family needed to survive. Thank you for listening, for respecting me, and for never saying 'he's just a small boy, I can't learn from him.' That is one of your greatest strengths.",
    '',
    "This letter doesn't even scratch the surface of the wonderful things I want to do for you. I learned in 2026 that it's a slow, step-by-step process — and I'm doing my best to climb it, even though I get so tired sometimes. Spiritually, emotionally, physically, mentally, I'm tired right now — and my love life is in shambles (a conversation for another time, because I genuinely need your help there!).",
    '',
    "I feel alone a lot of the time, and somehow you have always been right there through my loneliness. I value your strength, the grace on your life, the spirit of a fighter in you, and your resilience in your marriage.",
    '',
    "If there is one thing I want you to do in 2027, it's to realize that you are not alone either — the exact same way you try to make me realize it. I am here to fight your battles with you, and Daddy is joining us in 2027, so don't worry.",
    '',
    "I have high hopes for all of us in 2027. As long as we are diligent and focused, I don't think there's anything we can't accomplish. I love you so, so much, Mummy. I'm honestly just doing my best to make you proud.",
    '',
    '— Hezekiah',
  ].join('\n'),
};
