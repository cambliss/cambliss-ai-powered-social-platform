import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  author: string;
  source: string;
  publishedAt: string;
  category: string;
  credibilityScore: number;
  readTime: number;
  imageUrl?: string;
  isAIGenerated?: boolean;
  tags: string[];
  likes: number;
  shares: number;
  comments: number;
}

export interface SocialPost {
  id: string;
  author: {
    name: string;
    avatar: string;
    role: 'journalist' | 'citizen_reporter';
    isVerified: boolean;
  };
  content: string;
  type: 'text' | 'image' | 'video' | 'document';
  mediaUrl?: string;
  timestamp: string;
  likes: number;
  reposts: number;
  comments: number;
  tags: string[];
  isEncrypted?: boolean;
}

interface NewsContextType {
  articles: NewsArticle[];
  socialPosts: SocialPost[];
  addSocialPost: (post: Omit<SocialPost, 'id' | 'timestamp' | 'likes' | 'reposts' | 'comments'>) => void;
  likeArticle: (articleId: string) => void;
  likeSocialPost: (postId: string) => void;
}

const NewsContext = createContext<NewsContextType | undefined>(undefined);

const mockArticles: NewsArticle[] = [
  {
    id: '1',
    title: 'Global Climate Summit Reaches Historic Agreement',
    summary: 'World leaders agree on ambitious carbon reduction targets for 2030, marking a significant step in climate action.',
    content: 'In a landmark decision that could reshape global environmental policy, leaders from 195 nations have reached a consensus on new carbon reduction targets...',
    author: 'Dr. Sarah Martinez',
    source: 'Environmental News Network',
    publishedAt: '2025-01-15T08:00:00Z',
    category: 'Environment',
    credibilityScore: 95,
    readTime: 4,
    imageUrl: 'https://images.pexels.com/photos/2559941/pexels-photo-2559941.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&fit=crop',
    tags: ['climate', 'environment', 'global', 'policy'],
    likes: 234,
    shares: 89,
    comments: 45
  },
  {
    id: '2',
    title: 'Revolutionary AI System Detects Early Cancer Signs',
    summary: 'New machine learning algorithm shows 98% accuracy in identifying early-stage cancer from routine blood tests.',
    content: 'Researchers at leading medical institutions have developed an AI system that can detect cancer biomarkers with unprecedented accuracy...',
    author: 'Dr. Michael Chen',
    source: 'Medical Research Today',
    publishedAt: '2025-01-15T06:30:00Z',
    category: 'Health',
    credibilityScore: 92,
    readTime: 6,
    imageUrl: 'https://images.pexels.com/photos/3825529/pexels-photo-3825529.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&fit=crop',
    tags: ['ai', 'health', 'cancer', 'research'],
    likes: 567,
    shares: 203,
    comments: 78
  },
  {
    id: '3',
    title: 'Economic Markets Show Resilience Amid Global Uncertainty',
    summary: 'Despite geopolitical tensions, major indices maintain stability as investors focus on emerging technologies.',
    content: 'Financial markets worldwide have demonstrated remarkable stability this quarter, with technology and renewable energy sectors leading growth...',
    author: 'Emma Thompson',
    source: 'Financial Tribune',
    publishedAt: '2025-01-15T05:00:00Z',
    category: 'Business',
    credibilityScore: 88,
    readTime: 5,
    imageUrl: 'https://images.pexels.com/photos/518543/pexels-photo-518543.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&fit=crop',
    tags: ['finance', 'markets', 'technology', 'economy'],
    likes: 345,
    shares: 124,
    comments: 67
  }
];

const mockSocialPosts: SocialPost[] = [
  {
    id: '1',
    author: {
      name: 'Alex Rivera',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      role: 'journalist',
      isVerified: true
    },
    content: 'Breaking: Just witnessed unprecedented flooding in downtown area. Local authorities are coordinating evacuations. Will be sharing live updates and photos from the scene. #FloodAlert #BreakingNews',
    type: 'text',
    timestamp: '2025-01-15T09:30:00Z',
    likes: 127,
    reposts: 43,
    comments: 28,
    tags: ['breaking', 'flood', 'emergency']
  },
  {
    id: '2',
    author: {
      name: 'Maria Santos',
      avatar: 'https://images.pexels.com/photos/2381069/pexels-photo-2381069.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      role: 'citizen_reporter',
      isVerified: false
    },
    content: 'Local community garden project completed! 🌱 This grassroots initiative has transformed an abandoned lot into a thriving space where neighbors grow food together. The impact on food security has been remarkable.',
    type: 'image',
    mediaUrl: 'https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
    timestamp: '2025-01-15T08:45:00Z',
    likes: 89,
    reposts: 22,
    comments: 15,
    tags: ['community', 'sustainability', 'local']
  }
];

export function NewsProvider({ children }: { children: ReactNode }) {
  const [articles, setArticles] = useState<NewsArticle[]>(mockArticles);
  const [socialPosts, setSocialPosts] = useState<SocialPost[]>(mockSocialPosts);

  const addSocialPost = (postData: Omit<SocialPost, 'id' | 'timestamp' | 'likes' | 'reposts' | 'comments'>) => {
    const newPost: SocialPost = {
      ...postData,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      likes: 0,
      reposts: 0,
      comments: 0
    };
    setSocialPosts([newPost, ...socialPosts]);
  };

  const likeArticle = (articleId: string) => {
    setArticles(articles.map(article => 
      article.id === articleId 
        ? { ...article, likes: article.likes + 1 }
        : article
    ));
  };

  const likeSocialPost = (postId: string) => {
    setSocialPosts(socialPosts.map(post => 
      post.id === postId 
        ? { ...post, likes: post.likes + 1 }
        : post
    ));
  };

  return (
    <NewsContext.Provider value={{ 
      articles, 
      socialPosts, 
      addSocialPost, 
      likeArticle, 
      likeSocialPost 
    }}>
      {children}
    </NewsContext.Provider>
  );
}

export function useNews() {
  const context = useContext(NewsContext);
  if (!context) {
    throw new Error('useNews must be used within a NewsProvider');
  }
  return context;
}