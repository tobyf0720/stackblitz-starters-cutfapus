'use client'

import { useState, useEffect } from 'react'

const firebaseConfig = {
  apiKey: "AIzaSyBCZNZS7q1FEHEeNo2TwcfZLXKHARHFr7Y",
  authDomain: "spectrum-2f186.firebaseapp.com",
  projectId: "spectrum-2f186",
  storageBucket: "spectrum-2f186.firebasestorage.app",
  messagingSenderId: "629849057288",
  appId: "1:629849057288:web:09055963649641af7809bd",
  measurementId: "G-2R85ZG8C3J"
}



type Screen = 'landing' | 'signup' | 'login' | 'quiz' | 'feed' | 'profile' | 'creatorProfile' | 'createPost' | 'explore' | 'myClusters' | 'clusterProfile' | 'messages' | 'trending' | 'saved' | 'activity' | 'postDetail'


const signUp = async (email: string, password: string, username: string) => {
  return { success: true, user: { id: Math.random().toString(), email, username } }
}

const logIn = async (email: string, password: string) => {
  return { success: true, user: { id: Math.random().toString(), email } }
}

const logOut = async () => { return { success: true } }

const logIn = async (email: string, password: string) => {
  try {
    const result = await signInWithEmailAndPassword(auth, email, password)
    return { success: true, user: { id: result.user.uid, email } }
  } catch (error) {
    return { success: false, error: (error as any).message }
  }
}

const logOut = async () => {
  try {
    await firebaseSignOut(auth)
    return { success: true }
  } catch (error) {
    return { success: false, error: (error as any).message }
  }
}

const ALL_CLUSTERS = [
  // Sports
  { id: 'nfl', name: 'NFL Fans', category: 'Sports', color: 'bg-orange-100', vibe: 'football obsessed', keywords: ['sports', 'football', 'nfl', 'competitive'] },
  { id: 'nba', name: 'NBA Central', category: 'Sports', color: 'bg-red-100', vibe: 'basketball culture', keywords: ['sports', 'basketball', 'nba', 'athletic'] },
  { id: 'soccer', name: 'Football Culture', category: 'Sports', color: 'bg-emerald-100', vibe: 'beautiful game', keywords: ['sports', 'soccer', 'football', 'international'] },
  { id: 'hockey', name: 'Hockey Talk', category: 'Sports', color: 'bg-blue-100', vibe: 'ice sport fanatics', keywords: ['sports', 'hockey', 'ice', 'competitive'] },
  { id: 'fitness', name: 'Gym & Fitness', category: 'Sports', color: 'bg-rose-100', vibe: 'gains focused', keywords: ['fitness', 'health', 'gym', 'wellness', 'athletic'] },
  { id: 'cycling', name: 'Cycling Community', category: 'Sports', color: 'bg-teal-100', vibe: 'pedal power', keywords: ['sports', 'cycling', 'outdoor', 'adventure'] },

  // Fashion
  { id: 'streetwear', name: 'Streetwear Heads', category: 'Fashion', color: 'bg-slate-100', vibe: 'drip culture', keywords: ['fashion', 'style', 'streetwear', 'trendy', 'casual'] },
  { id: 'luxury', name: 'Luxury Fashion', category: 'Fashion', color: 'bg-amber-100', vibe: 'high fashion', keywords: ['fashion', 'luxury', 'designer', 'high-end', 'elegant'] },
  { id: 'thrift', name: 'Thrift & Vintage', category: 'Fashion', color: 'bg-yellow-100', vibe: 'treasure hunting', keywords: ['fashion', 'vintage', 'thrift', 'vintage', 'retro', 'quirky'] },
  { id: 'sneakers', name: 'Sneaker Heads', category: 'Fashion', color: 'bg-pink-100', vibe: 'kicks obsessed', keywords: ['fashion', 'sneakers', 'style', 'casual', 'trendy'] },
  { id: 'makeup', name: 'Makeup & Beauty', category: 'Fashion', color: 'bg-fuchsia-100', vibe: 'beauty experts', keywords: ['beauty', 'makeup', 'fashion', 'aesthetic', 'creative'] },
  { id: 'skincare', name: 'Skincare Routine', category: 'Fashion', color: 'bg-cyan-100', vibe: 'glowing skin', keywords: ['beauty', 'wellness', 'health', 'skincare', 'self-care'] },

  // Tech
  { id: 'gaming', name: 'Gaming Central', category: 'Tech', color: 'bg-indigo-100', vibe: 'gamer nation', keywords: ['gaming', 'tech', 'entertainment', 'competitive', 'casual'] },
  { id: 'crypto', name: 'Crypto Traders', category: 'Tech', color: 'bg-amber-100', vibe: 'blockchain life', keywords: ['tech', 'crypto', 'finance', 'investing', 'niche'] },
  { id: 'ai', name: 'AI Enthusiasts', category: 'Tech', color: 'bg-sky-100', vibe: 'future tech', keywords: ['tech', 'ai', 'innovation', 'intellectual', 'futuristic'] },
  { id: 'coding', name: 'Dev Community', category: 'Tech', color: 'bg-lime-100', vibe: 'code first', keywords: ['tech', 'coding', 'development', 'intellectual', 'innovation'] },
  { id: 'startups', name: 'Startup Life', category: 'Tech', color: 'bg-purple-100', vibe: 'building something', keywords: ['tech', 'entrepreneurship', 'innovation', 'business', 'ambitious'] },
  { id: 'phones', name: 'Tech Gadgets', category: 'Tech', color: 'bg-stone-100', vibe: 'latest tech', keywords: ['tech', 'gadgets', 'innovation', 'futuristic', 'casual'] },

  // Lifestyle
  { id: 'cars', name: 'Car Enthusiasts', category: 'Lifestyle', color: 'bg-red-100', vibe: 'car culture', keywords: ['lifestyle', 'cars', 'automotive', 'passion', 'competitive'] },
  { id: 'travel', name: 'Travel & Adventure', category: 'Lifestyle', color: 'bg-sky-100', vibe: 'wanderlust', keywords: ['lifestyle', 'travel', 'adventure', 'exploration', 'wanderlust'] },
  { id: 'coffee', name: 'Coffee Culture', category: 'Lifestyle', color: 'bg-yellow-100', vibe: 'coffee snobs', keywords: ['lifestyle', 'wellness', 'aesthetic', 'casual', 'cozy'] },
  { id: 'plants', name: 'Plant Parents', category: 'Lifestyle', color: 'bg-emerald-100', vibe: 'green thumb', keywords: ['lifestyle', 'nature', 'wellness', 'wholesome', 'calm'] },
  { id: 'pets', name: 'Pet Lovers', category: 'Lifestyle', color: 'bg-pink-100', vibe: 'furry friends', keywords: ['lifestyle', 'pets', 'wholesome', 'casual', 'community'] },
  { id: 'cooking', name: 'Foodie Paradise', category: 'Lifestyle', color: 'bg-orange-100', vibe: 'culinary arts', keywords: ['lifestyle', 'food', 'cooking', 'wellness', 'creative'] },

  // Entertainment
  { id: 'movies', name: 'Film Buffs', category: 'Entertainment', color: 'bg-rose-100', vibe: 'cinema lovers', keywords: ['entertainment', 'movies', 'film', 'intellectual', 'aesthetic'] },
  { id: 'anime', name: 'Anime Community', category: 'Entertainment', color: 'bg-purple-100', vibe: 'weeb culture', keywords: ['entertainment', 'anime', 'niche', 'casual', 'community'] },
  { id: 'tv', name: 'TV Series Fans', category: 'Entertainment', color: 'bg-violet-100', vibe: 'binge watchers', keywords: ['entertainment', 'tv', 'streaming', 'casual', 'social'] },
  { id: 'books', name: 'Book Club', category: 'Entertainment', color: 'bg-amber-100', vibe: 'literary lovers', keywords: ['entertainment', 'books', 'intellectual', 'aesthetic', 'thoughtful'] },
  { id: 'podcast', name: 'Podcast Junkies', category: 'Entertainment', color: 'bg-purple-100', vibe: 'audio obsessed', keywords: ['entertainment', 'podcast', 'audio', 'intellectual', 'community'] },
  { id: 'standup', name: 'Comedy Central', category: 'Entertainment', color: 'bg-yellow-100', vibe: 'laugh hard', keywords: ['entertainment', 'comedy', 'humor', 'casual', 'social'] },

  // Creative
  { id: 'photography', name: 'Photography', category: 'Creative', color: 'bg-slate-100', vibe: 'visual storytelling', keywords: ['creative', 'photography', 'art', 'aesthetic', 'intellectual'] },
  { id: 'art', name: 'Art & Design', category: 'Creative', color: 'bg-pink-100', vibe: 'creative minds', keywords: ['creative', 'art', 'design', 'aesthetic', 'intellectual'] },
  { id: 'music', name: 'Music Producers', category: 'Creative', color: 'bg-indigo-100', vibe: 'beat makers', keywords: ['creative', 'music', 'production', 'artistic', 'intellectual'] },
  { id: 'writing', name: 'Writers Hub', category: 'Creative', color: 'bg-blue-100', vibe: 'word smiths', keywords: ['creative', 'writing', 'storytelling', 'intellectual', 'artistic'] },
  { id: 'diy', name: 'DIY & Crafts', category: 'Creative', color: 'bg-orange-100', vibe: 'hands on creators', keywords: ['creative', 'diy', 'crafts', 'hands-on', 'community'] },
  { id: 'design', name: 'Graphic Design', category: 'Creative', color: 'bg-cyan-100', vibe: 'design nerds', keywords: ['creative', 'design', 'art', 'intellectual', 'aesthetic'] },

  // Music
  { id: 'hiphop', name: 'Hip-Hop Culture', category: 'Music', color: 'bg-stone-100', vibe: 'rap heads', keywords: ['music', 'hiphop', 'rap', 'culture', 'trendy'] },
  { id: 'indie', name: 'Indie Music', category: 'Music', color: 'bg-teal-100', vibe: 'underground sounds', keywords: ['music', 'indie', 'underground', 'artistic', 'niche'] },
  { id: 'pop', name: 'Pop Music', category: 'Music', color: 'bg-pink-100', vibe: 'pop charts', keywords: ['music', 'pop', 'trendy', 'casual', 'social'] },
  { id: 'metal', name: 'Metal & Rock', category: 'Music', color: 'bg-red-100', vibe: 'heavy hitters', keywords: ['music', 'rock', 'metal', 'intense', 'passionate'] },
  { id: 'edm', name: 'EDM & Rave', category: 'Music', color: 'bg-fuchsia-100', vibe: 'dance vibes', keywords: ['music', 'edm', 'dance', 'energy', 'party'] },
  { id: 'country', name: 'Country Life', category: 'Music', color: 'bg-yellow-100', vibe: 'country roads', keywords: ['music', 'country', 'wholesome', 'casual', 'nostalgic'] },

  // Wellness
  { id: 'yoga', name: 'Yoga & Meditation', category: 'Wellness', color: 'bg-emerald-100', vibe: 'mindful living', keywords: ['wellness', 'yoga', 'meditation', 'calm', 'healthy'] },
  { id: 'mental', name: 'Mental Health', category: 'Wellness', color: 'bg-rose-100', vibe: 'mental wellness', keywords: ['wellness', 'mental-health', 'self-care', 'community', 'thoughtful'] },
  { id: 'nutrition', name: 'Nutrition & Health', category: 'Wellness', color: 'bg-lime-100', vibe: 'healthy choices', keywords: ['wellness', 'health', 'nutrition', 'fitness', 'healthy'] },
  { id: 'sleep', name: 'Sleep & Recovery', category: 'Wellness', color: 'bg-violet-100', vibe: 'rest matters', keywords: ['wellness', 'sleep', 'recovery', 'health', 'calm'] },
  
]

