
export enum UserRole {
  CREATOR = 'Creator',
  JUDGE = 'Judge',
  AUDIENCE = 'Audience',
  ADMIN = 'Admin'
}

export enum FilmCategory {
  SELECTION = 'Selection',
  PREMIERE = 'Premiere',
  CONTEST = 'Contest'
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  text: string;
  date: string;
}

export interface User {
  id: string;
  name: string;
  bio: string;
  role: UserRole;
  gender?: string;
  principal: string; // Simulated Internet Identity principal
  avatarUrl?: string;
}

export interface Film {
  id: string;
  creatorId: string;
  title: string;
  description: string;
  youtubeUrl: string;
  thumbnailUrl: string;
  uploadDate: string;
  status?: string;
  category: FilmCategory;
  genre: string;
  score?: number;
  votes: number;
  ratingCount: number;
  isContestActive?: boolean; // Controls if voting is allowed
  comments: Comment[];
  isAiGenerated?: boolean;
}

export interface Competition {
  id: string;
  name: string;
  description: string;
  prize: string;
  entryFee: number;
  endsAt: string;
}

export interface PaymentRecord {
  id: string;
  userId: string;
  amount: number;
  type: 'festival' | 'competition' | 'premiere';
  date: string;
}
