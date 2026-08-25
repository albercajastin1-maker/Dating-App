export const PROFILES = [
  {
    id: '1',
    name: 'Maya',
    age: 26,
    job: 'Interior Designer',
    location: 'London, UK',
    bio: "Obsessed with mid-century modern furniture, finding the best flat white in the city, and impromptu weekend getaways. Looking for someone who can match my energy and appreciates a well-curated Spotify playlist. Let's debate whether deep dish is actually pizza.",
    vibes: ['Vintage Shopping', 'Architecture', 'Live Gigs', 'Negronis', 'Sunday Markets'],
    prompts: [
      {
        label: 'The way to my heart is…',
        answer: "Knowing the difference between your and you're, and making a killer carbonara.",
        color: 'pink',
      },
      {
        label: 'A random fact I love is…',
        answer: 'Wombats have cube-shaped poop. Do what you will with that information.',
        color: 'purple',
      },
    ],
  },
  {
    id: '2',
    name: 'Leo',
    age: 29,
    job: 'Photographer',
    location: 'Manchester, UK',
    bio: 'Always chasing golden hour and good coffee. Camera roll is 90% clouds.',
    vibes: ['Film Photography', 'Hiking', 'Jazz'],
    prompts: [],
  },
  {
    id: '3',
    name: 'Jules',
    age: 24,
    job: 'DJ',
    location: 'Berlin, DE',
    bio: 'Night owl, sound chaser, plant parent. Ask me about my vinyl collection.',
    vibes: ['Techno', 'Vinyl', 'Late Nights'],
    prompts: [],
  },
  {
    id: '4',
    name: 'Sofia',
    age: 27,
    job: 'Chef',
    location: 'Rome, IT',
    bio: 'Will feed you until you cry (happy tears). Pasta is non-negotiable.',
    vibes: ['Pasta', 'Wine', 'Markets'],
    prompts: [],
  },
];

export const CONVERSATIONS = [
  {
    id: 'c1',
    profileId: '1',
    online: true,
    messages: [
      {
        id: 'm1',
        from: 'them',
        text: 'Hey! Noticed you were at the Neon Garden event last weekend. How was it?',
        time: '8:42 PM',
      },
      {
        id: 'm2',
        from: 'me',
        text: 'It was incredible! The lighting installation near the main stage was wild. Did you end up going?',
        time: '8:45 PM',
        read: true,
      },
      {
        id: 'm3',
        from: 'them',
        type: 'image',
        caption: "Neon Dreams — Oct '23",
        text: 'No, I missed out! Had to work late. But my friend sent me this. Looks like a total vibe.',
        time: '8:48 PM',
      },
    ],
  },
];