const generateSampleCreators = () => {

  const names = ['nova', 'zephyr', 'eden', 'atlas', 'sage', 'raven', 'lunar', 'iris', 'echo', 'pixel', 'storm', 'grace', 'finn', 'onyx']
  
  const handles = names.map(n => `@${n}.${['void', 'grows', 'dreams', 'vibes', 'soul', 'mind', 'heart', 'space', 'core', 'wave', 'flow', 'glow'][Math.floor(Math.random() * 12)]}`)
  
  const avatars = ['✨', '🌪️', '🌿', '🎨', '🔮', '🖤', '🌙', '👁️', '🎭', '💫', '⚡', '🌸']
  
  const postsByCluster: Record<string, string[]> = {
  
  nfl: ['just watched the best touchdown play', 'my team won tonight!', 'cannot wait for draft season', 'sports bar watching the game', 'this season is insane'],
  
  nba: ['lebron is goated', 'best defense ive seen all year', 'playoff basketball hits different', 'crossover was nasty', 'this dunk will be highlight reel'],
  
  soccer: ['beautiful football moment', 'that goal was perfect', 'football is life', 'best match of the season', 'what a play'],
  
  hockey: ['hockey is the fastest sport', 'that check was incredible', 'new stick day', 'playoff intensity', 'ice cold performance'],
  
  fitness: ['hit a new PR today', 'gym sesh complete', 'gains are real', 'feeling strong', 'morning workout vibes'],
  
  cycling: ['300 miles this month', 'bike trails are scenic', 'new bike day', 'cycling community is great', 'best ride ever'],
  
  streetwear: ['new fit dropped', 'drip check', 'vintage piece haul', 'sneaker collection growing', 'outfit of the day'],
  
  luxury: ['designer haul', 'luxury pieces only', 'investment fashion', 'high end vibes', 'closet goals'],
  
  makeup: ['new makeup look', 'makeup tutorial time', 'collection update', 'eye makeup on point', 'glow up complete'],
  
  gaming: ['just beat the game', 'gaming session was insane', 'new game release', 'multiplayer grind', 'speedrun pb'],
  
  crypto: ['portfolio looking good', 'crypto news update', 'hodling strong', 'blockchain innovation', 'nft drop today'],
  
  ai: ['new ai model released', 'machine learning breakthrough', 'ai is the future', 'tech innovation', 'ai research findings'],
  
  cars: ['new car day', 'engine sounds perfect', 'car show this weekend', 'restoration project', 'dream car spotted'],
  
  coffee: ['new roast arrived', 'coffee art practice', 'cafe vibes', 'espresso machine day', 'pour over perfection'],
  
  pets: ['puppy cuddles', 'cat content', 'pet photoshoot', 'new pet parent', 'fluffy friends'],
  
  movies: ['just watched a masterpiece', 'new film release', 'cinema experience', 'movie night', 'best film of the year'],
  
  anime: ['new anime episode', 'anime marathon', 'manga chapter dropped', 'cosplay time', 'anime con highlights'],
  
  books: ['just finished this book', 'new book haul', 'reading goals', 'book recommendations', 'literary analysis'],
  
  photography: ['photo shoot today', 'new camera settings', 'landscape photography', 'portrait session', 'editing complete'],
  
  art: ['new artwork created', 'art exhibition', 'sketch practice', 'digital art process', 'creative expression'],
  
  music: ['new track produced', 'studio session', 'music production tips', 'beat making', 'mixing and mastering'],
  
  writing: ['published new story', 'writing prompt response', 'poetry slam', 'short story', 'creative writing'],
  
  hiphop: ['new hip hop album', 'rap battle', 'hip hop culture', 'freestyle session', 'beat drops'],
  
  yoga: ['yoga flow complete', 'meditation practice', 'morning stretches', 'mindfulness session', 'zen vibes'],
  
  nutrition: ['meal prep sunday', 'healthy recipe', 'nutrition tips', 'smoothie bowl', 'clean eating'],
  
  }
  
  
  const creators = []
  
  let id = 0
  
  
  for (const cluster of ALL_CLUSTERS) {
  
  const clusterPosts = postsByCluster[cluster.id] || ['post about ' + cluster.name]
  
  for (let i = 0; i < 15; i++) {
  
  creators.push({
  
  id: `${id++}`,
  
  name: names[Math.floor(Math.random() * names.length)],
  
  handle: handles[Math.floor(Math.random() * handles.length)],
  
  avatar: avatars[Math.floor(Math.random() * avatars.length)],
  
  cluster: cluster.name,
  
  clusterId: cluster.id,
  
  post: clusterPosts[i % clusterPosts.length],
  
  timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleString(),

  engagement: {
  
  likes: Math.floor(Math.random() * 10000) + 500,
  
  comments: Math.floor(Math.random() * 2000) + 50,
  
  saves: Math.floor(Math.random() * 1500) + 20
  
  },
  
  badges: ['Community Member']
  
  })
  
  }
  
  }
  
  return creators
  
  }
  
  

const sampleCreators = generateSampleCreators()

