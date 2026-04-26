// Backend DTO mirror types - exact shapes returned by BridgeApi

export interface PaginatedResponse<T> {
  items: T[];
  page: number;
  size: number;
  totalCount: number;
  totalPages: number;
  hasPrevious: boolean;
  hasNext: boolean;
}

/** Backend paginated query response'larının Data wrapper'ı */
export interface ApiPaginatedWrapper<T> {
  data: PaginatedResponse<T>;
}

export interface BackendPostDto {
  id: string;
  userId: string;
  content: string | null;
  imageUrl: string | null;
  likeCount: number;
  commentCount: number;
  createdAt: string;
}

export interface BackendPostCommentDto {
  id: string;
  postId: string;
  userId: string;
  commentText: string;
  createdAt: string;
}

export interface BackendUserDto {
  id: string;
  username: string;
  email: string;
  role: number; // 0=Founder, 1=Investor, 2=Talent, 3=Admin
  createdAt: string;
}

export interface BackendUserProfileDto {
  id: string;
  userId: string;
  name: string | null;
  surname: string | null;
  title: string | null;
  bio: string | null;
  location: string | null;
  profileImage: string | null;
  phoneNumber: string | null;
  linkedInUrl: string | null;
  gitHubUrl: string | null;
  websiteUrl: string | null;
  createdAt: string;
}

export interface BackendConnectionDto {
  id: string;
  senderId: string;
  receiverId: string;
  intentId: string;
  note: string | null;
  status: number; // 0=Pending, 1=Accepted, 2=Rejected
  createdAt: string;
}

export interface BackendMessageDto {
  id: string;
  connectionId: string;
  senderId: string;
  content: string;
  isRead: boolean;
  createdAt: string;
}

export interface BackendIntentDto {
  id: string;
  title: string;
  description: string | null;
  isActive: boolean;
}

export interface BackendFileDto {
  id: string;
  originalFileName: string;
  storedFileName: string;
  url: string;
  contentType: string;
  size: number;
  category: number; // 0=ProfileImage, 1=PostImage, 2=Document
  uploadedByUserId: string;
  createdAt: string;
}

export interface BackendFollowDto {
  followerId: string;
  followingId: string;
}
