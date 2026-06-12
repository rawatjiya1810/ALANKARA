export interface Vendor {
  id: string;
  name: string;
  category: string;
  rating: number;
  reviewsCount: number;
  location: string;
  price: number;
  experience: string;
  verified: boolean;
  featured: boolean;
  homeService: boolean;
  image: string;
  portfolio: string[];
  bio: string;
  phone: string;
  email: string;
  availability: string[];
}

export interface UserProfile {
  name: string;
  email: string;
  weddingDate: string;
  weddingVenue: string;
  budget: number;
  beautyPreference: string;
  skinType: string;
  completedChecklist: string[];
}

export interface Booking {
  id: string; // Booking ID e.g. ALK-8371
  vendorId: string;
  vendorName: string;
  vendorCategory: string;
  date: string;
  slot: string;
  price: number;
  paymentType: "advance" | "full";
  paidAmount: number;
  paymentStatus: "Pending" | "Advance Paid" | "Fully Paid";
  status: "Confirmed" | "Pending" | "Completed";
  createdAt: string;
}

export interface BudgetItem {
  id: string;
  category: string;
  allocated: number;
  spent: number;
  notes: string;
}

export interface InspirationItem {
  id: string;
  title: string;
  image: string;
  category: "Makeup" | "Hairstyle" | "Mehendi" | "Overall";
  likes: number;
}

export interface Review {
  id: string;
  vendorId: string;
  userName: string;
  rating: number;
  date: string;
  comment: string;
  photos?: string[];
  verified: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  summary: string;
  category: string;
  readTime: string;
  image: string;
  date: string;
}

export interface Complaint {
  id: string;
  userName: string;
  vendorName: string;
  subject: string;
  status: "Open" | "Resolved";
  date: string;
}