const animationStyles = `
  :root {
    --bg-primary: #f8fafc;
    --bg-secondary: #f1f5f9;
    --bg-tertiary: #e2e8f0;
    --text-primary: #0f172a;
    --text-secondary: #64748b;
    --border-color: #e2e8f0;
    --card-bg: #ffffff;
  }
  body.dark-mode {
    --bg-primary: #0f172a;
    --bg-secondary: #1e293b;
    --bg-tertiary: #334155;
    --text-primary: #f1f5f9;
    --text-secondary: #cbd5e1;
    --border-color: #475569;
    --card-bg: #1e293b;
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes slideIn {
    from { transform: translateX(20px); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }
  * {
    transition: all 0.2s ease;
  }
`
export default function Home() {
  const [screen, setScreen] = useState<Screen>('landing')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [username, setUsername] = useState('')
  const [userBio, setUserBio] = useState('')
  const [userTaste, setUserTaste] = useState<Record<string, string>>({})
  const [quizProgress, setQuizProgress] = useState(0)
  const [userCluster, setUserCluster] = useState<any>(null)
  const [userBadges, setUserBadges] = useState(['Taste Pioneer', 'Community Member'])
  const [savedPosts, setSavedPosts] = useState(new Set<string>())
  const [selectedCreator, setSelectedCreator] = useState<any>(null)
  const [viewingUserProfile, setViewingUserProfile] = useState<any>(null)
  const [likedPosts, setLikedPosts] = useState(new Set<string>())
  const [newPostCaption, setNewPostCaption] = useState('')
  const [userPosts, setUserPosts] = useState<any[]>([])
  const [postComments, setPostComments] = useState<Record<string, any[]>>({})
  const [newComment, setNewComment] = useState<Record<string, string>>({})
  const [expandedComments, setExpandedComments] = useState<string | null>(null)
  const [exploreCluster, setExploreCluster] = useState<any>(null)
  const [viewingCluster, setViewingCluster] = useState<any>(null)
  const [clusterFollowers, setClusterFollowers] = useState<Record<string, Set<string>>>({})
  const [conversations, setConversations] = useState<Record<string, any[]>>({})
const [selectedConversation, setSelectedConversation] = useState<any>(null)
const [messageInput, setMessageInput] = useState('')
  const [activeCategory, setActiveCategory] = useState('Sports')
  const [followedClusters, setFollowedClusters] = useState(new Set<string>())
  const [followedUsers, setFollowedUsers] = useState(new Set<string>())
  const [userFollowers, setUserFollowers] = useState(new Set<string>())
  const [viewingFollowList, setViewingFollowList] = useState<'followers' | 'following' | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
const [searchResults, setSearchResults] = useState<any[]>([])
const [showSearch, setShowSearch] = useState(false)
  const [recommendedClusters, setRecommendedClusters] = useState<any[]>([])
  const [feedMode, setFeedMode] = useState<'all' | 'followed' | 'explore'>('all')
  const [carouselIndex, setCarouselIndex] = useState(0)
  const [showRecommendations, setShowRecommendations] = useState(false)
const [tempFollowedClusters, setTempFollowedClusters] = useState(new Set<string>())
const [editingPostId, setEditingPostId] = useState<string | null>(null)
const [editingPostText, setEditingPostText] = useState('')
const [activityFeed, setActivityFeed] = useState<any[]>([])
const [postFilter, setPostFilter] = useState<'latest' | 'popular' | 'commented'>('latest')
const [darkMode, setDarkMode] = useState(false)
const [viewingPost, setViewingPost] = useState<any>(null)
useEffect(() => {
  let touchStartX = 0

  const handleKeyDown = (e: KeyboardEvent) => {
    if (screen !== 'feed') return
    if (e.key === 'ArrowLeft') setCarouselIndex(Math.max(0, carouselIndex - 1))
    if (e.key === 'ArrowRight') setCarouselIndex(Math.min(Math.max(1, sampleCreators.length + userPosts.length), carouselIndex + 1))
  }

  

  const handleTouchStart = (e: TouchEvent) => {
    touchStartX = e.touches[0].clientX
  }

  const handleTouchEnd = (e: TouchEvent) => {
    const touchEndX = e.changedTouches[0].clientX
    const diff = touchStartX - touchEndX
    if (Math.abs(diff) > 50) {
      if (diff > 0) setCarouselIndex(Math.min(carouselPosts.length - 1, carouselIndex + 1))
      else setCarouselIndex(Math.max(0, carouselIndex - 1))
    }
  }

  window.addEventListener('keydown', handleKeyDown)
  window.addEventListener('touchstart', handleTouchStart)
  window.addEventListener('touchend', handleTouchEnd)

  return () => {
    window.removeEventListener('keydown', handleKeyDown)
    window.removeEventListener('touchstart', handleTouchStart)
    window.removeEventListener('touchend', handleTouchEnd)
  }
}, [carouselIndex, screen])
useEffect(() => {
  setCarouselIndex(0)
}, [feedMode])

  const tasteQuestions = [
    { question: 'What gets you hyped?', options: ['Competition & Winning', 'Looking Fresh', 'Learning & Growth', 'Good Vibes Only'] },
    { question: 'Your ideal weekend?', options: ['Outdoors & Active', 'Creating Something', 'Relaxing at Home', 'Social Hangout'] },
    { question: 'What content hits?', options: ['Tutorials & How-To', 'Entertainment & Memes', 'Deep Analysis', 'Aesthetic & Visual'] },
    { question: 'Your music taste?', options: ['Hip-Hop & Rap', 'Pop & Trendy', 'Indie & Underground', 'Rock & Metal'] },
    { question: 'How do you spend money?', options: ['Experiences & Travel', 'Fashion & Style', 'Tech & Gadgets', 'Self-Care & Wellness'] },
    { question: 'What matters most?', options: ['Success & Achievement', 'Creativity & Expression', 'Health & Balance', 'Community & Connection'] },
    { question: 'Your vibe?', options: ['Intense & Passionate', 'Chill & Casual', 'Intellectual & Deep', 'Fun & Playful'] },
    { question: 'How you discover stuff?', options: ['Trending & Popular', 'Underground & Niche', 'Friends & Community', 'Research & Deep Dives'] },
    { question: 'Workspace style?', options: ['Minimal & Clean', 'Creative & Chaotic', 'High-Tech', 'Natural & Cozy'] },
    { question: 'Food preference?', options: ['Healthy & Nutritious', 'Gourmet & Fancy', 'Fast & Convenient', 'Homemade & Comfort'] },
    { question: 'What inspires you?', options: ['People & Stories', 'Nature & Beauty', 'Technology & Innovation', 'Art & Culture'] },
    { question: 'Your social style?', options: ['Networking & Ambitious', 'One-on-One Deep Talks', 'Group Hangouts', 'Solo & Independent'] },
    { question: 'Dream vacation?', options: ['Adventure & Exploration', 'Beach & Relaxation', 'Cultural & Historical', 'City & Nightlife'] },
    { question: 'Energy level?', options: ['Always Active', 'Balanced', 'Low-Key', 'Depends on Mood'] },
    { question: 'Ideal career?', options: ['Entrepreneurship', 'Creative Work', 'Technical/Engineering', 'Helping Others'] },
  ]

  const calculateRecommendations = (taste: Record<string, string>) => {
    const scores: Record<string, number> = {}
    
    ALL_CLUSTERS.forEach(cluster => {
      scores[cluster.id] = 0
    })

    Object.values(taste).forEach(answer => {
      ALL_CLUSTERS.forEach(cluster => {
        cluster.keywords.forEach(keyword => {
          if (answer.toLowerCase().includes(keyword) || keyword.includes(answer.toLowerCase().split(' ')[0])) {
            scores[cluster.id] += 1
          }
        })
      })
    })

    return ALL_CLUSTERS
      .map(cluster => ({ ...cluster, score: scores[cluster.id] }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 12)
  }

  const calculateCluster = (taste: Record<string, string>) => {
    const initialClusters = [
      {
        id: 'grunge-artists',
        name: 'The Grunge Artistes',
        category: 'Creative',
        color: 'bg-purple-100',
        vibe: 'Dark academia meets indie creativity',
        keywords: ['creative', 'artistic', 'intellectual', 'niche'],
      },
      {
        id: 'chaos-collective',
        name: 'Chaos Collective',
        category: 'Entertainment',
        color: 'bg-pink-100',
        vibe: 'Unhinged, colorful, viral energy',
        keywords: ['trendy', 'casual', 'entertainment', 'energy'],
      },
      {
        id: 'cultivated-edens',
        name: 'Cultivated Edens',
        category: 'Wellness',
        color: 'bg-emerald-100',
        vibe: 'Cottage core meets mindfulness',
        keywords: ['wellness', 'wholesome', 'calm', 'community'],
      },
      {
        id: 'tastemakers',
        name: 'Tastemakers',
        category: 'Music',
        color: 'bg-orange-100',
        vibe: 'Elevated niche culture, cult classics',
        keywords: ['niche', 'artistic', 'underground', 'passionate'],
      }
    ]

    let bestCluster = initialClusters[0]
    let bestScore = 0

    initialClusters.forEach(cluster => {
      let score = 0
      const tasteString = Object.values(taste).join(' ').toLowerCase()
      cluster.keywords.forEach(keyword => {
        if (tasteString.includes(keyword.toLowerCase())) score += 1
      })
      if (score > bestScore) {
        bestScore = score
        bestCluster = cluster
      }
    })

    return bestCluster
  }

  
  

  const getImageContent = (creatorId: string) => {
    const patterns = ['🖼️', '📚', '🎨', '📖', '✏️', '🎮', '🎭', '📸', '💿', '🎸']
    const colors = ['bg-slate-100', 'bg-purple-100', 'bg-pink-100', 'bg-emerald-100', 'bg-orange-100', 'bg-blue-100', 'bg-rose-100', 'bg-cyan-100', 'bg-amber-100', 'bg-teal-100']
    const creatorHash = creatorId.charCodeAt(0)
    return {
      pattern: patterns[creatorHash % patterns.length],
      color: colors[creatorHash % colors.length]
    }
  }

  const generateMockComments = (postId: string) => {
    const commentTexts = [
      'no cap this is it',
      'literally me',
      'obsessed with this energy',
      'the way you did that',
      'manifesting this vibe',
      'this deserves more recognition',
      'same honestly',
      'iconic behavior',
      'living for this',
      'taste is immaculate'
    ]
    const commenters = ['@zephyr.void', '@eden.soul', '@sage.mind', '@raven.heart', '@lunar.space', '@iris.flow', '@pixel.glow']
    
    const comments = []
    for (let i = 0; i < 5; i++) {
      comments.push({
        id: `${postId}-comment-${i}`,
        author: commenters[i % commenters.length],
        avatar: ['✨', '🌪️', '🌿', '🔮', '🖤'][i % 5],
        text: commentTexts[i % commentTexts.length],
        likes: Math.floor(Math.random() * 500) + 10
      })
    }
    return comments
  }

  useEffect(() => {
    const style = document.createElement('style')
    style.textContent = animationStyles
    document.head.appendChild(style)
    setLoading(false)
    setScreen('landing')
  }, [])
  
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode')
    } else {
      document.body.classList.remove('dark-mode')
    }
  }, [darkMode])

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!email || !password || !username) {
      setError('Please fill in all fields')
      return
    }
    const result = await signUp(email, password, username)
    if (result.success) {
      setEmail('')
      setPassword('')
      setUsername('')
      setScreen('quiz')
    } else {
      setError('Sign up failed')
    }
  }

  const handleLogIn = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!email || !password) {
      setError('Please fill in all fields')
      return
    }
    const result = await logIn(email, password)
    if (result.success) {
      setEmail('')
      setPassword('')
      setScreen('quiz')
    } else {
      setError('Login failed')
    }
  }

  const handleLogOut = async () => {
    await logOut()
    setUserCluster(null)
    setQuizProgress(0)
    setUserTaste({})
    setFeedMode('all')
    setFollowedClusters(new Set())
    setScreen('landing')
  }

  const handleQuizAnswer = (answer: string) => {
    const newTaste = { ...userTaste, [quizProgress]: answer }
    setUserTaste(newTaste)
    if (quizProgress < tasteQuestions.length - 1) {
      setQuizProgress(quizProgress + 1)
    } else {
      const recommendations = calculateRecommendations(newTaste)
      setRecommendedClusters(recommendations)
      setTempFollowedClusters(new Set())
      setShowRecommendations(true)
    }
  }

  const toggleSavePost = (postId: string) => {
    const newSaved = new Set(savedPosts)
    if (newSaved.has(postId)) newSaved.delete(postId)
    else newSaved.add(postId)
    setSavedPosts(newSaved)
  }

  const toggleLike = (postId: string) => {
    const newLiked = new Set(likedPosts)
    if (newLiked.has(postId)) {
      newLiked.delete(postId)
    } else {
      newLiked.add(postId)
      logActivity('like', 'you', postId)
    }
    setLikedPosts(newLiked)
  }

  const handleSharePost = () => {
    if (newPostCaption.trim() && exploreCluster) {
      const newPost = {
        id: `user-${Date.now()}`,
        name: username || 'you',
        handle: `@${username || 'you'}`,
        avatar: '👤',
        cluster: exploreCluster.name || '',
        clusterId: exploreCluster.id || '',
        post: newPostCaption,
        timestamp: new Date().toLocaleString(),
        engagement: { likes: 0, comments: 0, saves: 0 },
        badges: ['Taste Pioneer']
      }
      setUserPosts([newPost, ...userPosts])
      setPostComments({ ...postComments, [newPost.id]: [] })
      setNewPostCaption('')
      setScreen('feed')
    }
  }
  
  const editPost = (postId: string, newCaption: string) => {
    if (newCaption && newCaption.trim()) {
      setUserPosts(userPosts.map(p => 
        p.id === postId ? { ...p, post: newCaption.trim() } : p
      ))
    }
  }

  const addComment = (postId: string) => {
    const commentText = newComment[postId]?.trim()
    if (commentText) {
      const comment = {
        id: `${postId}-${Date.now()}`,
        author: `@${username || 'you'}`,
        avatar: '👤',
        text: commentText,
        timestamp: new Date().toLocaleTimeString(),
        likes: 0
      }
      setPostComments({
        ...postComments,
        [postId]: [...(postComments[postId] || []), comment]
      })
      setNewComment({ ...newComment, [postId]: '' })
    }
  }

  const toggleComments = (postId: string) => {
    if (expandedComments === postId) {
      setExpandedComments(null)
    } else {
      if (!postComments[postId]) {
        setPostComments({
          ...postComments,
          [postId]: generateMockComments(postId)
        })
      }
      setExpandedComments(postId)
    }
  }

  const toggleFollowCluster = (clusterId: string) => {
    const newFollowed = new Set(followedClusters)
    if (newFollowed.has(clusterId)) newFollowed.delete(clusterId)
    else newFollowed.add(clusterId)
    setFollowedClusters(newFollowed)
  }
  const sendMessage = (recipientId: string, recipientName: string) => {
    if (!messageInput.trim()) return
    
    const conversationKey = [username, recipientId].sort().join('-')
    const newMessage = {
      id: `${Date.now()}`,
      from: username,
      to: recipientId,
      text: messageInput,
      timestamp: new Date().toLocaleTimeString()
    }
    
    const updatedConversations = {
      ...conversations,
      [conversationKey]: [...(conversations[conversationKey] || []), newMessage]
    }
    
    setConversations(updatedConversations)
    setSelectedConversation({
      key: conversationKey,
      userId: recipientId,
      creator: selectedConversation?.creator,
      messages: updatedConversations[conversationKey]
    })
    setMessageInput('')
  }
  const toggleClusterFollow = (clusterId: string) => {
    const newFollowers = { ...clusterFollowers }
    if (!newFollowers[clusterId]) {
      newFollowers[clusterId] = new Set()
    }
    if (newFollowers[clusterId].has(username)) {
      newFollowers[clusterId].delete(username)
    } else {
      newFollowers[clusterId].add(username)
    }
    setClusterFollowers(newFollowers)
  }
  const handleSearch = (query: string) => {
    setSearchQuery(query)
    if (query.trim() === '') {
      setSearchResults([])
      return
    }
  
    const lowerQuery = query.toLowerCase()
  
    // Search clusters
    const clusterResults = ALL_CLUSTERS.filter(cluster =>
      cluster.name.toLowerCase().includes(lowerQuery) ||
      cluster.vibe.toLowerCase().includes(lowerQuery) ||
      cluster.category.toLowerCase().includes(lowerQuery)
    ).map(cluster => ({ ...cluster, type: 'cluster' }))
  
    // Search creators
    const creatorResults = sampleCreators.filter(creator =>
      creator.name.toLowerCase().includes(lowerQuery) ||
      creator.handle.toLowerCase().includes(lowerQuery) ||
      creator.cluster.toLowerCase().includes(lowerQuery)
    ).map(creator => ({ ...creator, type: 'creator' }))
  
    setSearchResults([...clusterResults, ...creatorResults])
  }
  const getTrendingClusters = () => {
    const clusterScores: Record<string, number> = {}
    
    ALL_CLUSTERS.forEach(cluster => {
      clusterScores[cluster.id] = 0
    })
    
    sampleCreators.forEach(creator => {
      clusterScores[creator.clusterId] += creator.engagement.likes + creator.engagement.comments
    })
    
    return ALL_CLUSTERS
      .map(cluster => ({ ...cluster, score: clusterScores[cluster.id] }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 10)
  }
  const getSortedPosts = (posts: any[]) => {
    if (postFilter === 'popular') {
      return [...posts].sort((a, b) => b.engagement.likes - a.engagement.likes)
    } else if (postFilter === 'commented') {
      return [...posts].sort((a, b) => b.engagement.comments - a.engagement.comments)
    }
    return posts // latest (default order)
  }
  const logActivity = (type: string, user: string, postId?: string) => {
    const activity = {
      id: `${Date.now()}`,
      type,
      user,
      postId,
      timestamp: new Date().toLocaleTimeString()
    }
    setActivityFeed([activity, ...activityFeed.slice(0, 49)])
  }
  const toggleFollowUser = (userId: string) => {
    const newFollowed = new Set(followedUsers)
    if (newFollowed.has(userId)) {
      newFollowed.delete(userId)
      const newFollowers = new Set(userFollowers)
      newFollowers.delete(userId)
      setUserFollowers(newFollowers)
    } else {
      newFollowed.add(userId)
      const newFollowers = new Set(userFollowers)
      newFollowers.add(userId)
      setUserFollowers(newFollowers)
      logActivity('follow', 'you', userId)
    }
    setFollowedUsers(newFollowed)
  }
  const handleFollowRecommendation = (clusterId: string) => {
  const newTemp = new Set(tempFollowedClusters)
  if (newTemp.has(clusterId)) newTemp.delete(clusterId)
  else newTemp.add(clusterId)
  setTempFollowedClusters(newTemp)
}

const handleFinishRecommendations = () => {
  setFollowedClusters(tempFollowedClusters)
  setShowRecommendations(false)
  setScreen('feed')
  setFeedMode('all')
}
if (showSearch) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-slate-50 to-slate-100 text-gray-900 pb-20">
      <div className="max-w-2xl mx-auto p-4">
        <div className="mb-6 flex gap-2">
          <input
            type="text"
            placeholder="Search clusters or creators..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            autoFocus
            className="flex-1 bg-white border border-gray-300 text-gray-900 px-4 py-3 rounded-lg focus:border-gray-600 focus:outline-none text-sm shadow-sm"
          />
          <button
            onClick={() => { setShowSearch(false); setSearchQuery(''); setSearchResults([]) }}
            className="text-sm text-gray-600 hover:text-gray-900 px-4 py-3"
          >
            ✕
          </button>
        </div>

        <div className="space-y-3">
          {searchResults.length === 0 && searchQuery && (
            <p className="text-gray-600 text-sm text-center py-8">No results found</p>
          )}

          {searchResults.map(result => {
            if (result.type === 'cluster') {
              return (
                <button
                  key={result.id}
                  onClick={() => { setExploreCluster(result); setShowSearch(false); setScreen('feed') }}
                  className="w-full text-left bg-white rounded-lg p-4 border border-gray-300 hover:border-gray-500 transition shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className={`h-4 w-4 rounded-full ${result.color} border border-gray-400`}></div>
                    <div className="flex-1">
                      <h3 className="font-bold text-sm">{result.name}</h3>
                      <p className="text-xs text-gray-600">{result.vibe}</p>
                    </div>
                  </div>
                </button>
              )
            } else {
              return (
                <button
                  key={result.id}
                  onClick={() => { setSelectedCreator(result); setShowSearch(false); setScreen('creatorProfile') }}
                  className="w-full text-left bg-white rounded-lg p-4 border border-gray-300 hover:border-gray-500 transition shadow-sm flex items-center gap-3"
                >
                  <div className="text-2xl">{result.avatar}</div>
                  <div className="flex-1">
                    <h3 className="font-bold text-sm">{result.name}</h3>
                    <p className="text-xs text-gray-600">{result.handle}</p>
                  </div>
                </button>
              )
            }
          })}
        </div>
      </div>
    </div>
  )
}
if (showRecommendations) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-slate-50 to-slate-100 text-gray-900 p-4 pb-20">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2">Perfect match! 🎯</h2>
          <p className="text-gray-600 text-sm">Tap to follow clusters that match your vibe</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {recommendedClusters.map(cluster => (
            <button
              key={cluster.id}
              onClick={() => handleFollowRecommendation(cluster.id)}
              className={`p-4 rounded-lg border-2 transition ${
                tempFollowedClusters.has(cluster.id)
                  ? 'border-gray-900 bg-gray-100'
                  : 'border-gray-300 bg-white hover:border-gray-500'
              }`}
            >
              <div className={`h-8 w-8 rounded-full ${cluster.color} mb-2 border border-gray-400`}></div>
              <h3 className="font-bold text-sm text-left">{cluster.name}</h3>
              <p className="text-xs text-gray-600 text-left mt-1">{cluster.vibe}</p>
            </button>
          ))}
        </div>

        <button
          onClick={handleFinishRecommendations}
          className="w-full mt-8 bg-gray-800 text-white py-3 rounded-lg font-semibold text-sm hover:bg-gray-700 transition shadow-sm"
        >
          Continue ({tempFollowedClusters.size} selected)
        </button>
      </div>
    </div>
  )
}
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-slate-50 to-slate-100 text-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🌈</div>
          <h1 className="text-2xl font-bold">spectrum</h1>
          <p className="text-gray-500 mt-4 animate-pulse">loading your vibe...</p>
        </div>
      </div>
    )
  }
  if (editingPostId) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 max-w-sm w-full mx-4 shadow-lg">
          <h2 className="text-lg font-bold mb-4">Edit post</h2>
          <textarea
            value={editingPostText}
            onChange={(e) => setEditingPostText(e.target.value)}
            className="w-full bg-white border border-gray-300 text-gray-900 px-4 py-3 rounded-lg focus:border-gray-600 focus:outline-none text-sm shadow-sm mb-4 resize-none h-24"
          />
          <div className="flex gap-2">
            <button
              onClick={() => setEditingPostId(null)}
              className="flex-1 bg-gray-200 text-gray-900 py-2 rounded-lg font-semibold text-sm hover:bg-gray-300 transition"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                if (editingPostText.trim()) {
                  editPost(editingPostId, editingPostText)
                  setEditingPostId(null)
                  setEditingPostText('')
                }
              }}
              className="flex-1 bg-gray-800 text-white py-2 rounded-lg font-semibold text-sm hover:bg-gray-700 transition"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (screen === 'landing') {
    return (
      <div style={{
        background: darkMode 
          ? 'linear-gradient(to bottom right, #0f172a, #1e293b, #1e293b)' 
          : 'linear-gradient(to bottom right, #f8fafc, #f1f5f9, #e2e8f0)',
        color: darkMode ? '#f1f5f9' : '#0f172a'
      }} className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-sm w-full text-center">
          <div className="mb-8">
            <div className="text-6xl mb-4">🌈</div>
            <h1 className="text-4xl font-bold mb-2">spectrum</h1>
            <p className="text-gray-600 text-sm">find your people</p>
          </div>
          <p className="text-gray-700 mb-8 text-sm leading-relaxed">
            get matched with creators who actually get your vibe. no algorithm bullshit.
          </p>
          <button
            onClick={() => setScreen('signup')}
            className="w-full bg-gray-800 text-white py-3 rounded-lg font-semibold text-sm hover:bg-gray-700 transition mb-3 shadow-sm"
          >
            sign up
          </button>
          <button
            onClick={() => setScreen('login')}
            className="w-full bg-white text-gray-900 py-3 rounded-lg font-semibold text-sm hover:bg-gray-50 transition border border-gray-300 shadow-sm"
          >
            log in
          </button>
          <p className="text-xs text-gray-500 mt-4">it only takes 2 minutes</p>
        </div>
      </div>
    )
  }

  if (screen === 'signup') {
    return (
      <div style={{
        background: darkMode 
          ? 'linear-gradient(to bottom right, #0f172a, #1e293b, #1e293b)' 
          : 'linear-gradient(to bottom right, #f8fafc, #f1f5f9, #e2e8f0)',
        color: darkMode ? '#f1f5f9' : '#0f172a'
      }} className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-sm w-full">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold mb-2">create account</h1>
            <p className="text-gray-600 text-sm">join the vibe</p>
          </div>
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">
              {error}
            </div>
          )}
          <form onSubmit={handleSignUp} className="space-y-4">
            <input
              type="text"
              placeholder="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-white border border-gray-300 text-gray-900 px-4 py-3 rounded-lg focus:border-gray-600 focus:outline-none text-sm shadow-sm"
            />
            <input
              type="email"
              placeholder="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white border border-gray-300 text-gray-900 px-4 py-3 rounded-lg focus:border-gray-600 focus:outline-none text-sm shadow-sm"
            />
            <input
              type="password"
              placeholder="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white border border-gray-300 text-gray-900 px-4 py-3 rounded-lg focus:border-gray-600 focus:outline-none text-sm shadow-sm"
            />
            <button
              type="submit"
              className="w-full bg-gray-800 text-white py-3 rounded-lg font-semibold text-sm hover:bg-gray-700 transition shadow-sm"
            >
              sign up
            </button>
          </form>
          <p className="text-center text-sm text-gray-600 mt-6">
            already have an account?{' '}
            <button onClick={() => setScreen('login')} className="text-gray-900 hover:underline font-semibold">
              log in
            </button>
          </p>
        </div>
      </div>
    )
  }

  if (screen === 'login') {
    return (
      <div style={{
        background: darkMode 
          ? 'linear-gradient(to bottom right, #0f172a, #1e293b, #1e293b)' 
          : 'linear-gradient(to bottom right, #f8fafc, #f1f5f9, #e2e8f0)',
        color: darkMode ? '#f1f5f9' : '#0f172a'
      }} className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-sm w-full">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold mb-2">log in</h1>
            <p className="text-gray-600 text-sm">welcome back</p>
          </div>
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">
              {error}
            </div>
          )}
          <form onSubmit={handleLogIn} className="space-y-4">
            <input
              type="email"
              placeholder="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white border border-gray-300 text-gray-900 px-4 py-3 rounded-lg focus:border-gray-600 focus:outline-none text-sm shadow-sm"
            />
            <input
              type="password"
              placeholder="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white border border-gray-300 text-gray-900 px-4 py-3 rounded-lg focus:border-gray-600 focus:outline-none text-sm shadow-sm"
            />
            <button
              type="submit"
              className="w-full bg-gray-800 text-white py-3 rounded-lg font-semibold text-sm hover:bg-gray-700 transition shadow-sm"
            >
              log in
            </button>
          </form>
          <p className="text-center text-sm text-gray-600 mt-6">
            don't have an account?{' '}
            <button onClick={() => setScreen('signup')} className="text-gray-900 hover:underline font-semibold">
              sign up
            </button>
          </p>
        </div>
      </div>
    )
  }

  if (screen === 'quiz') {
    const currentQuestion = tasteQuestions[quizProgress]
    const progress = ((quizProgress + 1) / tasteQuestions.length) * 100

    return (
      <div style={{
        background: darkMode 
          ? 'linear-gradient(to bottom right, #0f172a, #1e293b, #1e293b)' 
          : 'linear-gradient(to bottom right, #f8fafc, #f1f5f9, #e2e8f0)',
        color: darkMode ? '#f1f5f9' : '#0f172a'
      }} className="min-h-screen p-4 flex items-center justify-center">
        <div className="max-w-sm w-full">
          <div className="mb-8">
            <div className="w-full h-1 bg-gray-300 rounded-full overflow-hidden mb-2">
              <div
                className="h-full bg-gray-700 transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <p className="text-xs text-gray-600">{quizProgress + 1} of {tasteQuestions.length}</p>
          </div>
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-6">{currentQuestion.question}</h2>
            <div className="space-y-3">
              {currentQuestion.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuizAnswer(option)}
                  className="w-full text-left px-4 py-3 border border-gray-300 rounded-lg hover:border-gray-600 hover:bg-gray-100 transition text-sm font-medium shadow-sm bg-white"
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (screen === 'feed') {
    let carouselPosts = []

if (feedMode === 'followed') {
  const followedPosts = sampleCreators.filter(c => followedClusters.has(c.clusterId))
  carouselPosts = getSortedPosts([...userPosts, ...followedPosts])
} else if (feedMode === 'explore') {
  const randomClusters = ALL_CLUSTERS.sort(() => Math.random() - 0.5).slice(0, 8)
  const randomPosts = sampleCreators.filter(c => randomClusters.some(rc => rc.id === c.clusterId))
  carouselPosts = getSortedPosts([...userPosts, ...randomPosts])
} else {
  carouselPosts = getSortedPosts([...userPosts, ...sampleCreators])
}

const currentPost = carouselPosts[carouselIndex] || carouselPosts[0]

return (
  <div style={{
    background: darkMode 
      ? 'linear-gradient(to bottom right, #0f172a, #1e293b, #1e293b)' 
      : 'linear-gradient(to bottom right, #f8fafc, #f1f5f9, #e2e8f0)',
    color: darkMode ? '#f1f5f9' : '#0f172a'
  }} className="min-h-screen pb-20">
        <div className="sticky top-0 z-50 bg-white/70 backdrop-blur border-b border-gray-200 py-4 px-4 shadow-sm">
          <div className="max-w-2xl mx-auto mb-4">
            <div className="flex items-center justify-between">
            <h1 className="font-bold text-lg">
  {feedMode === 'followed' ? 'Following' : feedMode === 'explore' ? 'Explore' : 'For You'}
</h1>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setScreen('createPost')}
                  className="bg-gray-800 text-white px-3 py-1.5 rounded-full text-xs font-semibold hover:bg-gray-700 transition shadow-sm"
                >
                  + post
                </button>
                <button onClick={() => setScreen('profile')} className="text-2xl">👤</button>
              </div>
            </div>
          </div>

          <div className="max-w-2xl mx-auto flex gap-2 overflow-x-auto pb-2">
            <button
              onClick={() => setFeedMode('all')}
              className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition shadow-sm ${
                feedMode === 'all'
                  ? 'bg-gray-800 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
              }`}
            >
              For You
            </button>
            <button
              onClick={() => setFeedMode('followed')}
              className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition shadow-sm ${
                feedMode === 'followed'
                  ? 'bg-gray-800 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
              }`}
            >
              Following
            </button>
            <button
              onClick={() => setFeedMode('explore')}
              className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition shadow-sm ${
                feedMode === 'explore'
                  ? 'bg-gray-800 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
              }`}
            >
              Explore
            </button>
          </div>
        </div>

        <div className="max-w-2xl mx-auto flex gap-2 overflow-x-auto pb-2 px-4">
  <button
    onClick={() => setPostFilter('latest')}
    className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition shadow-sm ${
      postFilter === 'latest'
        ? 'bg-gray-800 text-white'
        : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
    }`}
  >
    latest
  </button>
  <button
    onClick={() => setPostFilter('popular')}
    className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition shadow-sm ${
      postFilter === 'popular'
        ? 'bg-gray-800 text-white'
        : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
    }`}
  >
    popular
  </button>
  <button
    onClick={() => setPostFilter('commented')}
    className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition shadow-sm ${
      postFilter === 'commented'
        ? 'bg-gray-800 text-white'
        : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
    }`}
  >
    commented
  </button>
