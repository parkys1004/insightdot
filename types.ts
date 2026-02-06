export enum ContentType {
  VIDEO = 'VIDEO',
  ARTICLE = 'ARTICLE',
  RESOURCE = 'RESOURCE',
  COMMUNITY = 'COMMUNITY'
}

export interface Author {
  name: string;
  avatar: string;
}

export interface ContentItem {
  id: string;
  type: ContentType;
  title: string;
  description: string;
  thumbnail: string;
  author: Author;
  date: string;
  // Specific fields based on type
  duration?: string; // For Video
  readTime?: string; // For Article
  price?: 'Free' | 'Paid'; // For Resource
  downloadCount?: number; // For Resource
  commentCount?: number; // For Community
  tags: string[];
  url: string;
}

export interface NavItem {
  label: string;
  path: string;
}
