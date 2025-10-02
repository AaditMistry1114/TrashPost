// Mock data for trashpost Pinterest clone
export interface Pin {
  id: string
  title: string
  description: string
  imageUrl: string
  imageWidth: number
  imageHeight: number
  likes: number
  tags: string[]
  userId: string
  username: string
  userAvatar: string
  createdAt: string
  category: string
}

export interface User {
  id: string
  username: string
  avatar: string
  email?: string
}

export const mockUsers: User[] = [
  { id: "user-1", username: "glitch_art_master", avatar: "/glitch-avatar.jpg" },
  { id: "user-2", username: "cyber_junkie", avatar: "/punk-avatar.jpg" },
  { id: "user-3", username: "street_phantom", avatar: "/industrial-avatar.jpg" },
  { id: "user-4", username: "neon_nomad", avatar: "/vaporwave-avatar.jpg" },
  { id: "user-5", username: "decay_dreamer", avatar: "/gothic-avatar.jpg" },
]

export const mockPins: Pin[] = [
  {
    id: "1",
    title: "Cyberpunk Street Art",
    description: "Neon-soaked alleyway with glitched reality vibes",
    imageUrl: "/cyberpunk-street-art-neon-graffiti.jpg",
    imageWidth: 300,
    imageHeight: 400,
    userId: "user-1",
    username: "glitch_art_master",
    userAvatar: "/glitch-avatar.jpg",
    createdAt: "2024-01-15",
    likes: 127,
    tags: ["cyberpunk", "street-art", "neon", "urban"],
    category: "art",
  },
  {
    id: "2",
    title: "Glitch Aesthetic Portrait",
    description: "Digital corruption meets human emotion",
    imageUrl: "/glitch-art-portrait-digital-corruption.jpg",
    imageWidth: 350,
    imageHeight: 500,
    userId: "user-2",
    username: "cyber_junkie",
    userAvatar: "/punk-avatar.jpg",
    createdAt: "2024-01-14",
    likes: 89,
    tags: ["glitch", "portrait", "digital-art", "corruption"],
    category: "art",
  },
  {
    id: "3",
    title: "Abandoned Factory Vibes",
    description: "Industrial decay with a touch of beauty",
    imageUrl: "/abandoned-factory-industrial-decay.jpg",
    imageWidth: 280,
    imageHeight: 350,
    userId: "user-3",
    username: "street_phantom",
    userAvatar: "/industrial-avatar.jpg",
    createdAt: "2024-01-13",
    likes: 203,
    tags: ["industrial", "abandoned", "decay", "urban-exploration"],
    category: "photography",
  },
  {
    id: "4",
    title: "Vaporwave Sunset",
    description: "Retro-futuristic dreams in pink and purple",
    imageUrl: "/vaporwave-sunset-retro-futuristic-pink-purple.jpg",
    imageWidth: 400,
    imageHeight: 300,
    userId: "user-4",
    username: "neon_nomad",
    userAvatar: "/vaporwave-avatar.jpg",
    createdAt: "2024-01-12",
    likes: 156,
    tags: ["vaporwave", "retro", "sunset", "aesthetic"],
    category: "art",
  },
  {
    id: "5",
    title: "Dark Academia Library",
    description: "Gothic knowledge sanctuary with mysterious vibes",
    imageUrl: "/dark-academia-gothic-library-books-candles.jpg",
    imageWidth: 320,
    imageHeight: 450,
    userId: "user-5",
    username: "decay_dreamer",
    userAvatar: "/gothic-avatar.jpg",
    createdAt: "2024-01-11",
    likes: 78,
    tags: ["dark-academia", "gothic", "library", "books"],
    category: "photography",
  },
  {
    id: "6",
    title: "Neon Tokyo Night",
    description: "Electric city that never sleeps",
    imageUrl: "/tokyo-neon-night-city-lights.jpg",
    imageWidth: 300,
    imageHeight: 380,
    userId: "user-1",
    username: "glitch_art_master",
    userAvatar: "/glitch-avatar.jpg",
    createdAt: "2024-01-10",
    likes: 245,
    tags: ["tokyo", "neon", "night", "cityscape"],
    category: "photography",
  },
]

export interface Board {
  id: string
  name: string
  description: string
  coverImageUrl: string
  userId: string
  username: string
  pinCount: number
  isPrivate: boolean
  createdAt: string
}

export const mockBoards: Board[] = [
  {
    id: "board1",
    name: "Urban Chaos",
    description: "Street art, neon lights, and city rebellion",
    coverImageUrl: "/urban-street-art-graffiti.jpg",
    userId: "user-1",
    username: "glitch_art_master",
    pinCount: 23,
    isPrivate: false,
    createdAt: "2024-01-01",
  },
  {
    id: "board2",
    name: "Digital Decay",
    description: "Glitch art and digital corruption aesthetics",
    coverImageUrl: "/glitch-art-digital-corruption.jpg",
    userId: "user-2",
    username: "cyber_junkie",
    pinCount: 15,
    isPrivate: false,
    createdAt: "2024-01-02",
  },
  {
    id: "board3",
    name: "Retro Future",
    description: "Vaporwave dreams and synthwave nights",
    coverImageUrl: "/vaporwave-synthwave-retro.jpg",
    userId: "user-4",
    username: "neon_nomad",
    pinCount: 31,
    isPrivate: false,
    createdAt: "2024-01-03",
  },
]
