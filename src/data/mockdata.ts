import type { Product, CommunityPost } from "../types";

export const products: Product[] = [
  {
    id: 1,
    title: "Vintage Pokémon Charizard Card",
    category: "Trading Cards",
    condition: "Excellent",
    price: 185,
    seller: "Alex Collects",
    location: "Hyderabad, India",
    image:
      "https://images.unsplash.com/photo-1613771404784-3a5686aa2be3?auto=format&fit=crop&w=600&q=80",
    dateAdded: "2026-08-10",
    estimatedValue: 220,
  },
  {
    id: 2,
    title: "Classic Die-Cast Mustang",
    category: "Die-Cast",
    condition: "Like New",
    price: 95,
    seller: "Collector Sam",
    location: "Mumbai, India",
    image:
      "https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?auto=format&fit=crop&w=800&q=80",
    dateAdded: "2026-08-09",
    estimatedValue: 120,
  },
  {
    id: 3,
    title: "Limited Edition Space Figure",
    category: "Figures",
    condition: "New",
    price: 140,
    seller: "Nerd Vault",
    location: "Bengaluru, India",
    image:
      "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=800&q=80",
    dateAdded: "2026-08-08",
    estimatedValue: 165,
  },
  {
    id: 4,
    title: "Vintage Film Camera",
    category: "Vintage",
    condition: "Good",
    price: 275,
    seller: "Retro Finds",
    location: "Chennai, India",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80",
    dateAdded: "2026-08-07",
    estimatedValue: 300,
  },
  {
    id: 5,
    title: "Rare Basketball Trading Card",
    category: "Trading Cards",
    condition: "Excellent",
    price: 320,
    seller: "Sports Vault",
    location: "Delhi, India",
    image:
      "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80",
    dateAdded: "2026-08-06",
    estimatedValue: 390,
  },
  {
    id: 6,
    title: "Classic Robot Action Figure",
    category: "Figures",
    condition: "Good",
    price: 75,
    seller: "Toy Hunter",
    location: "Pune, India",
    image:
      "https://images.unsplash.com/photo-1608889825103-eb5ed706fc64?auto=format&fit=crop&w=800&q=80",
    dateAdded: "2026-08-05",
    estimatedValue: 100,
  },
  {
    id: 7,
    title: "Retro Gaming Console",
    category: "Gaming",
    condition: "Good",
    price: 210,
    seller: "Pixel Collector",
    location: "Kolkata, India",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80",
    dateAdded: "2026-08-04",
    estimatedValue: 250,
  },
  {
    id: 8,
    title: "Limited Edition Comic Book",
    category: "Comics",
    condition: "Excellent",
    price: 125,
    seller: "Comic Corner",
    location: "Kochi, India",
    image:
      "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?auto=format&fit=crop&w=800&q=80",
    dateAdded: "2026-08-03",
    estimatedValue: 175,
  },
];

export const community: CommunityPost[] = [
  {
    id: 1,
    user: "Maya Collects",
    avatar: "https://i.pravatar.cc/150?img=47",
    productTitle: "My Vintage Card Collection",
    category: "Trading Cards",
    image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=600&q=80",
    caption:
      "Finally completed my vintage card collection! This one has been a dream for years.",
    likes: 248,
    comments: 32,
    saved: false,
  },
  {
    id: 2,
    user: "Retro Hunter",
    avatar: "https://i.pravatar.cc/150?img=12",
    productTitle: "Found This Amazing Camera",
    category: "Vintage",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80",
    caption:
      "Found this beautiful vintage camera at a local collector's market today.",
    likes: 186,
    comments: 21,
    saved: false,
  },
  {
    id: 3,
    user: "Toy Vault",
    avatar: "https://i.pravatar.cc/150?img=33",
    productTitle: "My Favorite Figure",
    category: "Figures",
    image:
      "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=800&q=80",
    caption:
      "One of my favorite pieces in the collection. What do you think?",
    likes: 321,
    comments: 45,
    saved: false,
  },
  {
    id: 4,
    user: "Pixel World",
    avatar: "https://i.pravatar.cc/150?img=15",
    productTitle: "Retro Gaming Setup",
    category: "Gaming",
    image:
      "https://images.unsplash.com/photo-1592840062661-5a1a6d4e6a5a?auto=format&fit=crop&w=800&q=80",
    caption:
      "A little throwback to the gaming setup I grew up with.",
    likes: 412,
    comments: 58,
    saved: false,
  },
];
export const communityPosts: CommunityPost[] = [
  {
    id: 1,
    user: "Maya Collects",
    avatar: "https://i.pravatar.cc/150?img=47",
    productTitle: "My Vintage Card Collection",
    category: "Trading Cards",
    // CHANGE THIS LINE:
    image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=600&q=80",
    caption: "Finally completed my vintage card collection! This one has been a dream for years.",
    likes: 248,
    comments: 32,
    saved: false,
  },
  {
    id: 2,
    user: "Retro Hunter",
    avatar: "https://i.pravatar.cc/150?img=12",
    productTitle: "Found This Amazing Camera",
    category: "Vintage",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80",
    caption:
      "Found this beautiful vintage camera at a local collector's market today.",
    likes: 186,
    comments: 21,
    saved: false,
  },
  {
    id: 3,
    user: "Toy Vault",
    avatar: "https://i.pravatar.cc/150?img=33",
    productTitle: "My Favorite Figure",
    category: "Figures",
    image:
      "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=800&q=80",
    caption:
      "One of my favorite pieces in the collection. What do you think?",
    likes: 321,
    comments: 45,
    saved: false,
  },
  {
    id: 4,
    user: "Pixel World",
    avatar: "https://i.pravatar.cc/150?img=15",
    productTitle: "Retro Gaming Setup",
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80",
    caption: "A little throwback to the gaming setup I grew up with.",
    likes: 412,
    comments: 58,
    saved: false,
  }
];