</div>
        {currentPost && (
  <div className="px-4 py-8 max-w-2xl mx-auto">
    {(() => {
      const creator = currentPost
      const imageContent = getImageContent(creator.id)
      const isCommentExpanded = expandedComments === creator.id
      const comments = postComments[creator.id] || []

      return (
        <div>
          <div
            className="flex items-center gap-3 mb-4 cursor-pointer"
            onClick={() => { setSelectedCreator(creator); setScreen('creatorProfile') }}
          >
            <div className="text-3xl">{creator.avatar}</div>
            <div className="flex-1">
              <div className="font-semibold text-sm text-gray-900">{creator.name}</div>
              <div className="text-xs text-gray-600">{creator.handle} • {creator.cluster} • {creator.timestamp}</div>
            </div>
            <div className="text-xl text-gray-400">•••</div>
          </div>

          <p className="text-sm mb-4 leading-relaxed text-gray-800">{creator.post}</p>

<div className={`${imageContent.color} rounded-lg aspect-square mb-4 flex items-center justify-center text-6xl shadow-md`}>
  {imageContent.pattern}
</div>

<div className="flex justify-between text-gray-600 text-xs mb-3">
  <span>{creator.engagement.likes} likes</span>
  <span>{creator.engagement.comments + comments.length} comments</span>
</div>

<div className="flex justify-between text-gray-600 mb-4">
  <button 
    onClick={() => toggleLike(creator.id)} 
    className="text-lg hover:scale-110 transition active:scale-150"
  >
    {likedPosts.has(creator.id) ? '❤️' : '🤍'}
  </button>
  <button onClick={() => toggleComments(creator.id)} className="text-lg hover:scale-110 transition">💬</button>
  <button className="text-lg hover:scale-110 transition">✈️</button>
  <button onClick={() => toggleSavePost(creator.id)} className="text-lg hover:scale-110 transition">
    {savedPosts.has(creator.id) ? '📌' : '🔖'}
  </button>
  {creator.id.startsWith('user-') && (
    <div className="flex gap-2">
      <button onClick={() => { setEditingPostId(creator.id); setEditingPostText(creator.post) }} className="text-lg hover:scale-110 transition">✏️</button>
      <button onClick={() => setUserPosts(userPosts.filter(p => p.id !== creator.id))} className="text-lg hover:scale-110 transition">🗑️</button>
    </div>
  )}
</div>

          {isCommentExpanded && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="space-y-3 mb-4">
                {comments.map(comment => (
                  <div key={comment.id} className="flex gap-2 text-sm">
                    <div className="text-lg flex-shrink-0">{comment.avatar}</div>
                    <div className="flex-1">
                      <p className="text-xs text-gray-600">{comment.author} • {comment.timestamp}</p>
                      <p className="text-gray-800">{comment.text}</p>
                      <p className="text-xs text-gray-500 mt-1">{comment.likes} likes</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Add a comment..."
                  value={newComment[creator.id] || ''}
                  onChange={(e) => setNewComment({ ...newComment, [creator.id]: e.target.value })}
                  onKeyPress={(e) => { if (e.key === 'Enter') addComment(creator.id) }}
                  className="flex-1 bg-white border border-gray-300 text-gray-900 px-3 py-2 rounded-lg text-xs focus:border-gray-600 focus:outline-none shadow-sm"
                />
                <button
                  onClick={() => addComment(creator.id)}
                  className="bg-gray-800 hover:bg-gray-700 text-white px-3 py-2 rounded-lg text-xs font-semibold transition shadow-sm"
                >
                  post
                </button>
              </div>
            </div>
          )}

          <div className="flex justify-between items-center mt-6">
            <button
              onClick={() => setCarouselIndex(Math.max(0, carouselIndex - 1))}
              className="text-2xl text-gray-600 hover:text-gray-900 hover:scale-125 active:scale-95 cursor-pointer"
            >
              ←
            </button>
            <span className="text-xs text-gray-600">{carouselIndex + 1} / {carouselPosts.length}</span>
            <button
              onClick={() => setCarouselIndex(Math.min(carouselPosts.length - 1, carouselIndex + 1))}
              className="text-2xl text-gray-600 hover:text-gray-900 hover:scale-125 active:scale-95 cursor-pointer"
            >
              →
            </button>
          </div>
        </div>
      )
    })()}
  </div>
)}

                

<div style={{
  background: darkMode
    ? 'linear-gradient(to top, rgba(30, 41, 59, 0.8), rgba(30, 41, 59, 0.6))'
    : 'linear-gradient(to top, rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.6))',
  color: darkMode ? '#f1f5f9' : '#0f172a'
}} className="fixed bottom-0 left-0 right-0 backdrop-blur border-t border-gray-200/50 flex justify-around py-3 z-40 shadow-lg">
          <button
            onClick={() => setScreen('feed')}
            className={`text-xl transition ${screen === 'feed' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            🏠
          </button>
          <button
            onClick={() => setScreen('explore')}
            className={`text-xl transition ${screen === 'explore' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            🔍
          </button>
          <button
  onClick={() => setScreen('trending')}
  className={`text-xl transition ${screen === 'trending' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
>
  🔥
</button>
<button
  onClick={() => setScreen('activity')}
  className={`text-xl transition ${screen === 'activity' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
>
  🔔
</button>
          <button
            onClick={() => followedClusters.size > 0 ? setScreen('myClusters') : setScreen('explore')}
            className={`text-xl transition ${screen === 'myClusters' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            ⭐
          </button>
          <button
            onClick={() => setScreen('createPost')}
            className={`text-xl transition ${screen === 'createPost' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            ➕
          </button>
          <button
            onClick={() => setScreen('profile')}
            className={`text-xl transition ${screen === 'profile' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            👤
          </button>
        </div>
      </div>
    )
  }

  if (screen === 'explore'  && !showSearch) {
    const categories = [...new Set(ALL_CLUSTERS.map(c => c.category))]
    const clustersInCategory = ALL_CLUSTERS.filter(c => c.category === activeCategory)

    return (
      <div style={{
        background: darkMode 
          ? 'linear-gradient(to bottom right, #0f172a, #1e293b, #1e293b)' 
          : 'linear-gradient(to bottom right, #f8fafc, #f1f5f9, #e2e8f0)',
        color: darkMode ? '#f1f5f9' : '#0f172a'
      }} className="min-h-screen pb-20">
        <div className="sticky top-0 z-50 bg-white/70 backdrop-blur border-b border-gray-200 py-4 px-4 shadow-sm">
        <div className="max-w-2xl mx-auto mb-4">
  <input
    type="text"
    placeholder="Search clusters or creators..."
    value={searchQuery}
    onChange={(e) => handleSearch(e.target.value)}
    className="w-full bg-white border border-gray-300 text-gray-900 px-4 py-3 rounded-lg focus:border-gray-600 focus:outline-none text-sm shadow-sm mb-4"
  />
  {searchResults.length > 0 && (
    <div className="absolute top-20 left-4 right-4 bg-white border border-gray-300 rounded-lg shadow-lg max-h-96 overflow-y-auto z-50">
      {searchResults.map(result => (
        <button
          key={result.id}
          
            onClick={() => { 
              if (result.type === 'cluster') {
                setViewingCluster(result)
                setScreen('clusterProfile')
              } else {
                setSelectedCreator(result)
                setScreen('creatorProfile')
              }
            setSearchQuery('')
            setSearchResults([])
          }}
          className="w-full text-left px-4 py-2 hover:bg-gray-100 border-b border-gray-200 text-sm"
        >
          {result.type === 'cluster' ? result.name : result.name + ' ' + result.handle}
        </button>
      ))}
    </div>
  )}
</div>
          <div className="max-w-2xl mx-auto">
            <h1 className="font-bold text-lg">explore clusters</h1>
          </div>
          <p className="text-xs text-gray-600 max-w-2xl mx-auto mt-1">discover your next vibe</p>
        </div>

        <div className="max-w-2xl mx-auto p-4">
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition shadow-sm ${
                  activeCategory === cat
                    ? 'bg-gray-800 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {clustersInCategory.map(cluster => {
              const postCount = sampleCreators.filter(c => c.clusterId === cluster.id).length
              const isFollowed = followedClusters.has(cluster.id)
              return (
                <div
                  key={cluster.id}
                  className="bg-white rounded-lg p-4 border border-gray-300 hover:border-gray-500 transition shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h2 className="text-lg font-bold text-gray-900">{cluster.name}</h2>
                        <div className={`h-3 w-3 rounded-full ${cluster.color} border border-gray-400`}></div>
                      </div>
                      <p className="text-xs text-gray-600 mb-2">{cluster.vibe}</p>
                      <span className="text-xs text-gray-500">{postCount} posts</span>
                    </div>
                    <div className="flex gap-2">
                    <button
  onClick={() => {
    setViewingCluster(cluster)
    setScreen('clusterProfile')
  }}
  className="bg-gray-800 hover:bg-gray-700 text-white px-3 py-2 rounded text-xs font-semibold transition shadow-sm"
>
  view
</button>
                      <button
                        onClick={() => toggleFollowCluster(cluster.id)}
                        className={`px-3 py-2 rounded text-xs font-semibold transition shadow-sm ${
                          isFollowed
                            ? 'bg-gray-800 text-white hover:bg-gray-700'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300 border border-gray-400'
                        }`}
                      >
                        {isFollowed ? '⭐' : '☆'}
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div style={{
  background: darkMode
    ? 'linear-gradient(to top, rgba(30, 41, 59, 0.8), rgba(30, 41, 59, 0.6))'
    : 'linear-gradient(to top, rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.6))',
  color: darkMode ? '#f1f5f9' : '#0f172a'
}} className="fixed bottom-0 left-0 right-0 backdrop-blur border-t border-gray-200/50 flex justify-around py-3 z-40 shadow-lg">
          <button
            onClick={() => setScreen('feed')}
            className={`text-xl transition ${screen === 'feed' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            🏠
          </button>
          <button
            onClick={() => setScreen('explore')}
            className={`text-xl transition ${screen === 'explore' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            🔍
          </button>
          <button
  onClick={() => setScreen('trending')}
  className={`text-xl transition ${screen === 'trending' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
>
  🔥
</button>
<button
  onClick={() => setScreen('activity')}
  className={`text-xl transition ${screen === 'activity' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
>
  🔔
</button>
          <button
            onClick={() => followedClusters.size > 0 ? setScreen('myClusters') : setScreen('explore')}
            className={`text-xl transition ${screen === 'myClusters' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            ⭐
          </button>
          <button
            onClick={() => setScreen('createPost')}
            className={`text-xl transition ${screen === 'createPost' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            ➕
          </button>
          <button
            onClick={() => setScreen('profile')}
            className={`text-xl transition ${screen === 'profile' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            👤
          </button>
        </div>
      </div>
    )
  }

  if (screen === 'myClusters' ) {
    const myFollowedClusters = ALL_CLUSTERS.filter(c => followedClusters.has(c.id))

    return (
      <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-slate-50 to-slate-100 text-gray-900 pb-20">
        <div className="sticky top-0 z-50 bg-white/70 backdrop-blur border-b border-gray-200 py-4 px-4 shadow-sm">
          <div className="max-w-2xl mx-auto">
            <h1 className="font-bold text-lg">my clusters</h1>
          </div>
          <p className="text-xs text-gray-600 max-w-2xl mx-auto mt-1">{myFollowedClusters.length} clusters following</p>
        </div>

        <div className="max-w-2xl mx-auto p-4">
          {myFollowedClusters.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-sm">no clusters yet. explore to find your vibes!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {myFollowedClusters.map(cluster => {
                const postCount = sampleCreators.filter(c => c.clusterId === cluster.id).length
                return (
                  <button
                    key={cluster.id}
                    onClick={() => {
                      setExploreCluster(cluster)
                      setScreen('feed')
                    }}
                    className="w-full text-left bg-white rounded-lg p-4 border border-gray-300 hover:border-gray-500 transition shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h2 className="text-lg font-bold text-gray-900">{cluster.name}</h2>
                          <div className={`h-3 w-3 rounded-full ${cluster.color} border border-gray-400`}></div>
                        </div>
                        <p className="text-xs text-gray-600 mb-2">{cluster.vibe}</p>
                        <span className="text-xs text-gray-500">{postCount} posts</span>
                      </div>
                      <span className="text-2xl text-gray-500">→</span>
                    </div>
                  </button>
                )
              })}
            </div>
          )}
        </div>

        <div style={{
  background: darkMode
    ? 'linear-gradient(to top, rgba(30, 41, 59, 0.8), rgba(30, 41, 59, 0.6))'
    : 'linear-gradient(to top, rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.6))',
  color: darkMode ? '#f1f5f9' : '#0f172a'
}} className="fixed bottom-0 left-0 right-0 backdrop-blur border-t border-gray-200/50 flex justify-around py-3 z-40 shadow-lg">
          <button
            onClick={() => setScreen('feed')}
            className={`text-xl transition ${screen === 'feed' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            🏠
          </button>
          <button
            onClick={() => setScreen('explore')}
            className={`text-xl transition ${screen === 'explore' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            🔍
          </button>
          <button
  onClick={() => setScreen('trending')}
  className={`text-xl transition ${screen === 'trending' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
>
  🔥
</button>
<button
  onClick={() => setScreen('activity')}
  className={`text-xl transition ${screen === 'activity' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
>
  🔔
</button>
          <button
            onClick={() => setScreen('myClusters')}
            className={`text-xl transition ${screen === 'myClusters' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            ⭐
          </button>
          <button
            onClick={() => setScreen('createPost')}
            className={`text-xl transition ${screen === 'createPost' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            ➕
          </button>
          <button
            onClick={() => setScreen('profile')}
            className={`text-xl transition ${screen === 'profile' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            👤
          </button>
        </div>
      </div>
    )
  }
 
  if (screen === 'profile'  && viewingFollowList) {
    const listToShow = viewingFollowList === 'followers' 
      ? Array.from(userFollowers).map(id => sampleCreators.find(c => c.id === id)).filter(Boolean)
      : Array.from(followedUsers).map(id => sampleCreators.find(c => c.id === id)).filter(Boolean)
  
    return (
      <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-slate-50 to-slate-100 text-gray-900 pb-20">
        <div className="max-w-2xl mx-auto p-4">
          <button onClick={() => setViewingFollowList(null)} className="mb-6 text-sm text-gray-600 hover:text-gray-900">
            ← back
          </button>
          <h1 className="text-2xl font-bold mb-6 capitalize">{viewingFollowList}</h1>
          <div className="space-y-3">
            {listToShow.map(user => (
              <button
                key={user.id}
                onClick={() => { setSelectedCreator(user); setScreen('creatorProfile') }}
                className="w-full text-left bg-white rounded-lg p-4 border border-gray-300 hover:border-gray-500 transition shadow-sm flex items-center gap-3"
              >
                <div className="text-3xl">{user.avatar}</div>
                <div className="flex-1">
                  <h3 className="font-bold text-sm">{user.name}</h3>
                  <p className="text-xs text-gray-600">{user.handle}</p>
                </div>
                <span className="text-gray-400">→</span>
              </button>
            ))}
          </div>
        </div>
  
        <div style={{
  background: darkMode
    ? 'linear-gradient(to top, rgba(30, 41, 59, 0.8), rgba(30, 41, 59, 0.6))'
    : 'linear-gradient(to top, rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.6))',
  color: darkMode ? '#f1f5f9' : '#0f172a'
}} className="fixed bottom-0 left-0 right-0 backdrop-blur border-t border-gray-200/50 flex justify-around py-3 z-40 shadow-lg">
          <button onClick={() => setScreen('feed')} className={`text-xl transition ${screen === 'feed' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>🏠</button>
          <button
  onClick={() => setShowSearch(true)}
  className={`text-xl transition ${showSearch ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
>
  🔎
</button>
<button
  onClick={() => setScreen('trending')}
  className={`text-xl transition ${screen === 'trending' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
>
  🔥
</button>
<button
  onClick={() => setScreen('activity')}
  className={`text-xl transition ${screen === 'activity' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
>
  🔔
</button>
          
          <button onClick={() => followedClusters.size > 0 ? setScreen('myClusters') : setScreen('explore')} className={`text-xl transition ${screen === 'myClusters' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>⭐</button>
          <button onClick={() => setScreen('createPost')} className={`text-xl transition ${screen === 'createPost' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>➕</button>
          <button onClick={() => setScreen('profile')} className={`text-xl transition ${screen === 'profile' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>👤</button>
        </div>
      </div>
    )
  }
  if (screen === 'profile' ) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-slate-50 to-slate-100 text-gray-900 pb-20">
        <div className="max-w-2xl mx-auto p-4">
        <div className="mb-6 flex items-center justify-between">
  <button onClick={() => setScreen('feed')} className="text-sm text-gray-600 hover:text-gray-900">
    ← back
  </button>
  <button 
    onClick={() => setDarkMode(!darkMode)}
    className="text-xl hover:scale-110 transition"
  >
    {darkMode ? '☀️' : '🌙'}
  </button>
</div>
          <div className="mb-8">
  <div className="text-6xl mb-4">👤</div>
  <h2 className="text-3xl font-bold mb-2">{username || 'you'}</h2>
  {followedClusters.size > 0 && (
  <p className="text-gray-700 text-sm mb-4">{followedClusters.size} clusters followed</p>
)}
  <textarea
    placeholder="add a bio..."
    value={userBio}
    onChange={(e) => setUserBio(e.target.value)}
    className="w-full bg-white border border-gray-300 text-gray-900 px-4 py-3 rounded-lg focus:border-gray-600 focus:outline-none text-sm shadow-sm mb-6 resize-none h-20"
  />
  {userBio && (
  <p className="text-sm text-gray-700 mb-6 bg-gray-50 px-4 py-3 rounded-lg border border-gray-300 italic">{userBio}</p>
)}
</div>
<button
  onClick={() => setScreen('saved')}
  className="w-full bg-white text-gray-900 py-3 rounded-lg font-semibold text-sm hover:bg-gray-50 transition border border-gray-300 shadow-sm mb-8"
>
  📌 saved posts ({savedPosts.size})
</button>
          <div className="mb-8">
            <h3 className="font-semibold text-sm mb-4">your badges</h3>
            <div className="space-y-2">
              {userBadges.map(badge => (
                <div key={badge} className="flex items-center gap-2 text-sm">
                  <span>🏆</span>
                  <span>{badge}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mb-8">
  <h3 className="font-semibold text-sm mb-4">your posts</h3>
  {userPosts.length === 0 ? (
    <p className="text-xs text-gray-600">no posts yet</p>
  ) : (
    <div className="grid grid-cols-3 gap-2">
      {userPosts.map(post => {
        const imageContent = getImageContent(post.id)
        return (
          <button
            key={post.id}
            onClick={() => { setViewingPost(post); setScreen('postDetail') }}
            className="aspect-square rounded-lg overflow-hidden border border-gray-300 hover:scale-105 transition"
          >
            <div className={`${imageContent.color} w-full h-full flex items-center justify-center text-3xl`}>
              {imageContent.pattern}
            </div>
          </button>
        )
      })}
    </div>
  )}
</div>
          <div className="bg-white rounded-lg p-4 mb-8 border border-gray-300 shadow-sm">
  <div className="grid grid-cols-3 gap-4">
    <button
      onClick={() => setViewingFollowList('followers')}
      className="text-center hover:bg-gray-50 transition p-2 rounded"
    >
      <div className="text-lg font-bold">{userFollowers.size}</div>
      <div className="text-xs text-gray-600">followers</div>
    </button>
    <button
      onClick={() => setViewingFollowList('following')}
      className="text-center hover:bg-gray-50 transition p-2 rounded"
    >
      <div className="text-lg font-bold">{followedUsers.size}</div>
      <div className="text-xs text-gray-600">following</div>
    </button>
    <div className="text-center">
      <div className="text-lg font-bold">{userPosts.length}</div>
      <div className="text-xs text-gray-600">posts</div>
    </div>
  </div>
</div>
          <button
            onClick={handleLogOut}
            className="w-full bg-red-50 text-red-600 hover:bg-red-100 py-3 rounded-lg font-semibold text-sm transition border border-red-200 shadow-sm"
          >
            log out
          </button>
        </div>

        <div style={{
  background: darkMode
    ? 'linear-gradient(to top, rgba(30, 41, 59, 0.8), rgba(30, 41, 59, 0.6))'
    : 'linear-gradient(to top, rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.6))',
  color: darkMode ? '#f1f5f9' : '#0f172a'
}} className="fixed bottom-0 left-0 right-0 backdrop-blur border-t border-gray-200/50 flex justify-around py-3 z-40 shadow-lg">
          <button
            onClick={() => setScreen('feed')}
            className={`text-xl transition ${screen === 'feed' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            🏠
          </button>
          <button
            onClick={() => setScreen('explore')}
            className={`text-xl transition ${screen === 'explore' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            🔍
          </button>
          <button
  onClick={() => setScreen('trending')}
  className={`text-xl transition ${screen === 'trending' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
>
  🔥
</button>
<button
  onClick={() => setScreen('activity')}
  className={`text-xl transition ${screen === 'activity' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
>
  🔔
</button>
          <button
            onClick={() => followedClusters.size > 0 ? setScreen('myClusters') : setScreen('explore')}
            className={`text-xl transition ${screen === 'myClusters' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            ⭐
          </button>
          <button
            onClick={() => setScreen('createPost')}
            className={`text-xl transition ${screen === 'createPost' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            ➕
          </button>
          <button
            onClick={() => setScreen('profile')}
            className={`text-xl transition ${screen === 'profile' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            👤
          </button>
        </div>
      </div>
    )
  }

  if (screen === 'saved' ) {
    const savedPostsList = sampleCreators.filter(c => savedPosts.has(c.id))
  
    return (
      <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-slate-50 to-slate-100 text-gray-900 pb-20">
        <div className="sticky top-0 z-50 bg-white/70 backdrop-blur border-b border-gray-200 py-4 px-4 shadow-sm">
          <div className="max-w-2xl mx-auto">
            <h1 className="font-bold text-lg">saved posts 📌</h1>
          </div>
          <p className="text-xs text-gray-600 max-w-2xl mx-auto mt-1">{savedPosts.size} posts saved</p>
        </div>
  
        <div className="max-w-2xl mx-auto p-4">
          {savedPostsList.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-sm">no saved posts yet. tap 📌 to save!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {savedPostsList.map(post => {
                const imageContent = getImageContent(post.id)
                return (
                  <div key={post.id} className="bg-white rounded-2xl p-5 border border-gray-200 shadow-md hover:shadow-lg transition-shadow">
                    <div
                      className="flex items-center gap-3 mb-3 cursor-pointer"
                      onClick={() => { setSelectedCreator(post); setScreen('creatorProfile') }}
                    >
                      <div className="text-2xl">{post.avatar}</div>
                      <div className="flex-1">
                        <div className="font-semibold text-sm text-gray-900">{post.name}</div>
                        <div className="text-xs text-gray-600">{post.handle}</div>
                      </div>
                    </div>
                    <p className="text-sm mb-3 text-gray-800">{post.post}</p>
                    <div className={`${imageContent.color} rounded-lg aspect-square mb-3 flex items-center justify-center text-4xl`}>
                      {imageContent.pattern}
                    </div>
                    <div className="flex justify-between text-gray-600 text-xs mb-3">
                      <span>{post.engagement.likes} likes</span>
                      <span>{post.engagement.comments} comments</span>
                    </div>
                    <button
                      onClick={() => toggleSavePost(post.id)}
                      className="text-sm text-gray-600 hover:text-gray-900 font-semibold"
                    >
                      remove from saved
                    </button>
                  </div>
                )
              })}
            </div>
          )}
        </div>
  
        <div style={{
  background: darkMode
    ? 'linear-gradient(to top, rgba(30, 41, 59, 0.8), rgba(30, 41, 59, 0.6))'
    : 'linear-gradient(to top, rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.6))',
  color: darkMode ? '#f1f5f9' : '#0f172a'
}} className="fixed bottom-0 left-0 right-0 backdrop-blur border-t border-gray-200/50 flex justify-around py-3 z-40 shadow-lg">
          <button onClick={() => setScreen('feed')} className={`text-xl transition ${screen === 'feed' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>🏠</button>
          <button onClick={() => setShowSearch(true)} className={`text-xl transition ${showSearch ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>🔎</button>
          <button onClick={() => setScreen('trending')} className={`text-xl transition ${screen === 'trending' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>🔥</button>
          <button
  onClick={() => setScreen('activity')}
  className={`text-xl transition ${screen === 'activity' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
>
  🔔
</button>
          <button onClick={() => setScreen('createPost')} className={`text-xl transition ${screen === 'createPost' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>➕</button>
          <button onClick={() => setScreen('profile')} className={`text-xl transition ${screen === 'profile' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>👤</button>
        </div>
      </div>
    )
  }
  if (screen === 'trending' ) {
    const trendingClusters = getTrendingClusters()
  
    return (
      <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-slate-50 to-slate-100 text-gray-900 pb-20">
        <div className="sticky top-0 z-50 bg-white/70 backdrop-blur border-b border-gray-200 py-4 px-4 shadow-sm">
          <div className="max-w-2xl mx-auto">
            <h1 className="font-bold text-lg">trending now 🔥</h1>
          </div>
          <p className="text-xs text-gray-600 max-w-2xl mx-auto mt-1">hottest clusters this week</p>
        </div>
  
        <div className="max-w-2xl mx-auto p-4">
          <div className="space-y-3">
            {trendingClusters.map((cluster, idx) => {
              const postCount = sampleCreators.filter(c => c.clusterId === cluster.id).length
              const isFollowed = followedClusters.has(cluster.id)
              return (
                <div
                  key={cluster.id}
                  className="bg-white rounded-lg p-4 border border-gray-300 hover:border-gray-500 transition shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="text-2xl font-bold text-gray-400">#{idx + 1}</div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h2 className="text-lg font-bold text-gray-900">{cluster.name}</h2>
                          <div className={`h-3 w-3 rounded-full ${cluster.color} border border-gray-400`}></div>
                        </div>
                        <p className="text-xs text-gray-600 mb-2">{cluster.vibe}</p>
                        <span className="text-xs text-gray-500">{postCount} posts • {cluster.score.toLocaleString()} engagement</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                    <button
  onClick={() => {
    setViewingCluster(cluster)
    setScreen('clusterProfile')
  }}
  className="bg-gray-800 hover:bg-gray-700 text-white px-3 py-2 rounded text-xs font-semibold transition shadow-sm"
>
  view
</button>
                      <button
                        onClick={() => toggleFollowCluster(cluster.id)}
                        className={`px-3 py-2 rounded text-xs font-semibold transition shadow-sm ${
                          isFollowed
                            ? 'bg-gray-800 text-white hover:bg-gray-700'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300 border border-gray-400'
                        }`}
                      >
                        {isFollowed ? '⭐' : '☆'}
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
  
        <div style={{
  background: darkMode
    ? 'linear-gradient(to top, rgba(30, 41, 59, 0.8), rgba(30, 41, 59, 0.6))'
    : 'linear-gradient(to top, rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.6))',
  color: darkMode ? '#f1f5f9' : '#0f172a'
}} className="fixed bottom-0 left-0 right-0 backdrop-blur border-t border-gray-200/50 flex justify-around py-3 z-40 shadow-lg">
          <button onClick={() => setScreen('feed')} className={`text-xl transition ${screen === 'feed' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>🏠</button>
          <button onClick={() => setShowSearch(true)} className={`text-xl transition ${showSearch ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>🔎</button>
          <button onClick={() => setScreen('trending')} className={`text-xl transition ${screen === 'trending' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>🔥</button>
          <button
  onClick={() => setScreen('activity')}
  className={`text-xl transition ${screen === 'activity' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
>
  🔔
</button>
          <button onClick={() => setScreen('createPost')} className={`text-xl transition ${screen === 'createPost' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>➕</button>
          <button onClick={() => setScreen('profile')} className={`text-xl transition ${screen === 'profile' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>👤</button>
        </div>
      </div>
    )
  }
  if (screen === 'messages' ) {
    const conversationList = Object.entries(conversations).map(([key, msgs]) => {
      const otherUser = msgs[0]?.from === username ? msgs[0]?.to : msgs[0]?.from
      const otherCreator = sampleCreators.find(c => c.id === otherUser)
      return {
        key,
        userId: otherUser,
        lastMessage: msgs[msgs.length - 1]?.text,
        creator: otherCreator,
        messages: msgs
      }
    })
  
    if (selectedConversation) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-slate-50 to-slate-100 text-gray-900 pb-20">
          <div className="max-w-2xl mx-auto p-4">
            <button onClick={() => setSelectedConversation(null)} className="mb-6 text-sm text-gray-600 hover:text-gray-900">
              ← back
            </button>
            <div className="mb-6 pb-4 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="text-3xl">{selectedConversation.creator?.avatar || '👤'}</div>
                <div>
                  <h2 className="font-bold text-lg">{selectedConversation.creator?.name || 'Unknown'}</h2>
                  <p className="text-xs text-gray-600">{selectedConversation.creator?.handle || '@user'}</p>
                </div>
              </div>
            </div>
  
            <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
              {selectedConversation.messages.map(msg => (
                <div
                  key={msg.id}
                  className={`flex ${msg.from === username ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs px-4 py-2 rounded-lg ${
                      msg.from === username
                        ? 'bg-gray-800 text-white'
                        : 'bg-white border border-gray-300 text-gray-900'
                    }`}
                  >
                    <p className="text-sm">{msg.text}</p>
                    <p className={`text-xs mt-1 ${msg.from === username ? 'text-gray-300' : 'text-gray-500'}`}>
                      {msg.timestamp}
                    </p>
                  </div>
                </div>
              ))}
            </div>
  
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Type a message..."
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') sendMessage(selectedConversation.userId, selectedConversation.creator?.name)
                }}
                className="flex-1 bg-white border border-gray-300 text-gray-900 px-4 py-3 rounded-lg focus:border-gray-600 focus:outline-none text-sm shadow-sm"
              />
              <button
                onClick={() => sendMessage(selectedConversation.userId, selectedConversation.creator?.name)}
                className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-3 rounded-lg text-sm font-semibold transition shadow-sm"
              >
                Send
              </button>
            </div>
          </div>
  
          <div style={{
  background: darkMode
    ? 'linear-gradient(to top, rgba(30, 41, 59, 0.8), rgba(30, 41, 59, 0.6))'
    : 'linear-gradient(to top, rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.6))',
  color: darkMode ? '#f1f5f9' : '#0f172a'
}} className="fixed bottom-0 left-0 right-0 backdrop-blur border-t border-gray-200/50 flex justify-around py-3 z-40 shadow-lg">
            <button onClick={() => setScreen('feed')} className={`text-xl transition ${screen === 'feed' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>🏠</button>
            <button onClick={() => setShowSearch(true)} className={`text-xl transition ${showSearch ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>🔎</button>
            <button
  onClick={() => setScreen('trending')}
  className={`text-xl transition ${screen === 'trending' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
>
  🔥
</button>
<button
  onClick={() => setScreen('activity')}
  className={`text-xl transition ${screen === 'activity' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
>
  🔔
</button>
            <button onClick={() => followedClusters.size > 0 ? setScreen('myClusters') : setScreen('explore')} className={`text-xl transition ${screen === 'myClusters' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>⭐</button>
            <button onClick={() => setScreen('createPost')} className={`text-xl transition ${screen === 'createPost' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>➕</button>
            <button onClick={() => setScreen('profile')} className={`text-xl transition ${screen === 'profile' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>👤</button>
          </div>
        </div>
      )
    }
  
    return (
      <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-slate-50 to-slate-100 text-gray-900 pb-20">
        <div className="max-w-2xl mx-auto p-4">
          <button onClick={() => setScreen('feed')} className="mb-6 text-sm text-gray-600 hover:text-gray-900">
            ← back
          </button>
          <h1 className="text-2xl font-bold mb-6">Messages</h1>
          <div className="space-y-3">
            {conversationList.length === 0 ? (
              <p className="text-gray-600 text-sm text-center py-12">No messages yet. Start a conversation!</p>
            ) : (
              conversationList.map(conv => (
                <button
                  key={conv.key}
                  onClick={() => setSelectedConversation(conv)}
                  className="w-full text-left bg-white rounded-lg p-4 border border-gray-300 hover:border-gray-500 transition shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">{conv.creator?.avatar || '👤'}</div>
                    <div className="flex-1">
                      <h3 className="font-bold text-sm">{conv.creator?.name || 'Unknown'}</h3>
                      <p className="text-xs text-gray-600 truncate">{conv.lastMessage}</p>
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
  
        <div style={{
  background: darkMode
    ? 'linear-gradient(to top, rgba(30, 41, 59, 0.8), rgba(30, 41, 59, 0.6))'
    : 'linear-gradient(to top, rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.6))',
  color: darkMode ? '#f1f5f9' : '#0f172a'
}} className="fixed bottom-0 left-0 right-0 backdrop-blur border-t border-gray-200/50 flex justify-around py-3 z-40 shadow-lg">
          <button onClick={() => setScreen('feed')} className={`text-xl transition ${screen === 'feed' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>🏠</button>
          <button onClick={() => setShowSearch(true)} className={`text-xl transition ${showSearch ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>🔎</button>
          <button
  onClick={() => setScreen('trending')}
  className={`text-xl transition ${screen === 'trending' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
>
  🔥
</button>
<button
  onClick={() => setScreen('activity')}
  className={`text-xl transition ${screen === 'activity' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
>
  🔔
</button>
          <button onClick={() => followedClusters.size > 0 ? setScreen('myClusters') : setScreen('explore')} className={`text-xl transition ${screen === 'myClusters' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>⭐</button>
          <button onClick={() => setScreen('createPost')} className={`text-xl transition ${screen === 'createPost' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>➕</button>
          <button onClick={() => setScreen('profile')} className={`text-xl transition ${screen === 'profile' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>👤</button>
        </div>
      </div>
    )
  }
  if (screen === 'messages' ) {
    const conversationList = Object.entries(conversations).map(([key, msgs]) => {
      const otherUser = msgs[0]?.from === username ? msgs[0]?.to : msgs[0]?.from
      const otherCreator = sampleCreators.find(c => c.id === otherUser)
      return {
        key,
        userId: otherUser,
        lastMessage: msgs[msgs.length - 1]?.text,
        creator: otherCreator,
        messages: msgs
      }
    })
  
    if (selectedConversation) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-slate-50 to-slate-100 text-gray-900 pb-20">
          <div className="max-w-2xl mx-auto p-4">
            <button onClick={() => setSelectedConversation(null)} className="mb-6 text-sm text-gray-600 hover:text-gray-900">
              ← back
            </button>
            <div className="mb-6 pb-4 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="text-3xl">{selectedConversation.creator?.avatar || '👤'}</div>
                <div>
                  <h2 className="font-bold text-lg">{selectedConversation.creator?.name || 'Unknown'}</h2>
                  <p className="text-xs text-gray-600">{selectedConversation.creator?.handle || '@user'}</p>
                </div>
              </div>
            </div>
  
            <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
              {selectedConversation.messages.map(msg => (
                <div key={msg.id} className={`flex ${msg.from === username ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-xs px-4 py-2 rounded-lg ${msg.from === username ? 'bg-gray-800 text-white' : 'bg-white border border-gray-300 text-gray-900'}`}>
                    <p className="text-sm">{msg.text}</p>
                    <p className={`text-xs mt-1 ${msg.from === username ? 'text-gray-300' : 'text-gray-500'}`}>
                      {msg.timestamp}
                    </p>
                  </div>
                </div>
              ))}
            </div>
  
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Type a message..."
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyPress={(e) => { if (e.key === 'Enter') sendMessage(selectedConversation.userId, selectedConversation.creator?.name) }}
                className="flex-1 bg-white border border-gray-300 text-gray-900 px-4 py-3 rounded-lg focus:border-gray-600 focus:outline-none text-sm shadow-sm"
              />
              <button
                onClick={() => sendMessage(selectedConversation.userId, selectedConversation.creator?.name)}
                className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-3 rounded-lg text-sm font-semibold transition shadow-sm"
              >
                Send
              </button>
            </div>
          </div>
  
          <div style={{
  background: darkMode
    ? 'linear-gradient(to top, rgba(30, 41, 59, 0.8), rgba(30, 41, 59, 0.6))'
    : 'linear-gradient(to top, rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.6))',
  color: darkMode ? '#f1f5f9' : '#0f172a'
}} className="fixed bottom-0 left-0 right-0 backdrop-blur border-t border-gray-200/50 flex justify-around py-3 z-40 shadow-lg">
            <button onClick={() => setScreen('feed')} className={`text-xl transition ${screen === 'feed' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>🏠</button>
            <button onClick={() => setShowSearch(true)} className={`text-xl transition ${showSearch ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>🔎</button>
            <button
  onClick={() => setScreen('trending')}
  className={`text-xl transition ${screen === 'trending' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
>
  🔥
</button>
<button
  onClick={() => setScreen('activity')}
  className={`text-xl transition ${screen === 'activity' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
>
  🔔
</button>
            <button onClick={() => followedClusters.size > 0 ? setScreen('myClusters') : setScreen('explore')} className={`text-xl transition ${screen === 'myClusters' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>⭐</button>
            <button onClick={() => setScreen('createPost')} className={`text-xl transition ${screen === 'createPost' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>➕</button>
            <button onClick={() => setScreen('profile')} className={`text-xl transition ${screen === 'profile' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>👤</button>
          </div>
        </div>
      )
    }
  
    return (
      <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-slate-50 to-slate-100 text-gray-900 pb-20">
        <div className="max-w-2xl mx-auto p-4">
          <button onClick={() => setScreen('feed')} className="mb-6 text-sm text-gray-600 hover:text-gray-900">
            ← back
          </button>
          <h1 className="text-2xl font-bold mb-6">Messages</h1>
          <div className="space-y-3">
            {conversationList.length === 0 ? (
              <p className="text-gray-600 text-sm text-center py-12">No messages yet. Start a conversation!</p>
            ) : (
              conversationList.map(conv => (
                <button
                  key={conv.key}
                  onClick={() => setSelectedConversation(conv)}
                  className="w-full text-left bg-white rounded-lg p-4 border border-gray-300 hover:border-gray-500 transition shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">{conv.creator?.avatar || '👤'}</div>
                    <div className="flex-1">
                      <h3 className="font-bold text-sm">{conv.creator?.name || 'Unknown'}</h3>
                      <p className="text-xs text-gray-600 truncate">{conv.lastMessage}</p>
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
  
        <div style={{
  background: darkMode
    ? 'linear-gradient(to top, rgba(30, 41, 59, 0.8), rgba(30, 41, 59, 0.6))'
    : 'linear-gradient(to top, rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.6))',
  color: darkMode ? '#f1f5f9' : '#0f172a'
}} className="fixed bottom-0 left-0 right-0 backdrop-blur border-t border-gray-200/50 flex justify-around py-3 z-40 shadow-lg">
          <button onClick={() => setScreen('feed')} className={`text-xl transition ${screen === 'feed' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>🏠</button>
          <button onClick={() => setShowSearch(true)} className={`text-xl transition ${showSearch ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>🔎</button>
          <button
  onClick={() => setScreen('trending')}
  className={`text-xl transition ${screen === 'trending' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
>
  🔥
</button>
<button
  onClick={() => setScreen('activity')}
  className={`text-xl transition ${screen === 'activity' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
>
  🔔
</button>
          <button onClick={() => followedClusters.size > 0 ? setScreen('myClusters') : setScreen('explore')} className={`text-xl transition ${screen === 'myClusters' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>⭐</button>
          <button onClick={() => setScreen('createPost')} className={`text-xl transition ${screen === 'createPost' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>➕</button>
          <button onClick={() => setScreen('profile')} className={`text-xl transition ${screen === 'profile' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>👤</button>
        </div>
      </div>
    )
  }
  if (screen === 'clusterProfile' && viewingCluster) {
    const clusterPosts = sampleCreators.filter(c => c.clusterId === viewingCluster.id)
    const isFollowed = clusterFollowers[viewingCluster.id]?.has(username) || false
    const followerCount = clusterFollowers[viewingCluster.id]?.size || 0
  
    return (
      <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-slate-50 to-slate-100 text-gray-900 pb-20">
        <div className="max-w-2xl mx-auto p-4">
          <button onClick={() => { setViewingCluster(null); setScreen('explore') }} className="mb-6 text-sm text-gray-600 hover:text-gray-900">
            ← back
          </button>
          <div className="mb-8">
            <div className={`h-24 w-24 rounded-full ${viewingCluster.color} mb-4 border-4 border-gray-400 flex items-center justify-center text-4xl`}>
              {viewingCluster.category[0]}
            </div>
            <h2 className="text-3xl font-bold mb-1">{viewingCluster.name}</h2>
            <p className="text-gray-600 text-sm mb-4">{viewingCluster.vibe}</p>
            <p className="text-xs text-gray-500 mb-6">Category: {viewingCluster.category}</p>
          </div>
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-white rounded-lg p-4 text-center border border-gray-300 shadow-sm">
              <div className="font-bold text-lg">{followerCount}</div>
              <div className="text-xs text-gray-600 mt-1">followers</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center border border-gray-300 shadow-sm">
              <div className="font-bold text-lg">{clusterPosts.length}</div>
              <div className="text-xs text-gray-600 mt-1">posts</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center border border-gray-300 shadow-sm">
              <div className="font-bold text-lg">{followedClusters.has(viewingCluster.id) ? '⭐' : '☆'}</div>
              <div className="text-xs text-gray-600 mt-1">saved</div>
            </div>
          </div>
          <button
            onClick={() => toggleClusterFollow(viewingCluster.id)}
            className={`w-full py-3 rounded-lg font-semibold text-sm transition shadow-sm mb-8 ${
              isFollowed
                ? 'bg-gray-300 text-gray-900 hover:bg-gray-400'
                : 'bg-gray-800 text-white hover:bg-gray-700'
            }`}
            
          >
            {isFollowed ? 'Following' : 'Follow'}
          </button>
  
          <h3 className="font-bold text-lg mb-4">Posts from {viewingCluster.name}</h3>
          <div className="space-y-4">
            {clusterPosts.map(post => {
              const imageContent = getImageContent(post.id)
              return (
                <div key={post.id} className="bg-white rounded-2xl p-5 border border-gray-200 shadow-md hover:shadow-lg transition-shadow">
                  <div
                    className="flex items-center gap-3 mb-3 cursor-pointer"
                    onClick={() => { setSelectedCreator(post); setScreen('creatorProfile') }}
                  >
                    <div className="text-2xl">{post.avatar}</div>
                    <div className="flex-1">
                      <div className="font-semibold text-sm text-gray-900">{post.name}</div>
                      <div className="text-xs text-gray-600">{post.handle}</div>
                    </div>
                  </div>
                  <p className="text-sm mb-3 text-gray-800">{post.post}</p>
                  <div className={`${imageContent.color} rounded-lg aspect-square mb-3 flex items-center justify-center text-4xl`}>
                    {imageContent.pattern}
                  </div>
                  <div className="flex justify-between text-gray-600 text-xs">
                    <span>{post.engagement.likes} likes</span>
                    <span>{post.engagement.comments} comments</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
  
        <div style={{
  background: darkMode
    ? 'linear-gradient(to top, rgba(30, 41, 59, 0.8), rgba(30, 41, 59, 0.6))'
    : 'linear-gradient(to top, rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.6))',
  color: darkMode ? '#f1f5f9' : '#0f172a'
}} className="fixed bottom-0 left-0 right-0 backdrop-blur border-t border-gray-200/50 flex justify-around py-3 z-40 shadow-lg">
          <button onClick={() => setScreen('feed')} className={`text-xl transition ${screen === 'feed' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>🏠</button>
          <button onClick={() => setShowSearch(true)} className={`text-xl transition ${showSearch ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>🔎</button>
          <button
  onClick={() => setScreen('trending')}
  className={`text-xl transition ${screen === 'trending' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
>
  🔥
</button>
<button
  onClick={() => setScreen('activity')}
  className={`text-xl transition ${screen === 'activity' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
>
  🔔
</button>
          <button onClick={() => followedClusters.size > 0 ? setScreen('myClusters') : setScreen('explore')} className={`text-xl transition ${screen === 'myClusters' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>⭐</button>
          <button onClick={() => setScreen('createPost')} className={`text-xl transition ${screen === 'createPost' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>➕</button>
          <button onClick={() => setScreen('profile')} className={`text-xl transition ${screen === 'profile' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>👤</button>
        </div>
      </div>
    )
  }
  if (screen === 'creatorProfile' && selectedCreator) {
    const creatorPosts = sampleCreators.filter(c => c.id === selectedCreator.id)
    const isFollowed = followedUsers.has(selectedCreator.id)
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-slate-50 to-slate-100 text-gray-900 pb-20">
        <div className="max-w-2xl mx-auto p-4">
          <button onClick={() => setScreen('feed')} className="mb-6 text-sm text-gray-600 hover:text-gray-900">
            ← back
          </button>
          <div className="mb-8">
  <div className="text-6xl mb-4">{selectedCreator.avatar}</div>
  <h2 className="text-2xl font-bold mb-1">{selectedCreator.name}</h2>
  <p className="text-gray-600 text-sm mb-4">{selectedCreator.handle}</p>
  <p className="text-xs bg-white px-3 py-2 rounded-full inline-block mb-6 border border-gray-300">{selectedCreator.cluster}</p>
  {selectedCreator.bio && (
    <p className="text-sm text-gray-700 mb-6 bg-white px-4 py-3 rounded-lg border border-gray-300">{selectedCreator.bio}</p>
  )}
</div>
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-white rounded-lg p-4 text-center border border-gray-300 shadow-sm">
              <div className="font-bold text-lg">{(selectedCreator.engagement.likes / 1000).toFixed(1)}K</div>
              <div className="text-xs text-gray-600 mt-1">likes</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center border border-gray-300 shadow-sm">
              <div className="font-bold text-lg">{(selectedCreator.engagement.comments / 100).toFixed(0)}K</div>
              <div className="text-xs text-gray-600 mt-1">comments</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center border border-gray-300 shadow-sm">
              <div className="font-bold text-lg">{(selectedCreator.engagement.saves / 100).toFixed(0)}K</div>
              <div className="text-xs text-gray-600 mt-1">saved</div>
            </div>
          </div>
          <button
            onClick={() => toggleFollowUser(selectedCreator.id)}
            className={`w-full py-3 rounded-lg font-semibold text-sm transition shadow-sm mb-8 ${
              isFollowed
                ? 'bg-gray-300 text-gray-900 hover:bg-gray-400'
                : 'bg-gray-800 text-white hover:bg-gray-700'
            }`}
          >
            {isFollowed ? 'Following' : 'Follow'}
          </button>
          <button
  onClick={() => {
    const conversationKey = [username, selectedCreator.id].sort().join('-')
    setSelectedConversation({
      key: conversationKey,
      userId: selectedCreator.id,
      creator: selectedCreator,
      messages: conversations[conversationKey] || []
    })
    setScreen('messages')
  }}
  className="w-full bg-gray-800 text-white py-3 rounded-lg font-semibold text-sm hover:bg-gray-700 transition shadow-sm mb-8"
>
  Message
</button>
          
          
          <h3 className="font-bold text-lg mb-4">Posts</h3>
          <div className="space-y-4">
            {creatorPosts.map(post => {
              const imageContent = getImageContent(post.id)
              return (
                <div key={post.id} className="bg-white rounded-2xl p-5 border border-gray-200 shadow-md hover:shadow-lg transition-shadow">
                  <p className="text-sm mb-3 text-gray-800">{post.post}</p>
                  <div className={`${imageContent.color} rounded-lg aspect-square mb-3 flex items-center justify-center text-4xl`}>
                    {imageContent.pattern}
                  </div>
                  <div className="flex justify-between text-gray-600 text-xs">
                    <span>{post.engagement.likes} likes</span>
                    <span>{post.engagement.comments} comments</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
  
        <div style={{
  background: darkMode
    ? 'linear-gradient(to top, rgba(30, 41, 59, 0.8), rgba(30, 41, 59, 0.6))'
    : 'linear-gradient(to top, rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.6))',
  color: darkMode ? '#f1f5f9' : '#0f172a'
}} className="fixed bottom-0 left-0 right-0 backdrop-blur border-t border-gray-200/50 flex justify-around py-3 z-40 shadow-lg">
          <button
            onClick={() => setScreen('feed')}
            className={`text-xl transition ${screen === 'feed' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            🏠
          </button>
          <button
            onClick={() => setScreen('explore')}
            className={`text-xl transition ${screen === 'explore' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            🔍
          </button>
          <button
  onClick={() => setScreen('trending')}
  className={`text-xl transition ${screen === 'trending' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
>
  🔥
</button>
<button
  onClick={() => setScreen('activity')}
  className={`text-xl transition ${screen === 'activity' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
>
  🔔
</button>
          <button
            onClick={() => followedClusters.size > 0 ? setScreen('myClusters') : setScreen('explore')}
            className={`text-xl transition ${screen === 'myClusters' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            ⭐
          </button>
          <button
            onClick={() => setScreen('createPost')}
            className={`text-xl transition ${screen === 'createPost' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            ➕
          </button>
          <button
            onClick={() => setScreen('profile')}
            className={`text-xl transition ${screen === 'profile' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            👤
          </button>
        </div>
      </div>
    )
  }

  if (screen === 'postDetail' && viewingPost) {
    const imageContent = getImageContent(viewingPost.id)
    const comments = postComments[viewingPost.id] || []
    const isCommentExpanded = expandedComments === viewingPost.id
  
    return (
      <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-slate-50 to-slate-100 text-gray-900 pb-20">
        <div className="max-w-2xl mx-auto p-4">
          <button onClick={() => { setViewingPost(null); setScreen('profile') }} className="mb-6 text-sm text-gray-600 hover:text-gray-900">
            ← back
          </button>
  
          <div key={post.id} className="bg-white rounded-2xl p-5 border border-gray-200 shadow-md hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-4 cursor-pointer">
              <div className="text-3xl">{viewingPost.avatar}</div>
              <div className="flex-1">
                <div className="font-semibold text-sm text-gray-900">{viewingPost.name}</div>
                <div className="text-xs text-gray-600">{viewingPost.handle}</div>
              </div>
            </div>
  
            <p className="text-sm mb-4 leading-relaxed text-gray-800">{viewingPost.post}</p>
  
            <div className={`${imageContent.color} rounded-lg aspect-square mb-4 flex items-center justify-center text-6xl shadow-md`}>
              {imageContent.pattern}
            </div>
  
            <div className="flex justify-between text-gray-600 text-xs mb-3">
              <span>{viewingPost.engagement.likes} likes</span>
              <span>{viewingPost.engagement.comments + comments.length} comments</span>
            </div>
  
            <div className="flex justify-between text-gray-600 mb-4">
              <button 
                onClick={() => toggleLike(viewingPost.id)} 
                className="text-lg hover:scale-110 transition active:scale-150"
              >
                {likedPosts.has(viewingPost.id) ? '❤️' : '🤍'}
              </button>
              <button onClick={() => toggleComments(viewingPost.id)} className="text-lg hover:scale-110 transition">💬</button>
              <button className="text-lg hover:scale-110 transition">✈️</button>
              <button onClick={() => toggleSavePost(viewingPost.id)} className="text-lg hover:scale-110 transition">
                {savedPosts.has(viewingPost.id) ? '📌' : '🔖'}
              </button>
              {viewingPost.id.startsWith('user-') && (
                <div className="flex gap-2">
                  <button onClick={() => { setEditingPostId(viewingPost.id); setEditingPostText(viewingPost.post) }} className="text-lg hover:scale-110 transition">✏️</button>
                  <button onClick={() => { setUserPosts(userPosts.filter(p => p.id !== viewingPost.id)); setViewingPost(null); setScreen('profile') }} className="text-lg hover:scale-110 transition">🗑️</button>
                </div>
              )}
            </div>
  
            {isCommentExpanded && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="space-y-3 mb-4">
                  {comments.map(comment => (
                    <div key={comment.id} className="flex gap-2 text-sm">
                      <div className="text-lg flex-shrink-0">{comment.avatar}</div>
                      <div className="flex-1">
                        <p className="text-xs text-gray-600">{comment.author} • {comment.timestamp}</p>
                        <p className="text-gray-800">{comment.text}</p>
                        <p className="text-xs text-gray-500 mt-1">{comment.likes} likes</p>
                      </div>
                    </div>
                  ))}
                </div>
  
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Add a comment..."
                    value={newComment[viewingPost.id] || ''}
                    onChange={(e) => setNewComment({ ...newComment, [viewingPost.id]: e.target.value })}
                    onKeyPress={(e) => { if (e.key === 'Enter') addComment(viewingPost.id) }}
                    className="flex-1 bg-white border border-gray-300 text-gray-900 px-3 py-2 rounded-lg text-xs focus:border-gray-600 focus:outline-none shadow-sm"
                  />
                  <button
                    onClick={() => addComment(viewingPost.id)}
                    className="bg-gray-800 hover:bg-gray-700 text-white px-3 py-2 rounded-lg text-xs font-semibold transition shadow-sm"
                  >
                    post
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
  
        <div style={{
  background: darkMode
    ? 'linear-gradient(to top, rgba(30, 41, 59, 0.8), rgba(30, 41, 59, 0.6))'
    : 'linear-gradient(to top, rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.6))',
  color: darkMode ? '#f1f5f9' : '#0f172a'
}} className="fixed bottom-0 left-0 right-0 backdrop-blur border-t border-gray-200/50 flex justify-around py-3 z-40 shadow-lg">
          <button onClick={() => setScreen('feed')} className={`text-xl transition ${screen === 'feed' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>🏠</button>
          <button onClick={() => setScreen('explore')} className={`text-xl transition ${screen === 'explore' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>🔍</button>
          <button onClick={() => setScreen('trending')} className={`text-xl transition ${screen === 'trending' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>🔥</button>
          <button onClick={() => followedClusters.size > 0 ? setScreen('myClusters') : setScreen('explore')} className={`text-xl transition ${screen === 'myClusters' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>⭐</button>
          <button onClick={() => setScreen('activity')} className={`text-xl transition ${screen === 'activity' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>🔔</button>
          <button onClick={() => setScreen('createPost')} className={`text-xl transition ${screen === 'createPost' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>➕</button>
          <button onClick={() => setScreen('profile')} className={`text-xl transition ${screen === 'profile' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>👤</button>
        </div>
      </div>
    )
  }
  if (screen === 'activity') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-slate-50 to-slate-100 text-gray-900 pb-20">
        <div className="sticky top-0 z-50 bg-gradient-to-t from-white/80 to-white/60 backdrop-blur border-b border-gray-200/50 py-4 px-4 shadow-sm">
          <div className="max-w-2xl mx-auto">
            <h1 className="font-bold text-lg">activity 🔔</h1>
          </div>
          <p className="text-xs text-gray-600 max-w-2xl mx-auto mt-1">{activityFeed.length} activities</p>
        </div>
  
        <div className="max-w-2xl mx-auto p-4">
          {activityFeed.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-sm">no activity yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {activityFeed.map(activity => (
                <div key={activity.id} className="bg-white rounded-2xl p-5 border border-gray-200 shadow-md hover:shadow-lg transition-shadow">
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">
                      {activity.type === 'like' ? '❤️' : activity.type === 'comment' ? '💬' : '⭐'}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">
                        <span className="font-semibold">{activity.user}</span> {activity.type === 'like' ? 'liked' : activity.type === 'comment' ? 'commented on' : 'followed'} your {activity.type === 'follow' ? 'profile' : 'post'}
                      </p>
                      <p className="text-xs text-gray-600">{activity.timestamp}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
  
        <div style={{
  background: darkMode
    ? 'linear-gradient(to top, rgba(30, 41, 59, 0.8), rgba(30, 41, 59, 0.6))'
    : 'linear-gradient(to top, rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.6))',
  color: darkMode ? '#f1f5f9' : '#0f172a'
}} className="fixed bottom-0 left-0 right-0 backdrop-blur border-t border-gray-200/50 flex justify-around py-3 z-40 shadow-lg">
          <button onClick={() => setScreen('feed')} className={`text-xl transition ${screen === 'feed' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>🏠</button>
          <button onClick={() => setScreen('explore')} className={`text-xl transition ${screen === 'explore' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>🔍</button>
          <button onClick={() => setScreen('trending')} className={`text-xl transition ${screen === 'trending' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>🔥</button>
          <button
  onClick={() => setScreen('activity')}
  className={`text-xl transition ${screen === 'activity' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
>
  🔔
</button>
          <button onClick={() => followedClusters.size > 0 ? setScreen('myClusters') : setScreen('explore')} className={`text-xl transition ${screen === 'myClusters' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>⭐</button>
          <button onClick={() => setScreen('activity')} className={`text-xl transition ${screen === 'activity' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>🔔</button>
          <button onClick={() => setScreen('createPost')} className={`text-xl transition ${screen === 'createPost' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>➕</button>
          <button onClick={() => setScreen('profile')} className={`text-xl transition ${screen === 'profile' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}>👤</button>
        </div>
      </div>
    )
  }
  if (screen === 'createPost') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-slate-50 to-slate-100 text-gray-900 pb-20">
        <div className="max-w-2xl mx-auto p-4">
          <div className="flex items-center justify-between mb-6">
            <button onClick={() => setScreen('feed')} className="text-sm text-gray-600 hover:text-gray-900">
              ← cancel
            </button>
            <h1 className="font-bold text-sm">new post</h1>
            <button
              onClick={handleSharePost}
              className="text-sm font-semibold text-white bg-gray-800 px-4 py-1.5 rounded-full hover:bg-gray-700 shadow-sm"
            >
              share
            </button>
          </div>

          <div className="bg-white rounded-xl p-4 mb-4 min-h-40 flex items-start gap-3 border border-gray-300 shadow-sm">
            <div className="text-2xl">👤</div>
            <textarea
              placeholder="what's on your mind..."
              value={newPostCaption}
              onChange={(e) => setNewPostCaption(e.target.value)}
              className="bg-transparent text-gray-900 text-sm flex-1 outline-none resize-none min-h-32 placeholder-gray-500"
            />
          </div>

          <div className="bg-white rounded-xl p-4 mb-4 flex items-center gap-3 cursor-pointer hover:bg-gray-50 border border-gray-300 shadow-sm">
            <span className="text-2xl">🖼️</span>
            <span className="text-sm text-gray-600">add a photo or video</span>
          </div>

          <div className="bg-white rounded-xl p-4 border border-gray-300 shadow-sm">
  <label className="text-sm text-gray-600 block mb-2">post to cluster</label>
  <select
    onChange={(e) => {
      const selected = ALL_CLUSTERS.find(c => c.id === e.target.value)
      setExploreCluster(selected || null)
    }}
    className="w-full bg-white border border-gray-300 text-gray-900 px-3 py-2 rounded-lg text-sm focus:border-gray-600 focus:outline-none"
  >
    <option value="">choose a cluster...</option>
    {ALL_CLUSTERS.map(cluster => (
      <option key={cluster.id} value={cluster.id}>{cluster.name}</option>
    ))}
  </select>
  {exploreCluster && (
    <p className="text-xs text-gray-600 mt-2">posting to: {exploreCluster.name}</p>
  )}
</div>
        </div>

        <div style={{
  background: darkMode
    ? 'linear-gradient(to top, rgba(30, 41, 59, 0.8), rgba(30, 41, 59, 0.6))'
    : 'linear-gradient(to top, rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.6))',
  color: darkMode ? '#f1f5f9' : '#0f172a'
}} className="fixed bottom-0 left-0 right-0 backdrop-blur border-t border-gray-200/50 flex justify-around py-3 z-40 shadow-lg">
          <button
            onClick={() => setScreen('feed')}
            className={`text-xl transition ${screen === 'feed' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            🏠
          </button>
          <button
            onClick={() => setScreen('explore')}
            className={`text-xl transition ${screen === 'explore' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            🔍
          </button>
          <button
  onClick={() => setScreen('trending')}
  className={`text-xl transition ${screen === 'trending' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
>
  🔥
</button>
<button
  onClick={() => setScreen('activity')}
  className={`text-xl transition ${screen === 'activity' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
>
  🔔
</button>
          <button
            onClick={() => followedClusters.size > 0 ? setScreen('myClusters') : setScreen('explore')}
            className={`text-xl transition ${screen === 'myClusters' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            ⭐
          </button>
          <button
            onClick={() => setScreen('createPost')}
            className={`text-xl transition ${screen === 'createPost' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            ➕
          </button>
          <button
            onClick={() => setScreen('profile')}
            className={`text-xl transition ${screen === 'profile' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            👤
          </button>
        </div>
      </div>
    )
  }

  return null
}