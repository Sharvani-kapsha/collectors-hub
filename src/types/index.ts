export interface Product {
  id: number;
  title: string;
  category: string;
  condition: string;
  price: number;
  seller: string;
  location: string;
  image: string;
  dateAdded: string;
  estimatedValue: number;
}

export interface CommunityPost {
  id: number;
  user: string;
  avatar: string;
  productTitle: string;
  category: string;
  image: string;
  caption: string;
  likes: number;
  comments: number;
  saved: boolean;
}