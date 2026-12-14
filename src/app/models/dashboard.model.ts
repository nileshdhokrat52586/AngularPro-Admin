export interface DashboardStats {
  totalUsers: number;
  totalPosts: number;
  totalLikes: number;
  totalViews: number;
}

export interface DashboardUser {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  image: string;
}

export interface DashboardPost {
  id: number;
  title: string;
  body: string;
  reactions: {
    likes: number;
    dislikes: number;
  };
  views: number;
  userId: number;
}

export interface DashboardUserResponse {
  users: DashboardUser[];
  total: number;
  skip: number;
  limit: number;
}

export interface DashboardPostsResponse {
  posts: DashboardPost[];
  total: number;
  limit: number;
  skip: number;
}
