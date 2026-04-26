export interface User {
  id: string;
  name: string;
  title: string;
  avatar: string | null;
  connections: number;
  profileViews: number;
}

export interface UserProfile {
  id: string;
  userId: string;
  name: string;
  surname: string;
  title: string;
  bio: string;
  location: string;
  profileImage: string | null;
  phoneNumber?: string;
  linkedInUrl?: string;
  gitHubUrl?: string;
  websiteUrl?: string;
  role: "founder" | "investor" | "talent";
  intents: string[];
  connections: number;
  profileViews: number;
}

export interface Group {
  id: string;
  initials: string;
  name: string;
  color: string;
}

export interface Post {
  id: string;
  author: {
    id: string;
    name: string;
    title: string;
    avatar: string | null;
  };
  content: string;
  matchPercentage?: number;
  matchReasons?: string[];
  image?: string;
  likes: number;
  comments: number;
  shares: number;
  timeAgo: string;
  action: "connect" | "message";
}

export interface Match {
  id: string;
  matchPercentage: number;
  trustScore: number;
  name: string;
  title: string;
  avatar: string | null;
  reasons: string[];
}

export interface Company {
  id: string;
  name: string;
  description: string;
  logoIcon: string;
  logoBg: string;
  tags: CompanyTag[];
  upvotes: number;
}

export interface CompanyTag {
  label: string;
  variant: "orange" | "teal" | "purple" | "blue" | "green" | "gray";
}

export interface SuggestedUser {
  id: string;
  name: string;
  title: string;
  avatar: string | null;
}

export interface TrendItem {
  tag: string;
  shareCount: string;
}

export interface EcoTrend {
  category: string;
  title: string;
  engagement: string;
}

export interface DayTrend {
  category: string;
  title: string;
  engagement: string;
}

export interface SidebarNavItem {
  label: string;
  icon: string;
  href: string;
  isActive?: boolean;
}

// Network / Agim types
export type ConnectionRole = "entrepreneur" | "investor" | "professional";

export interface Connection {
  id: string;
  userId: string;
  name: string;
  title: string;
  avatar: string | null;
  role: ConnectionRole;
  mutualConnections: number;
  lastActive: string;
  isOnline: boolean;
  connectedSince: string;
}

export interface ConnectionRequest {
  id: string;
  senderId: string;
  name: string;
  title: string;
  avatar: string | null;
  mutualConnections: number;
  mutualNames: string[];
  timeAgo: string;
  message?: string;
}

export interface NetworkStats {
  totalConnections: number;
  newRequestsThisWeek: number;
  profileViewsTrend: number;
  profileViewsCount: number;
}

// Messages types
export interface Message {
  id: string;
  senderId: string;
  content: string;
  timestamp: string;
  date: string;
  isRead: boolean;
}

export interface Conversation {
  id: string;
  participant: {
    id: string;
    name: string;
    title: string;
    avatar: string | null;
  };
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  matchPercentage?: number;
  messages: Message[];
}
