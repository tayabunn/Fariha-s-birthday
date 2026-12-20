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
  backNote: string;
  badge: string;
  accent: 'amber' | 'coral' | 'mint';
}

export interface OpenWhenNote {
  id: string;
  prompt: string;
  title: string;
  message: string;
  tag: string;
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
    teaser: 'Hey bro — I built a birthday keepsake for you.',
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
      backNote:
        'Whenever things feel heavy, talking to you feels like exhaling. You genuinely care about people’s feelings—and that’s rare.',
      badge: '24/7 Real Listener',
      accent: 'coral',
    },
    {
      index: '02',
      title: 'Unmatched Kindness',
      tagline: 'Warmth with real backbone.',
      description:
        'Kindness these days is rare when it’s genuine. Yours isn’t loud or fake; it’s steady, gentle, and leaves everyone better off.',
      backNote:
        'You have this quiet way of making people feel safe and valued without ever expecting anything back. Never change that, bro.',
      badge: 'Pure Gold Heart',
      accent: 'amber',
    },
    {
      index: '03',
      title: 'Top-Tier Buddy',
      tagline: 'Certified "Bro" Energy.',
      description:
        'Funny when life’s messy, grounded when things get heavy. You’re the kind of friend people hope they stumble across once in a lifetime.',
      backNote:
        'No pretending, no awkward silence, just real friendship. Out of everyone I could have met, glad it was you.',
      badge: 'Lifetime Bro Status',
      accent: 'mint',
    },
  ] satisfies QualityCard[],
  openWhen: [
    {
      id: 'ow-tired',
      prompt: 'Open when you’re exhausted',
      title: 'Take a breath, bro.',
      message:
        'You carry so much for the people around you. Today—and every hard week—you are allowed to rest, turn your brain off, and let your friends show up for you instead.',
      tag: 'Rest Mode',
    },
    {
      id: 'ow-doubt',
      prompt: 'Open when you doubt yourself',
      title: 'You’re way stronger than you think.',
      message:
        'On days you feel small or behind, remember how effortlessly kind, sharp, and resilient you are. I’m always rooting for you from the front row.',
      tag: 'Reminder',
    },
    {
      id: 'ow-bored',
      prompt: 'Open on a random boring day',
      title: 'Plot twist: send a meme.',
      message:
        'Friendly reminder that our unexpected group-chat friendship has zero expiry date. Text me anytime—even if it’s just nonsense at 2 AM.',
      tag: 'Anytime Pass',
    },
    {
      id: 'ow-next',
      prompt: 'Open on your next birthday',
      title: 'Still here, still your buddy.',
      message:
        'No matter what changes over the next 365 days, I hope we’re still laughing, checking in, and celebrating December 23rd together.',
      tag: 'Forever Pact',
    },
  ] satisfies OpenWhenNote[],
  giftBox: {
    voucherTitle: 'Official Forever Buddy Voucher',
    voucherSubtitle: 'Valid for Fariha · Dec 23 & Every Day After',
    perks: [
      '1 Unlimited Coffee / Treat on Me',
      '24/7 Rant & Overthinking Support Line',
      'Lifetime Friendship — Zero Expiry Date',
    ],
    serial: 'BRO-1223-FOREVER',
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
    salutation: 'Brooooo, Happy Birthdayyyyyyyyy! ❤️',
    paragraphs: [
      {
        text: "First of all, I want you to know that I haven't forgotten you. Even though I have been offline and a little unavailable lately, it doesn't mean I have become disconnected or detached from you. I have just been trying to figure out my life, deal with things, and find my way through everything. But trust me, you cross my mind more often than you probably know. I may not always be present, but that doesn't mean you are any less important to me.",
      },
      {
        text: "And of course, I haven't forgotten your birthday either. How could I?",
      },
      {
        text: "I am genuinely glad that we met. Sometimes I still smile when I think about how randomly we met in that group. It's funny how some people enter our lives without any special plan, yet somehow become such a beautiful part of our journey. I feel lucky to have met you, and even luckier to have you in my life.",
      },
      {
        text: "I don't know what the future holds or where life will take us, but I sincerely hope that as long as I am alive, I get to wish you on your birthday every year. I want to keep you in my life for a long, long time. I want to be there to celebrate your little victories, listen to your stories, share random conversations, laugh at stupid things, and remind you how special you are.",
      },
      {
        text: 'Some people are not part of our everyday routine, but they still hold a special place in our hearts. And I hope you know that you are one of those people to me.',
      },
      {
        text: "I am sorry for being unavailable and not being as present as I should have been. I know I cannot always explain my absence, but please don't mistake it for a lack of care. I am still here, cheering for you, wishing good things for you, and hoping life treats you kindly.",
      },
      {
        text: "You deserve all the happiness, love, peace, success, and beautiful little moments this world has to offer. I hope this new chapter of your life brings you closer to everything your heart quietly wishes for. May you never have to shrink yourself to fit into places where you don't belong. May you always find reasons to smile, people who understand you, and a life that feels like your own.",
      },
      {
        text: 'And I hope I can become a better friend, a more present person, and someone you can always count on. I will try my best to become your best buddy, because honestly, I want to keep this friendship for as long as life allows.',
      },
      {
        text: 'If life is a collection of random encounters, meeting you is definitely one of my favourite coincidences.',
        highlight: true,
      },
      {
        text: 'Thank you for being you, bro. I am really glad our paths crossed.',
      },
      {
        text: 'Happy Birthday once again! Keep smiling, keep growing, keep being your wonderful self. And please remember, no matter how busy or complicated life gets, I will always be happy that I met you.',
      },
      {
        text: "Here's to many more birthdays, countless conversations, endless laughter, and a friendship that hopefully lasts a lifetime.",
      },
    ],
    closing: 'Love you, brooooo! ❤️',
    signOff: 'Always in your corner,',
    senderName: 'Your Buddy',
    ps: 'P.S. Zero refunds on being my bro forever.',
  },
};
