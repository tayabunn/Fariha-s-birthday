export interface StoryBeat {
  id: string;
  chapter: string;
  timestamp: string;
  tag: string;
  title: string;
  body: string;
  chatPreview: {
    sender: string;
    message: string;
    reply: string;
  };
}

export interface QualityCard {
  index: string;
  title: string;
  tagline: string;
  description: string;
  accent: 'amber' | 'coral' | 'mint';
  metric: string;
}

export interface CandleItem {
  id: string;
  label: string;
  wish: string;
}

export const BIRTHDAY_CONFIG = {
  recipientName: 'Fariha',
  nickname: 'Bro',
  buddyTitle: 'My Ride-or-Die Buddy',
  birthdayMonth: 12, // December
  birthdayDay: 23, // 23rd
  birthdayLabel: 'December 23',
  prologue: {
    groupName: '#that-random-chat',
    pingTime: 'DEC 23 · BIRTHDAY EDITION',
    teaser: 'Hey bro — I built a birthday keepsake for you instead of sending a plain text.',
    cta: 'Unwrap your wish',
  },
  hero: {
    eyebrow: 'DEC 23 // THE BRO EDITION',
    headlineTop: 'Happy Birthday,',
    headlineName: 'Fariha.',
  },
  originStory: [
    {
      id: 'beat-01',
      chapter: '01 / THE ACCIDENT',
      timestamp: 'DAY 01 · RANDOM GROUP CHAT',
      tag: 'Unexpected Spawn',
      title: 'Nobody joins a group chat expecting to find a real friend.',
      body: 'Most group chats are just noise, half-finished memes, and people talking past each other. Meeting you there wasn’t on my bingo card—it was completely out of nowhere, and honestly the best plot twist.',
      chatPreview: {
        sender: 'Group Chat',
        message: 'wait why is everyone awake rn',
        reply: 'bro idk anymore lol',
      },
    },
    {
      id: 'beat-02',
      chapter: '02 / THE CLICK',
      timestamp: 'LATE NIGHTS · NO FILTER',
      tag: 'Real Ones Know',
      title: 'Zero awkwardness. Just instant buddy energy.',
      body: 'Conversations stopped needing effort. Whether it was random chaos, serious talk, or just checking in, you never felt distant or performative—just genuinely present.',
      chatPreview: {
        sender: 'Fariha',
        message: 'you good today though? for real.',
        reply: 'actually needed someone to ask that, bro',
      },
    },
    {
      id: 'beat-03',
      chapter: '03 / UPGRADED TO BRO',
      timestamp: 'DEC 23 · FOREVER PACT',
      tag: 'Permanent Status',
      title: 'From "someone from the group chat" to my actual bro.',
      body: 'You’re the friend I don’t have to pretend around. Calling you "bro" isn’t just a nickname—it means you’re family-tier loyal in my book.',
      chatPreview: {
        sender: 'Buddy Status',
        message: 'friendship_contract.lock()',
        reply: 'locked in forever. no refunds.',
      },
    },
  ] satisfies StoryBeat[],
  qualities: [
    {
      index: '01',
      title: 'Empathetic',
      tagline: 'You notice what others miss.',
      description:
        'You don’t just hear words—you catch the mood behind them. You make people feel understood without making them explain twice.',
      accent: 'coral',
      metric: 'SIGNAL: 100% PRESENT',
    },
    {
      index: '02',
      title: 'Unmatched Kindness',
      tagline: 'Warmth with real backbone.',
      description:
        'Kindness these days is rare when it’s genuine. Yours isn’t loud or fake; it’s steady, gentle, and leaves everyone better off.',
      accent: 'amber',
      metric: 'CORE: PURE GOLD',
    },
    {
      index: '03',
      title: 'Top-Tier Buddy',
      tagline: 'Certified "Bro" Energy.',
      description:
        'Funny when life’s messy, grounded when things get heavy. You’re the kind of friend people hope they stumble across once in a lifetime.',
      accent: 'mint',
      metric: 'UPTIME: FOREVER',
    },
  ] satisfies QualityCard[],
  codeCard: {
    filename: 'fariha.birthday.ts',
    lines: [
      'const bro = {',
      '  name: "Fariha",',
      '  alias: ["Bro", "Buddy"],',
      '  metIn: "an unexpected group chat",',
      '  traits: ["empathetic", "kind", "irreplaceable"],',
      '  birthday: "December 23",',
      '  friendshipExpiry: null // forever',
      '};',
    ],
    checks: [
      'Checking empathy levels... overflow (∞)',
      'Verifying kindness integrity... 100% genuine',
      'Testing "bro" bond durability... unbreakable',
      'Deploying birthday wish for Dec 23... READY!',
    ],
  },
  candles: [
    {
      id: 'candle-empathy',
      label: 'Empathy',
      wish: 'May the world give back the same deep care you give everyone else.',
    },
    {
      id: 'candle-kindness',
      label: 'Kindness',
      wish: 'May your gentle heart stay protected, light, and endlessly happy.',
    },
    {
      id: 'candle-forever',
      label: 'Forever',
      wish: 'May this unexpected friendship never, ever fade out.',
    },
  ] satisfies CandleItem[],
  letter: {
    salutation: 'Dear Fariha (Bro),',
    paragraphs: [
      'Happy Birthday, buddy. December 23rd deserves more than a rushed message buried in a chat thread, so I wanted to build you a little corner of the internet that belongs only to you.',
      'It still makes me smile how randomly we met in that group chat—two people who had no idea they were about to gain one of their favorite humans. Out of all the chaotic messages that could’ve scrolled past, finding a friend like you was pure luck.',
      'Thank you for being so effortlessly empathetic and genuinely kind. You’re the kind of person who makes heavy days lighter just by showing up and being yourself. Never lose that softness or that humor.',
      'Whatever comes next in life—new chapters, busy weeks, quiet days—I genuinely hope our friendship lasts forever. Happy 23rd of December, bro. Have the happiest year ahead.',
    ],
    signOff: 'Always in your corner,',
    senderName: 'Your Buddy',
    ps: 'P.S. Zero refunds on being my bro forever.',
  },
};
