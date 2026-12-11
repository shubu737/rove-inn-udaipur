
export const hotelName = 'HOTEL ROVE INN'

export const rooms = [
  {
    slug: 'twin-room',
    name: 'Twin Room',
    category: 'For unhurried mornings',
    description: 'A thoughtful, easy-going retreat with room to settle in and make the city your own.',
    longDescription: 'Designed for companions travelling together, the Twin Room offers a calm place to return to after a day among Udaipur’s lanes, lakes and palaces.',
    image: '/Images/twin-room.webp/Twin room 1.jpeg',
    gallery: [
      '/Images/twin-room.webp/twin room 2.jpeg',
      '/Images/twin-room.webp/twin room 3.jpeg',
    ],
    details: ['Twin beds', 'Comfort-led interiors'],
  },
  {
    slug: 'suite-room',
    name: 'Suite Room',
    category: 'A little more room to breathe',
    description: 'Generous proportions and a slower rhythm, made for longer stays and special occasions.',
    longDescription: 'A spacious setting for guests who like a little extra room to unwind.',
    image: '/Images/suite-room.webp/Suite room 1.jpeg',
    gallery: [
      '/Images/suite-room.webp/Suite room 2.jpeg',
      '/Images/suite-room.webp/Suite room 3.jpeg',
    ],
    details: ['Spacious layout', 'Relaxed lounge feel'],
  },
  
  {
    slug: 'comfort-room',
    name: 'Comfort Room',
    category: 'Your own soft landing',
    description: 'A welcoming hideaway with a simple promise: a comfortable place to pause and recharge.',
    longDescription: 'The Comfort Room is an inviting base for exploring the city at your own pace.',
    image: '/Images/comfort-room.webp/Suite room 3.jpeg',
    gallery: [
      '/Images/comfort-room.webp/Suite room 3.jpeg',
      '/Images/comfort-room.webp/Suite room 4.jpeg',
      '/Images/comfort-room.webp/Suite room 5.jpeg',
    ],
    details: ['Comfort-led interiors', 'A restful atmosphere'],
  },
]  // This closes the rooms array

// Gallery starts here
export const galleryImages = [
  {
    src: '/Images/twin-room.webp/Twin room 1.jpeg',
    alt: 'Twin Room at HOTEL ROVE INN',
  },
  {
    src: '/Images/twin-room.webp/twin room 2.jpeg',
    alt: 'Twin Room interior',
  },
  {
    src: '/Images/suite-room.webp/Suite room 1.jpeg',
    alt: 'Suite Room at HOTEL ROVE INN',
  },
  {
    src: '/Images/suite-room.webp/Suite room 2.jpeg',
    alt: 'Suite Room interior',
  },
  {
    src: '/Images/comfort-room.webp/Suite room 3.jpeg',
    alt: 'Comfort Room at HOTEL ROVE INN',
  },
]

export const amenities = [
  'Wi-Fi availability',
  'Air conditioning',
  'Parking',
  'Room service',
  'Reception hours',
  'Bedding details',
]