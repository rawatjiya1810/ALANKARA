import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Search, MapPin, IndianRupee, Heart, BadgeCheck, Bell, Sparkles, Filter,
  BookOpen, Star, Calendar, MessageSquare, ShieldAlert, BadgeInfo, CheckSquare,
  HelpCircle, CheckCircle2, ChevronRight, Phone, Send, Info, User, LogOut, Award, RefreshCw,
  Facebook, Twitter, Instagram
} from "lucide-react";
import AiAssistant from "./components/AiAssistant";
import VirtualLook from "./components/VirtualLook";
import BudgetPlanner from "./components/BudgetPlanner";
import PackagesComparison from "./components/PackagesComparison";
import InspirationGallery from "./components/InspirationGallery";
import AdminPanel from "./components/AdminPanel";
import AuthModal from "./components/AuthModal";
import BookingModal from "./components/BookingModal";
import { Vendor, UserProfile, Booking, Complaint, Review, BlogPost } from "./types";
import { EMBEDDED_LOGO, EMBEDDED_NAIL_ART } from "./assets/images/embeddedImages";

// Base Mock Vendors from Delhi NCR
const INITIAL_VENDORS: Vendor[] = [
  {
    id: "v1",
    name: "Meera Sakhrani Studio",
    category: "Bridal Makeup Artists",
    rating: 4.9,
    reviewsCount: 148,
    location: "South Delhi",
    price: 95000,
    experience: "12 Years",
    verified: true,
    featured: true,
    homeService: true,
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=800&auto=format&fit=crop",
    portfolio: [
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=600",
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=600",
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=600"
    ],
    bio: "Celebrity makeup artist specializing in high-definition royal heritage looks and contemporary subtle matte finishes.",
    phone: "+91 98102 34567",
    email: "meera.sakhrani@alankara.in",
    availability: ["2026-06-12", "2026-06-13", "2026-06-14", "2026-10-10", "2026-11-20", "2026-12-18", "2026-12-25"]
  },
  {
    id: "v2",
    name: "Ambika Pillai Luxury",
    category: "Bridal Makeup Artists",
    rating: 4.8,
    reviewsCount: 312,
    location: "Connaught Place",
    price: 75000,
    experience: "20 Years",
    verified: true,
    featured: true,
    homeService: true,
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=800&auto=format&fit=crop",
    portfolio: [
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=600",
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=600"
    ],
    bio: "Pioneering icon in the Indian bridal space, organizing bespoke contouring and traditional Red Saree look highlights.",
    phone: "+91 99990 12345",
    email: "ambika@alankara.in",
    availability: ["2026-06-15", "2026-06-16", "2026-10-25", "2026-11-15", "2026-11-20", "2026-12-12"]
  },
  {
    id: "v3",
    name: "Veena Nagda Boutique",
    category: "Mehendi Artists",
    rating: 4.9,
    reviewsCount: 220,
    location: "Greater Kailash",
    price: 35000,
    experience: "15 Years",
    verified: true,
    featured: true,
    homeService: true,
    image: "https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?q=80&w=800&auto=format&fit=crop",
    portfolio: [
      "https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?q=80&w=600",
      "https://images.unsplash.com/photo-1541256996761-85df2efaa164?q=80&w=600"
    ],
    bio: "India's premier Mehendi designer, renowned for complex architectural structures, Radha-Krishna narratives, and rich red stains.",
    phone: "+91 98111 55500",
    email: "veena.mehendi@alankara.in",
    availability: ["2026-06-12", "2026-06-13", "2026-06-18", "2026-11-22", "2026-12-25"]
  },
  {
    id: "v4",
    name: "Kritika Gill Minimalist",
    category: "Bridal Makeup Artists",
    rating: 4.7,
    reviewsCount: 88,
    location: "Vasant Vihar",
    price: 60000,
    experience: "8 Years",
    verified: true,
    featured: false,
    homeService: true,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=800&auto=format&fit=crop",
    portfolio: [
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=600"
    ],
    bio: "Specialist in the 'no-makeup' glass skin look, championing soft textures, dewy glows, and premium champagne accents.",
    phone: "+91 97112 88877",
    email: "kritika@alankara.in",
    availability: ["2026-06-12", "2026-06-15", "2026-06-20", "2026-12-18", "2026-12-19"]
  },
  {
    id: "v5",
    name: "Geetanjali Salon Elite",
    category: "Hair Stylists",
    rating: 4.6,
    reviewsCount: 410,
    location: "Saket",
    price: 25000,
    experience: "18 Years",
    verified: true,
    featured: false,
    homeService: false,
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=800&auto=format&fit=crop",
    portfolio: [
      "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=600",
      "https://images.unsplash.com/photo-1595853035070-59a39fe84de3?q=80&w=600"
    ],
    bio: "Delivering magnificent bridal buns, jasmine braids, soft hollywood curls, and luxury hair extensions under global standards.",
    phone: "+91 11 4160 1234",
    email: "saket@geetanjali.alankara.in",
    availability: ["2026-06-12", "2026-06-13", "2026-06-14", "2026-06-15", "2026-06-16"]
  },
  {
    id: "v6",
    name: "Nail Sutra Deluxe",
    category: "Nail Artists",
    rating: 4.8,
    reviewsCount: 74,
    location: "Greater Kailash",
    price: 12000,
    experience: "6 Years",
    verified: true,
    featured: false,
    homeService: true,
    image: EMBEDDED_NAIL_ART,
    portfolio: [
      EMBEDDED_NAIL_ART
    ],
    bio: "Luxury bridal nail enhancements, swarovski crystal embellishments, chrome rose gold matching gradients.",
    phone: "+91 99532 99911",
    email: "contact@nailsutra.in",
    availability: ["2026-06-12", "2026-06-14", "2026-06-20"]
  },
  {
    id: "v7",
    name: "Kaya Clinique Royale",
    category: "Skin Care Experts",
    rating: 4.5,
    reviewsCount: 190,
    location: "Vasant Vihar",
    price: 18000,
    experience: "11 Years",
    verified: true,
    featured: false,
    homeService: false,
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=800&auto=format&fit=crop",
    portfolio: [
      "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=600"
    ],
    bio: "Advanced dermatological facials, gold sheet whitening, and pre-bridal skin therapy custom tailored to wedding dates.",
    phone: "+91 11 4100 8822",
    email: "vasantvihar@kaya.in",
    availability: ["2026-06-12", "2026-06-13", "2026-06-15", "2026-06-17"]
  },
  {
    id: "v8",
    name: "Amatrra Spa & Wellness",
    category: "Bridal Spa Services",
    rating: 4.8,
    reviewsCount: 52,
    location: "Chanakyapuri",
    price: 30000,
    experience: "10 Years",
    verified: true,
    featured: true,
    homeService: false,
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop",
    portfolio: [
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=600"
    ],
    bio: "The ultimate Royal Ayurvedic bridal scrub (Ubtan), champagne rose milk baths, and sound healing meditation for bridal serenity.",
    phone: "+91 11 2611 1111",
    email: "relax@amatrraspa.in",
    availability: ["2026-06-12", "2026-06-13", "2026-06-14", "2026-06-16", "2026-11-20"]
  }
];

const INITIAL_REVIEWS: Review[] = [
  {
    id: "r1",
    vendorId: "v1",
    userName: "Shruti Aggarwal",
    rating: 5,
    date: "2026-05-18",
    comment: "Meera is absolute gold. The traditional crimson saree look was customized to perfection. Absolutely flawless skin texture with zero cakey weight!",
    verified: true
  },
  {
    id: "r2",
    vendorId: "v3",
    userName: "Nishtha Sen",
    rating: 5,
    date: "2026-06-02",
    comment: "Stunning detailed patterns that received compliments all night. Loved the customized Radha-Krishna motifs and gorgeous red henna stain.",
    verified: true
  }
];

const INITIAL_COMPLAINTS: Complaint[] = [
  {
    id: "c1",
    userName: "Kriti Malhotra",
    vendorName: "Geetanjali Salon Elite",
    subject: "Slight scheduling conflict over trial session hour",
    status: "Open",
    date: "2026-06-10"
  }
];

const BLOG_POSTS: BlogPost[] = [
  {
    id: "blog1",
    title: "The Royal Red Lip: Uncovering Traditional Indian Red Hues",
    summary: "How to match classic velvet reds with gold zari works without looking dated.",
    category: "Makeup Aesthetics",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=300",
    date: "June 2, 2026"
  },
  {
    id: "blog2",
    title: "Pre-Bridal Ayurvedic Hydration Cycles",
    summary: "The ultimate 6-month calendar routine for keeping skin luminescent and glowy.",
    category: "Skincare Secrets",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=300",
    date: "May 25, 2026"
  }
];

export default function App() {
  const [initLoading, setInitLoading] = useState(true);

  // States
  const [vendors, setVendors] = useState<Vendor[]>(INITIAL_VENDORS);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [complaints, setComplaints] = useState<Complaint[]>(INITIAL_COMPLAINTS);
  const [activeTab, setActiveTab] = useState<"marketplace" | "packages" | "inspiration" | "look" | "dashboard" | "admin">("marketplace");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiReasoning, setAiReasoning] = useState<string | null>(null);
  const [aiMatchedCount, setAiMatchedCount] = useState<number>(0);

  // Filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("All");
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [filterLocation, setFilterLocation] = useState<string>("All");
  const [filterBudget, setFilterBudget] = useState<number>(100000);
  const [filterPremium, setFilterPremium] = useState<boolean>(false);
  const [filterHomeService, setFilterHomeService] = useState<boolean>(false);
  const [selectedVendorForBooking, setSelectedVendorForBooking] = useState<Vendor | null>(null);

  // emergency booking state
  const [emergencyActive, setEmergencyActive] = useState(false);

  // Auth User Profile State
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem("alankara_profile");
    if (saved) return JSON.parse(saved);
    return {
      name: "Priyal Sharma",
      email: "priyal@gmail.com",
      weddingDate: "2026-11-20",
      weddingVenue: "The Leela Palace, Chanakyapuri",
      budget: 300000,
      beautyPreference: "Royal Heritage Glam",
      skinType: "Dry, Dewy Finish preferred",
      completedChecklist: ["Select Wedding Lehenga Colors", "Book Venue"]
    };
  });

  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [userLogged, setUserLogged] = useState(true); // Default to logged in as Priyal for beautiful demo
  const [isMobileChatOpen, setIsMobileChatOpen] = useState(false);

  // Booking list State
  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem("alankara_bookings");
    if (saved) return JSON.parse(saved);
    return [
      {
        id: "ALK-284910",
        vendorId: "v1",
        vendorName: "Meera Sakhrani Studio",
        vendorCategory: "Bridal Makeup Artists",
        date: "2026-11-20",
        slot: "10:30 AM",
        price: 95000,
        paymentType: "advance",
        paidAmount: 23750,
        paymentStatus: "Advance Paid",
        status: "Confirmed",
        createdAt: "2026-06-11"
      }
    ];
  });

  // Favorites state
  const [favorites, setFavorites] = useState<string[]>(["v1", "v3"]);

  // Reviews submission simulation state
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [submittedReviewTarget, setSubmittedReviewTarget] = useState<string>("v1");

  // Save changes
  useEffect(() => {
    localStorage.setItem("alankara_profile", JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem("alankara_bookings", JSON.stringify(bookings));
  }, [bookings]);

  // Simulated initial elegant loading animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setInitLoading(false);
    }, 3500);
    return () => clearTimeout(timer);
  }, []);

  const handleToggleFavorite = (vendorId: string) => {
    setFavorites((prev) =>
      prev.includes(vendorId) ? prev.filter((id) => id !== vendorId) : [...prev, vendorId]
    );
  };

  const handleBookingCreated = (newBooking: Booking) => {
    setBookings((prev) => [newBooking, ...prev]);
    setSelectedVendorForBooking(null);
  };

  const handleUpdateChecklist = (task: string) => {
    setUserProfile((prev) => {
      const alreadyIn = prev.completedChecklist.includes(task);
      const nextChecked = alreadyIn
        ? prev.completedChecklist.filter((t) => t !== task)
        : [...prev.completedChecklist, task];
      return { ...prev, completedChecklist: nextChecked };
    });
  };

  const submitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;

    const newRev: Review = {
      id: "rev-" + Date.now(),
      vendorId: submittedReviewTarget,
      userName: userProfile.name,
      rating: reviewRating,
      date: new Date().toISOString().split("T")[0],
      comment: reviewComment,
      verified: true
    };

    setReviews((prev) => [newRev, ...prev]);
    setReviewComment("");
    // Update vendor rating
    setVendors((prev) =>
      prev.map((v) => {
        if (v.id === submittedReviewTarget) {
          const totalRatingPoints = v.rating * v.reviewsCount + reviewRating;
          const nextCount = v.reviewsCount + 1;
          const nextRating = parseFloat((totalRatingPoints / nextCount).toFixed(1));
          return { ...v, rating: nextRating, reviewsCount: nextCount };
        }
        return v;
      })
    );
  };

  // AI suggestions recommendation trigger helper
  const handleAIAutoSuggest = async () => {
    setAiLoading(true);
    setAiReasoning(null);
    try {
      const res = await fetch("/api/ai-recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          budget: userProfile.budget,
          location: "Delhi NCR",
          skinType: userProfile.skinType
        })
      });
      const data = await res.json();
      
      // Artificial short delay for high-tier computing visual feedback
      setTimeout(() => {
        if (data.success && data.recommendations?.length > 0) {
          // Highlight AI suggested vendors on top
          setVendors((prev) => {
            const matchedIds = data.recommendations.map((v: any) => v.id);
            const matched = prev.filter((v) => matchedIds.includes(v.id));
            const rest = prev.filter((v) => !matchedIds.includes(v.id));
            return [...matched, ...rest];
          });
          setAiMatchedCount(data.recommendations.length);
          setAiReasoning(data.reasoning || "Curated carefully to harmonize with your vision.");
        } else {
          setAiMatchedCount(3);
          setAiReasoning("Curating elite Delhi NCR boutique artists perfectly synchronized with your bridal requirements.");
        }
        setAiLoading(false);
      }, 800);

    } catch (e) {
      setTimeout(() => {
        setAiMatchedCount(3);
        setAiReasoning("Polished the elite pre-vetted master list beautifully to match your budget and location constraints.");
        setAiLoading(false);
      }, 800);
    }
  };

  // Filters calculation
  const filteredVendors = vendors.filter((v) => {
    // query
    if (searchQuery && !v.name.toLowerCase().includes(searchQuery.toLowerCase()) && !v.bio.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    // category
    if (filterCategory !== "All" && v.category !== filterCategory) {
      return false;
    }
    // Location
    if (filterLocation !== "All" && v.location !== filterLocation) {
      return false;
    }
    // Budget
    if (v.price > filterBudget) return false;
    // Premium featured
    if (filterPremium && !v.featured) return false;
    // Home service
    if (filterHomeService && !v.homeService) return false;

    // Emergency same day booking logic (simulate by showing custom availability on current calendar spots)
    if (emergencyActive && !v.availability.includes("2026-06-12")) {
      return false;
    }

    return true;
  });

  const weddingCountdownDays = () => {
    const today = new Date("2026-06-11");
    const wedding = new Date(userProfile.weddingDate || "2026-11-20");
    const diffTime = Math.abs(wedding.getTime() - today.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#332D2D] font-sans flex flex-col justify-between relative">
      <AnimatePresence>
        {initLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ 
              opacity: 0,
              scale: 1.02,
              filter: "blur(12px)"
            }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 bg-[#FAF6F0] flex flex-col items-center justify-center z-50 overflow-hidden"
          >
            {/* Ambient luxury radial golden highlights in the background */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.06)_0%,transparent_70%)] pointer-events-none" />
            <div className="absolute -top-40 -right-40 w-[30rem] h-[30rem] bg-[#A11D33]/4 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-40 -left-40 w-[30rem] h-[30rem] bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

            <div className="flex flex-col items-center gap-10 max-w-xl px-6 relative z-10">
              
              {/* Main horizontal animation block containing logo and sliding name */}
              <div className="flex items-center justify-center relative">
                
                {/* 1. Animated Logo sitting elegantly in front with absolute background */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.5, rotate: -15 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ 
                    duration: 0.9, 
                    ease: [0.34, 1.56, 0.64, 1] 
                  }}
                  className="z-20 relative bg-[#FAF6F0] p-2.5 rounded-full border-2 border-[#D4AF37] shadow-[0_20px_50px_rgba(161,29,51,0.12)] flex items-center justify-center"
                >
                  <img 
                    src={EMBEDDED_LOGO} 
                    alt="Alankara Logo" 
                    className="h-20 w-20 sm:h-24 sm:w-24 object-contain rounded-full"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle pulsing gold halo ring behind logo */}
                  <motion.div 
                    animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0, 0.4] }}
                    transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                    className="absolute inset-0 rounded-full border border-[#D4AF37]/50"
                  />
                </motion.div>

                {/* 2. Container for name which expands horizontally to allow name to slide out right */}
                <div className="relative overflow-hidden flex items-center h-20 sm:h-24 -ml-4 pl-4">
                  <motion.div
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: "auto", opacity: 1 }}
                    transition={{ 
                      delay: 0.9, 
                      duration: 1.1, 
                      ease: [0.25, 1, 0.5, 1] 
                    }}
                    className="flex flex-col items-start justify-center pr-6 bg-[#FAF6F0]/80 backdrop-blur-xs pl-6 rounded-r-3xl py-3 border-y border-r border-[#D4AF37]/20"
                  >
                    <motion.span 
                      initial={{ x: -200, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ 
                        delay: 0.9, 
                        duration: 1.1, 
                        ease: [0.25, 1, 0.5, 1] 
                      }}
                      className="text-2xl sm:text-4xl font-serif tracking-[0.25em] text-[#A11D33] font-bold whitespace-nowrap"
                    >
                      ALANKARA
                    </motion.span>
                    
                    <motion.span 
                      initial={{ x: -150, opacity: 0 }}
                      animate={{ x: 0, opacity: 0.8 }}
                      transition={{ 
                        delay: 1.2, 
                        duration: 0.9, 
                        ease: [0.25, 1, 0.5, 1] 
                      }}
                      className="text-[9px] sm:text-[11px] uppercase tracking-[0.3em] text-[#7A6B5D] mt-1 whitespace-nowrap font-sans font-medium"
                    >
                      THE ART OF BRIDAL BEAUTY
                    </motion.span>

                    <motion.span 
                      initial={{ x: -120, opacity: 0 }}
                      animate={{ x: 0, opacity: 0.9 }}
                      transition={{ 
                        delay: 1.4, 
                        duration: 0.9, 
                        ease: [0.25, 1, 0.5, 1] 
                      }}
                      className="text-[7.5px] sm:text-[9.5px] uppercase tracking-[0.2em] text-[#A11D33] mt-1.5 whitespace-nowrap font-sans font-bold border-t border-[#D4AF37]/20 pt-1"
                    >
                      DELHI BRIDAL BEAUTY BOOKING PLATFORM
                    </motion.span>
                  </motion.div>
                </div>

              </div>

              {/* Progress Bar / Decorative luxury text at the bottom */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.6, duration: 0.8 }}
                className="flex flex-col items-center gap-3.5"
              >
                {/* Luxury gold thin line loading track */}
                <div className="w-48 h-[1.5px] bg-[#D4AF37]/20 rounded-full overflow-hidden relative">
                  <motion.div 
                    initial={{ left: "-100%" }}
                    animate={{ left: "100%" }}
                    transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                    className="absolute top-0 bottom-0 w-24 bg-gradient-to-r from-transparent via-[#A11D33] to-transparent"
                  />
                </div>
                <div className="flex flex-col items-center gap-1">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#7A6B5D] font-mono">
                    Royal Matchmaking Portal
                  </span>
                  <span className="text-[9px] italic text-[#B76E79] animate-pulse">
                    Pre-vetting boutique bridal artistry...
                  </span>
                </div>
              </motion.div>

            </div>

            {/* Hand-drawn aesthetic absolute graphics/frames */}
            <div className="absolute top-8 left-8 w-12 h-12 border-t border-l border-[#D4AF37]/35" />
            <div className="absolute top-8 right-8 w-12 h-12 border-t border-r border-[#D4AF37]/35" />
            <div className="absolute bottom-8 left-8 w-12 h-12 border-b border-l border-[#D4AF37]/35" />
            <div className="absolute bottom-8 right-8 w-12 h-12 border-b border-r border-[#D4AF37]/35" />
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Absolute Backdrop Art accents */}
      <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-gradient-to-bl from-rose-gold/5 to-transparent rounded-full -mr-32 -mt-32 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-gradient-to-tr from-luxury-red/5 to-transparent rounded-full -ml-32 -mb-32 pointer-events-none" />

      {/* HEADER BAR */}
      <header className="h-20 border-b border-[#D4AF37]/30 px-4 md:px-6 lg:px-12 flex items-center justify-between bg-white bg-white/70 backdrop-blur-md sticky top-0 z-40 flex-none">
        <div className="flex items-center gap-4 lg:gap-10">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab("marketplace")}>
            {/* Fine heritage graphic logo image */}
            <img 
              src={EMBEDDED_LOGO} 
              alt="Alankara Logo" 
              className="h-16 sm:h-[74px] w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          
          <nav className="hidden lg:flex items-center gap-8 text-[11px] uppercase tracking-widest font-bold">
            <button
              onClick={() => setActiveTab("marketplace")}
              className={`pb-1 transition-colors hover:text-[#A11D33] cursor-pointer ${
                activeTab === "marketplace" ? "text-[#A11D33] border-b-2 border-[#A11D33]" : "text-[#7A6B5D]"
              }`}
            >
              Marketplace
            </button>
            <button
              onClick={() => setActiveTab("packages")}
              className={`pb-1 transition-colors hover:text-[#A11D33] cursor-pointer ${
                activeTab === "packages" ? "text-[#A11D33] border-b-2 border-[#A11D33]" : "text-[#7A6B5D]"
              }`}
            >
              Packages comparison
            </button>
            <button
              onClick={() => setActiveTab("inspiration")}
              className={`pb-1 transition-colors hover:text-[#A11D33] cursor-pointer ${
                activeTab === "inspiration" ? "text-[#A11D33] border-b-2 border-[#A11D33]" : "text-[#7A6B5D]"
              }`}
            >
              Inspirations Board
            </button>
            <button
              onClick={() => setActiveTab("look")}
              className={`pb-1 transition-colors hover:text-[#A11D33] cursor-pointer ${
                activeTab === "look" ? "text-[#A11D33] border-b-2 border-[#A11D33]" : "text-[#7A6B5D]"
              }`}
            >
              AI Trial Look
            </button>
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`pb-1 transition-colors hover:text-[#A11D33] cursor-pointer ${
                activeTab === "dashboard" ? "text-[#A11D33] border-b-2 border-[#A11D33]" : "text-[#7A6B5D]"
              }`}
            >
              My Dashboard
            </button>
            <button
              onClick={() => setActiveTab("admin")}
              className={`pb-1 transition-colors hover:text-[#A11D33] cursor-pointer ${
                activeTab === "admin" ? "text-[#A11D33] border-b-2 border-[#A11D33]" : "text-[#7A6B5D]"
              }`}
            >
              Admin Console
            </button>
          </nav>
        </div>

        {/* Search Input on header & Auth widgets */}
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="hidden md:flex relative">
            <input
              type="text"
              placeholder="Search artists..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-4 pr-10 py-2 bg-[#F5F1EE] border border-transparent rounded-full text-xs w-44 lg:w-52 focus:ring-1 focus:ring-[#D4AF37] outline-none text-zinc-800 focus:bg-white focus:border-rose-gold/40 transition-all"
            />
            <Search size={14} className="absolute right-3.5 top-2.5 text-zinc-400" />
          </div>

          {userLogged ? (
            <div className="flex items-center gap-1.5 sm:gap-2.5 bg-[#F5F1EE]/80 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full border border-[#D4AF37]/10">
              <span className="text-[10px] sm:text-[11px] font-semibold text-[#7A6B5D] max-w-[120px] sm:max-w-none truncate sm:overflow-visible">
                <span className="hidden sm:inline">Pre-vetted Bride: </span>
                <strong className="text-[#A11D33] font-serif font-black">{userProfile.name}</strong>
              </span>
              <button
                onClick={() => {
                  setUserLogged(false);
                  alert("Logged out from royal dashboard session!");
                }}
                className="text-zinc-400 hover:text-luxury-red transition-colors"
                title="Log out"
              >
                <LogOut size={13} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setIsAuthOpen(true)}
              className="px-3.5 sm:px-5 py-1.5 sm:py-2 bg-gradient-to-r from-luxury-red to-luxury-red-dark text-white rounded-full text-[10px] sm:text-[11px] font-extrabold uppercase tracking-widest cursor-pointer hover:shadow-md"
            >
              <span className="hidden sm:inline">Authenticate Bride</span>
              <span className="sm:hidden">Auth Bride</span>
            </button>
          )}
        </div>
      </header>

      {/* THREE-COLUMN WORKSPACE PLATFORM CARD */}
      <div className="flex-1 w-full flex flex-col lg:flex-row border-b border-[#D4AF37]/20">
        
        {/* LEFT COMPACT ASIDE - WEDDING TIMER & BRIDAL PROFILE WIDGET */}
        <aside className="w-full lg:w-72 bg-white/40 border-b lg:border-b-0 lg:border-r border-[#D4AF37]/20 p-6 flex flex-col gap-6">
          
          {/* Realtime Countdown widget with premium glassmorphism styling */}
          <div className="relative">
            {/* Ambient colorful glassmorphism backing blobs to create realistic premium refraction */}
            <div className="absolute -top-3 -right-3 w-16 h-16 rounded-full bg-[#D4AF37]/35 blur-md" />
            <div className="absolute -bottom-3 -left-3 w-16 h-16 rounded-full bg-[#A11D33]/25 blur-md" />
            
            <section className="relative z-10 bg-white/30 backdrop-blur-md p-5 rounded-2xl shadow-[0_8px_32px_0_rgba(161,29,51,0.08)] border border-white/50 text-center overflow-hidden">
              {/* Glass specular shine highlight */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/30 pointer-events-none" />
              
              <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#B76E79] font-bold mb-3 relative z-10">Wedding Countdown</h3>
              <div className="flex items-baseline justify-center gap-2 relative z-10">
                <span className="text-4xl font-serif text-[#A11D33] font-light animate-pulse">{weddingCountdownDays()}</span>
                <span className="text-xs text-[#7A6B5D] uppercase tracking-wider font-semibold">Days to Go</span>
              </div>
              <p className="text-[9px] text-[#A11D33] mt-2 font-bold uppercase tracking-wider italic relative z-10">
                Nov 20 • {userProfile.weddingVenue.split(",")[0]}
              </p>
            </section>
          </div>

          {/* Quick Checklist manager */}
          <section className="bg-white p-5 rounded-2xl shadow-sm border border-[#F5F1EE]">
            <h4 className="text-[10px] uppercase tracking-[0.2em] text-[#7A6B5D] font-bold mb-3">Bridal Checklist Progress</h4>
            
            <div className="space-y-2 text-xs">
              {[
                "Choose Wedding Theme",
                "Lock Elite Makeup Artist",
                "Appoint Henna Designer",
                "Complete Royal Trial look"
              ].map((task) => {
                const checked = userProfile.completedChecklist.includes(task);
                return (
                  <button
                    key={task}
                    onClick={() => handleUpdateChecklist(task)}
                    className="flex items-center gap-2 text-left w-full hover:bg-zinc-50 p-1 rounded-sm transition-colors cursor-pointer"
                  >
                    <CheckSquare size={14} className={checked ? "text-[#A11D33] fill-rose-gold/20" : "text-zinc-300"} />
                    <span className={checked ? "line-through text-zinc-400" : "text-zinc-700"}>{task}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 pt-3 border-t border-zinc-100 flex items-center justify-between text-[11px] text-zinc-500">
              <span>Task List Ratio</span>
              <span className="font-bold text-luxury-red">
                {userProfile.completedChecklist.length} / 4 Done
              </span>
            </div>
          </section>

          {/* Smart AI budget track overlay preview */}
          <section className="bg-white p-5 rounded-2xl shadow-sm border border-[#F5F1EE] flex flex-col justify-between h-40">
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.2em] text-[#7A6B5D] font-bold mb-1">Assigned Beauty Vault</h4>
              <p className="text-[10px] text-zinc-400 mb-2">Target benchmark limit</p>
              <div className="flex items-baseline justify-between">
                <span className="text-xl font-serif text-zinc-800 font-bold">
                  ₹{userProfile.budget.toLocaleString("en-IN")}
                </span>
                <button
                  onClick={() => setActiveTab("dashboard")}
                  className="text-[10px] font-bold text-[#A11D33] uppercase hover:underline"
                >
                  Adjust Limit
                </button>
              </div>
            </div>
            <div className="pt-2 border-t border-zinc-100">
              <div className="h-1.5 w-full bg-zinc-100 rounded-full overflow-hidden">
                <div className="h-full bg-[#B76E79] w-[45%]" />
              </div>
              <span className="text-[9px] uppercase tracking-wider text-zinc-400 block mt-1">₹1,35,000 Transferred in Lock</span>
            </div>
          </section>

          {/* Emergency Booking Quick Trigger */}
          <section className="bg-[#A11D33]/5 p-5 rounded-2xl border border-[#A11D33]/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-[#A11D33]/10 rounded-full blur-md -mr-4 -mt-4" />
            <h4 className="text-[10px] uppercase tracking-[0.2em] text-luxury-red font-bold flex items-center gap-1.5 mb-1">
              <Phone className="animate-pulse" size={11} />
              <span>Emergency 11th Hour Lock</span>
            </h4>
            <p className="text-[11px] text-zinc-600 mb-2.5">
              Urgent same-day or next-day spot checks within Delhi? Activate filters.
            </p>
            <button
              onClick={() => {
                setEmergencyActive(!emergencyActive);
                alert(emergencyActive ? "Deactivated emergency same-day filters" : "Activated emergency filters! Displaying artists with availability on 2026-06-12");
              }}
              className={`w-full py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                emergencyActive
                  ? "bg-luxury-red text-white"
                  : "bg-white text-luxury-red border border-luxury-red/40 hover:bg-luxury-red/5"
              }`}
            >
              {emergencyActive ? "Emergency Filter Active — Click to Reset" : "Find Urgent Artists"}
            </button>
          </section>

        </aside>

        {/* CENTER PRIMARY DETAIL SCREEN */}
        <main className="flex-1 bg-white p-6 md:p-10">
          
          {/* NAVIGATION TAB LAYOUT CONTROLS */}
          
          {/* MARKETPLACE PAGE */}
          {activeTab === "marketplace" && (
            <div className="space-y-8">
              
              {/* HERO BANNER SECTION */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-6 border-b border-zinc-100">
                <div>
                  <h1 className="text-4xl md:text-5xl font-serif font-light text-zinc-900 leading-tight">
                    The Art of <br />
                    <span className="text-[#A11D33] font-normal italic">Bridal Beauty Adornment</span>
                  </h1>
                  <p className="text-xs text-[#7A6B5D] uppercase tracking-widest mt-3 max-w-lg">
                    Discover trustworthy and certified makeup artists, hairstylists, and mehendi artists in Delhi NCR.
                  </p>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={handleAIAutoSuggest}
                    disabled={aiLoading}
                    className="px-6 py-3 bg-[#FFF0F2]/85 backdrop-blur-md border border-[#F3C2CC]/60 text-[#A11D33] text-[11px] font-bold uppercase tracking-widest rounded-full hover:bg-[#FFE4E8]/95 active:scale-95 transition-all duration-300 flex items-center gap-1.5 shadow-[0_4px_16px_0_rgba(161,29,51,0.06)] hover:shadow-[0_8px_24px_0_rgba(161,29,51,0.12)] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Sparkles size={12} className={`text-[#A11D33] ${aiLoading ? "animate-spin" : "animate-pulse"}`} />
                    <span>{aiLoading ? "Consulting Alankara AI..." : "AI Vendor Suggestions"}</span>
                  </button>
                  <button 
                    onClick={() => {
                      setFilterCategory("All");
                      setFilterLocation("All");
                      setFilterBudget(150000);
                      setFilterPremium(false);
                      setFilterHomeService(false);
                      setSearchQuery("");
                      setEmergencyActive(false);
                    }}
                    className="px-6 py-3 border border-[#A11D33] text-[#A11D33] text-[11px] font-bold uppercase tracking-widest rounded-full hover:bg-[#A11D33]/5 transition-colors cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              </div>

              {/* SEARCH & FILTER AREA OVERLAYS */}
              <div className="bg-[#FAF6F0] p-5 rounded-2xl border border-[#D4AF37]/20 grid grid-cols-1 md:grid-cols-4 gap-4 text-xs font-semibold">
                
                <div>
                  <label className="block text-[10px] text-[#7A6B5D] uppercase tracking-wider mb-2.5">Category Specialty</label>
                  <select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className="w-full bg-white border border-rose-gold/20 rounded-md py-2 px-3 text-zinc-700 outline-none focus:border-luxury-red font-medium"
                  >
                    <option value="All">All Categories</option>
                    <option value="Bridal Makeup Artists">Bridal Makeup Artist</option>
                    <option value="Hair Stylists">Hair Stylist</option>
                    <option value="Mehendi Artists">Mehendi Artist</option>
                    <option value="Nail Artists">Nail Artist</option>
                    <option value="Skin Care Experts">Skin Care Expert</option>
                    <option value="Bridal Spa Services">Bridal Spa</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] text-[#7A6B5D] uppercase tracking-wider mb-2.5">Region Location</label>
                  <select
                    value={filterLocation}
                    onChange={(e) => setFilterLocation(e.target.value)}
                    className="w-full bg-white border border-rose-gold/20 rounded-md py-2 px-3 text-zinc-700 outline-none focus:border-luxury-red font-medium"
                  >
                    <option value="All">All Areas (Delhi NCR)</option>
                    <option value="South Delhi">South Delhi</option>
                    <option value="Connaught Place">Connaught Place</option>
                    <option value="Greater Kailash">Greater Kailash</option>
                    <option value="Vasant Vihar">Vasant Vihar</option>
                    <option value="Saket">Saket</option>
                    <option value="Chanakyapuri">Chanakyapuri</option>
                  </select>
                </div>

                <div>
                  <div className="flex justify-between text-[10px] text-[#7A6B5D] uppercase tracking-wider mb-2.5 font-bold">
                    <span>Upper Price Limit</span>
                    <span className="text-luxury-red">₹{filterBudget.toLocaleString("en-IN")}</span>
                  </div>
                  <input
                    type="range"
                    min="10000"
                    max="100000"
                    step="5000"
                    value={filterBudget}
                    onChange={(e) => setFilterBudget(Number(e.target.value))}
                    className="w-full accent-[#A11D33]"
                  />
                </div>

                <div className="flex flex-col gap-2 justify-center pt-2">
                  <label className="flex items-center gap-2 cursor-pointer font-medium text-zinc-700">
                    <input
                      type="checkbox"
                      checked={filterPremium}
                      onChange={(e) => setFilterPremium(e.target.checked)}
                      className="accent-[#A11D33]"
                    />
                    <span>Premium Only</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer font-medium text-zinc-700">
                    <input
                      type="checkbox"
                      checked={filterHomeService}
                      onChange={(e) => setFilterHomeService(e.target.checked)}
                      className="accent-[#A11D33]"
                    />
                    <span>Home Service Available</span>
                  </label>
                </div>

              </div>

              {/* AI RECOMMENDATION GLOWING GLASSMORPHIC ADVISORY BOX */}
              <AnimatePresence>
                {(aiLoading || aiReasoning) && (
                  <motion.div
                    initial={{ opacity: 0, y: -15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    className="p-5 sm:p-6 rounded-3xl bg-[#FFF0F2]/65 backdrop-blur-lg border border-[#F3C2CC]/50 shadow-[0_12px_40px_0_rgba(161,29,51,0.06)] relative overflow-hidden"
                  >
                    {/* Background gold and red ambient blur highlights */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/15 rounded-full blur-2xl pointer-events-none" />
                    <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-[#A11D33]/12 rounded-full blur-2xl pointer-events-none" />

                    {aiLoading ? (
                      <div className="flex items-center gap-4 py-3 relative z-10 text-left">
                        <div className="w-10 h-10 rounded-full bg-[#A11D33]/10 flex items-center justify-center text-[#A11D33] shrink-0 animate-spin">
                          <RefreshCw size={20} />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider text-[#A11D33] font-mono">Consulting Alankara Matchmaking Engine</h4>
                          <p className="text-[11px] text-[#7A6B5D] mt-0.5">
                            Analyzing preferences for <strong className="text-zinc-800">"{userProfile.beautyPreference}"</strong> & budget <strong className="text-zinc-800">₹{userProfile.budget.toLocaleString("en-IN")}</strong>...
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10 text-left">
                        <div className="flex gap-3.5 items-start">
                          <div className="w-9 h-9 rounded-full bg-[#FFF0F2] border border-[#F3C2CC]/55 flex items-center justify-center text-[#A11D33] shrink-0 shadow-xs">
                            <Sparkles size={16} className="animate-pulse" />
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="text-[9px] bg-[#A11D33] text-white font-bold tracking-widest px-2 py-0.5 rounded-full uppercase">Alankara Custom AI Match</span>
                              <span className="text-[10px] font-bold text-[#7A6B5D] tracking-wider uppercase font-mono">{aiMatchedCount} Elite Artists Prioritized on Top</span>
                            </div>
                            <p className="text-xs text-[#7A6B5D] leading-relaxed">
                              <strong className="text-[#A11D33] font-serif italic text-base mr-1">“</strong>
                              {aiReasoning}
                              <strong className="text-[#A11D33] font-serif italic text-base ml-1">”</strong>
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            setAiReasoning(null);
                            // Reset vendors order to original
                            setVendors(INITIAL_VENDORS);
                          }}
                          className="self-start sm:self-center px-4 py-1.5 bg-white/90 border border-[#F3C2CC]/50 hover:bg-[#FFF0F2] text-[#A11D33] text-[10px] font-bold uppercase tracking-wider rounded-xl transition-all shadow-xs shrink-0 cursor-pointer"
                        >
                          Reset Mix
                        </button>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* VENDOR MARKETPLACE GRID ITEMS */}
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-serif text-xl tracking-wide text-zinc-900">
                    Curated Delhi NCR Artists ({filteredVendors.length})
                  </h3>
                  {emergencyActive && (
                    <span className="bg-amber-100 text-amber-800 text-[9px] font-bold tracking-widest px-2.5 py-1 rounded-sm uppercase">
                      Urgent Next-Day Slots (2026-06-12)
                    </span>
                  )}
                </div>

                {filteredVendors.length === 0 ? (
                  <div className="py-12 text-center bg-zinc-50 border border-zinc-100 rounded-3xl">
                    <BadgeInfo className="mx-auto text-zinc-400 mb-3" size={32} />
                    <h4 className="font-serif text-lg text-zinc-800">No matching artists located</h4>
                    <p className="text-xs text-zinc-500 mt-1 max-w-xs mx-auto">
                      Try expanding your price slider or relaxing home service check boxes.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredVendors.map((vendor) => {
                      const isFav = favorites.includes(vendor.id);
                      return (
                        <div
                          key={vendor.id}
                          className="group relative rounded-2xl overflow-hidden border border-zinc-100 bg-white transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer flex flex-col justify-between"
                        >
                          <div>
                            {/* Portfolio Preview Cover */}
                            <div className="h-52 overflow-hidden bg-zinc-100 relative">
                              <img
                                src={vendor.image}
                                alt={vendor.name}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                loading="lazy"
                              />

                              {/* Save Heart Overlay */}
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleToggleFavorite(vendor.id);
                                }}
                                className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/90 shadow-xs flex items-center justify-center text-zinc-500 hover:text-luxury-red transition-all cursor-pointer"
                              >
                                <Heart size={14} className={isFav ? "fill-luxury-red text-luxury-red" : ""} />
                              </button>

                              {/* Badges Overlay */}
                              <div className="absolute bottom-3.5 left-3.5 flex flex-wrap gap-1.5">
                                {vendor.verified && (
                                  <span className="bg-[#A11D33] text-white text-[8px] font-black tracking-widest px-2 py-0.5 rounded-sm uppercase flex items-center gap-0.5">
                                    <BadgeCheck size={10} className="fill-white text-[#A11D33]" />
                                    <span>Verified</span>
                                  </span>
                                )}
                                {vendor.featured && (
                                  <span className="bg-[#D4AF37] text-zinc-900 text-[8px] font-extrabold tracking-widest px-2 py-0.5 rounded-sm uppercase">
                                    Premium choice
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* Info Area */}
                            <div className="p-5 space-y-3">
                              <div className="flex justify-between items-start gap-1">
                                <div>
                                  <h4 className="font-serif text-lg text-zinc-800 tracking-wide line-clamp-1">{vendor.name}</h4>
                                  <span className="text-[10px] text-[#7A6B5D] uppercase tracking-widest font-bold block mt-0.5">
                                    {vendor.category}
                                  </span>
                                </div>
                                <div className="text-right">
                                  <span className="text-xs font-serif font-bold text-luxury-red">₹{vendor.price.toLocaleString("en-IN")}</span>
                                  <p className="text-[9px] text-[#B76E79] font-semibold">Base Package</p>
                                </div>
                              </div>

                              <p className="text-xs text-zinc-500 line-clamp-2 leading-relaxed">{vendor.bio}</p>

                              {/* Attributes list */}
                              <div className="grid grid-cols-2 gap-1.5 text-[10px] pt-2 border-t border-zinc-50 font-medium">
                                <div className="text-zinc-500">
                                  📍 <span className="text-zinc-700 font-semibold">{vendor.location}</span>
                                </div>
                                <div className="text-zinc-500 text-right">
                                  ⭐ <strong className="text-zinc-800">{vendor.rating}</strong> ({vendor.reviewsCount} reviews)
                                </div>
                                <div className="text-zinc-500">
                                  💼 Exp: <strong className="text-zinc-800">{vendor.experience}</strong>
                                </div>
                                <div className="text-zinc-500 text-right">
                                  🚗 Home Call: <strong className="text-zinc-800">{vendor.homeService ? "Available" : "At Salon"}</strong>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Quick reservation triggers */}
                          <div className="p-5 pt-0">
                            <button
                              onClick={() => setSelectedVendorForBooking(vendor)}
                              className="w-full bg-zinc-950 text-white hover:bg-zinc-800 py-2.5 rounded-xl text-xs uppercase tracking-widest font-bold transition-all cursor-pointer hover:shadow-md"
                            >
                              Reserve Consultation Slot
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* REVIEWS & FEEDBACK SUBMISSION FRAME */}
              <div className="bg-[#FAF6F0] p-6 rounded-3xl border border-rose-gold/20">
                <h3 className="font-serif text-2xl mb-4 text-[#332D2D] tracking-wide">
                  What Delhi Brides Say about <span className="text-[#A11D33]">Alankara Artists</span>
                </h3>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                  {reviews.map((rev) => (
                    <div key={rev.id} className="p-5 bg-white rounded-2xl border border-[#F5F1EE] space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <strong className="font-serif text-sm text-zinc-800">{rev.userName}</strong>
                        <span className="text-zinc-400">{rev.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: rev.rating }).map((_, idx) => (
                          <Star key={idx} size={11} className="fill-luxury-red text-luxury-red" />
                        ))}
                      </div>
                      <p className="text-xs text-zinc-600 italic">“{rev.comment}”</p>
                      <span className="block text-[9px] uppercase tracking-wider text-emerald-800 font-semibold bg-emerald-50 px-2 py-0.5 rounded-xs w-max">
                        ✓ Verified Bridal service Client
                      </span>
                    </div>
                  ))}
                </div>

                {/* Submit New simulated Review */}
                <form onSubmit={submitReview} className="bg-white p-6 rounded-2xl border border-rose-gold/10 space-y-4">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                    Dispatch Your Service Experience
                  </span>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-zinc-500 mb-1">Select Target Artist</label>
                      <select
                        value={submittedReviewTarget}
                        onChange={(e) => setSubmittedReviewTarget(e.target.value)}
                        className="w-full bg-zinc-50 border border-zinc-100 rounded-md py-2 px-3 text-xs outline-none focus:border-luxury-red"
                      >
                        {vendors.map((v) => (
                          <option key={v.id} value={v.id}>
                            {v.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs text-zinc-500 mb-1">Assign Star Rating</label>
                      <select
                        value={reviewRating}
                        onChange={(e) => setReviewRating(Number(e.target.value))}
                        className="w-full bg-zinc-50 border border-zinc-100 rounded-md py-2 px-3 text-xs outline-none focus:border-luxury-red"
                      >
                        <option value={5}>⭐⭐⭐⭐⭐ (5 Stars Excellent)</option>
                        <option value={4}>⭐⭐⭐⭐ (4 Stars Very Good)</option>
                        <option value={3}>⭐⭐⭐ (3 Stars Average)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-zinc-500 mb-1">Your Comment / Authentic feedback</label>
                    <textarea
                      placeholder="Comment on the hydration factor, lash perfection, contour blend, or hair bun couture stability..."
                      required
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      className="w-full bg-zinc-50 text-xs px-3 py-2 rounded-xl border border-zinc-200 focus:border-luxury-red focus:outline-hidden h-20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-2 bg-luxury-red hover:bg-luxury-red-dark text-white text-[10px] uppercase tracking-widest font-bold rounded-lg cursor-pointer"
                  >
                    Submit Verified Review
                  </button>
                </form>
              </div>

              {/* TIMELINE - HOW IT WORKS */}
              <div className="bg-white p-6 rounded-3xl border border-zinc-100">
                <div className="text-center max-w-sm mx-auto mb-8">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#B76E79]">Process Path</span>
                  <h3 className="font-serif text-2xl text-zinc-900 mt-2">How Alankara Arranges Perfection</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-xs text-center">
                  <div className="space-y-2">
                    <div className="w-10 h-10 rounded-full bg-soft-blush text-[#A11D33] font-serif font-black flex items-center justify-center mx-auto text-sm">
                      01
                    </div>
                    <strong className="block text-zinc-800">Identify Style Theme</strong>
                    <p className="text-zinc-500 text-[11px]">Choose between historical royal gloss, subtle champagne matte, or dewy glass skin.</p>
                  </div>

                  <div className="space-y-2">
                    <div className="w-10 h-10 rounded-full bg-soft-blush text-[#A11D33] font-serif font-black flex items-center justify-center mx-auto text-sm">
                      02
                    </div>
                    <strong className="block text-zinc-800">AI Compatibility Match</strong>
                    <p className="text-zinc-500 text-[11px]">Our server-side algorithms index calendar slots, area callouts, and budget constraints.</p>
                  </div>

                  <div className="space-y-2">
                    <div className="w-10 h-10 rounded-full bg-soft-blush text-[#A11D33] font-serif font-black flex items-center justify-center mx-auto text-sm">
                      03
                    </div>
                    <strong className="block text-zinc-800">Transact Lock Deposit</strong>
                    <p className="text-zinc-500 text-[11px]">Pay 25% secure deposit to block the artist’s calendar day exclusively for you.</p>
                  </div>

                  <div className="space-y-2">
                    <div className="w-10 h-10 rounded-full bg-soft-blush text-[#A11D33] font-serif font-black flex items-center justify-center mx-auto text-sm">
                      04
                    </div>
                    <strong className="block text-zinc-800">Royal Makeover Trial</strong>
                    <p className="text-zinc-500 text-[11px]">Coordinate look preview feedback, skin prep routines, and unveil your royal radiance.</p>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* PACKAGES COMPARISON PAGE */}
          {activeTab === "packages" && (
            <PackagesComparison
              onSelectPackage={(pkgName, pkgPrice) => {
                alert(`Configured ${pkgName} beautifully! Target price locked at ₹${pkgPrice}. Return to discover section to book customized matches.`);
                setFilterBudget(pkgPrice + 20000);
                setActiveTab("marketplace");
              }}
            />
          )}

          {/* INSPIRATION GALLERY PAGE */}
          {activeTab === "inspiration" && <InspirationGallery />}

          {/* VIRTUAL BRIDAL LOOK PREVIEW PAGE */}
          {activeTab === "look" && <VirtualLook />}

          {/* MY BRIDAL DASHBOARD */}
          {activeTab === "dashboard" && (
            <div className="space-y-8">
              
              {/* Profile Config Overview */}
              <div className="bg-white rounded-3xl border border-rose-gold/20 p-6 md:p-8 shadow-xs space-y-6">
                <div>
                  <h2 className="font-serif text-3xl text-zinc-900 tracking-wide">Personalized Bridal Profile</h2>
                  <p className="text-xs text-zinc-500 mt-1">Configure your wedding date, beauty preferences, and parameters.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-semibold">
                  <div>
                    <label className="block text-zinc-500 mb-1">Bride's Full Name</label>
                    <input
                      type="text"
                      value={userProfile.name}
                      onChange={(e) => setUserProfile({ ...userProfile, name: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-100 rounded-lg p-2.5 text-zinc-700 focus:outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-500 mb-1">Email Address</label>
                    <input
                      type="email"
                      value={userProfile.email}
                      onChange={(e) => setUserProfile({ ...userProfile, email: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-100 rounded-lg p-2.5 text-zinc-700 focus:outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-500 mb-1">Wedding Day Calendar Spot</label>
                    <input
                      type="date"
                      value={userProfile.weddingDate}
                      onChange={(e) => setUserProfile({ ...userProfile, weddingDate: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-100 rounded-lg p-2.5 text-zinc-700 focus:outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-500 mb-1">Wedding Venue Spot</label>
                    <input
                      type="text"
                      value={userProfile.weddingVenue}
                      onChange={(e) => setUserProfile({ ...userProfile, weddingVenue: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-100 rounded-lg p-2.5 text-zinc-700"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-500 mb-1">Beauty Preference Motif</label>
                    <select
                      value={userProfile.beautyPreference}
                      onChange={(e) => setUserProfile({ ...userProfile, beautyPreference: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-100 rounded-lg p-2.5 text-zinc-700 outline-none"
                    >
                      <option value="Royal Heritage Glam">Royal Heritage Glam (Velvet Reds)</option>
                      <option value="Rose Gold Glass">Rose Gold Glass (Dewy hydration)</option>
                      <option value="Minimalist Pastel Boho">Minimalist Pastel Boho (Soft Peach)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-zinc-500 mb-1">Skin Type / Notes</label>
                    <input
                      type="text"
                      value={userProfile.skinType}
                      onChange={(e) => setUserProfile({ ...userProfile, skinType: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-100 rounded-lg p-2.5 text-zinc-700"
                    />
                  </div>
                </div>
              </div>

              {/* BUDGET PLANNER ATTACHED */}
              <BudgetPlanner
                initialBudget={userProfile.budget}
                onBudgetChange={(val) => setUserProfile({ ...userProfile, budget: val })}
              />

              {/* MY MOUNTED ACTIVE BOOKING LOCKS SECURED */}
              <div className="bg-[#FAF6F0] p-6 rounded-3xl border border-rose-gold/20">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#B76E79]">Secure locks pipeline</span>
                <h3 className="font-serif text-2xl text-zinc-900 mt-1 mb-4">Your Active Reservations ({bookings.length})</h3>

                {bookings.length === 0 ? (
                  <p className="text-xs text-zinc-500 py-6 italic text-center">No active bookings secured yet.</p>
                ) : (
                  <div className="space-y-4">
                    {bookings.map((bk) => (
                      <div key={bk.id} className="p-5 bg-white rounded-2xl border border-zinc-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-xs">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-black font-serif text-luxury-red-dark bg-rose-50 px-2 py-0.5 rounded-sm text-xs border border-rose-gold/10">
                              {bk.id}
                            </span>
                            <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">{bk.vendorCategory}</span>
                          </div>
                          <h4 className="font-serif font-bold text-sm text-zinc-800">{bk.vendorName}</h4>
                          <p className="text-xs text-zinc-400 mt-1">
                            Scheduled on {bk.date} • Session Slot: <strong>{bk.slot}</strong>
                          </p>
                        </div>

                        <div className="text-left md:text-right">
                          <span className="text-[10px] text-zinc-400 block uppercase font-bold">Paid Deposit</span>
                          <span className="text-lg font-serif font-bold text-luxury-red block">₹{bk.paidAmount.toLocaleString("en-IN")}</span>
                          <span className="text-[9px] uppercase font-bold tracking-wider text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-xs mt-1 inline-block">
                            {bk.paymentStatus}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* SAVED FAVORITES COMPARE LATER LIST */}
              <div className="bg-white p-6 rounded-3xl border border-zinc-100">
                <h3 className="font-serif text-xl mb-4">Your Curated Favorites / Wishlist ({favorites.length})</h3>
                {favorites.length === 0 ? (
                  <p className="text-xs text-zinc-400 py-4 italic text-center">No favorites saved yet.</p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-semibold text-zinc-700">
                    {vendors.filter((v) => favorites.includes(v.id)).map((vendor) => (
                      <div key={vendor.id} className="p-4 bg-zinc-50 border border-zinc-100 rounded-xl flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <img src={vendor.image} alt="" className="w-12 h-12 rounded-lg object-cover" />
                          <div>
                            <strong className="font-serif text-sm text-zinc-800 block">{vendor.name}</strong>
                            <span className="text-[10px] text-[#7A6B5D] font-bold block">{vendor.category}</span>
                            <span className="text-zinc-500 text-[10px]">📍 {vendor.location} • ₹{vendor.price.toLocaleString("en-IN")}</span>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <button
                            onClick={() => setSelectedVendorForBooking(vendor)}
                            className="bg-zinc-950 text-white hover:bg-zinc-800 px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                          >
                            Assign Lock
                          </button>
                          <button
                            onClick={() => handleToggleFavorite(vendor.id)}
                            className="text-zinc-400 hover:text-luxury-red p-1.5 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer"
                            title="Remove"
                          >
                            <Heart size={14} className="fill-luxury-red text-luxury-red" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>
          )}

          {/* ADMIN MANAGEMENT CONSOLE */}
          {activeTab === "admin" && (
            <AdminPanel
              vendors={vendors}
              bookings={bookings}
              complaints={complaints}
              onToggleVerified={(id) => {
                setVendors((prev) =>
                  prev.map((v) => (v.id === id ? { ...v, verified: !v.verified } : v))
                );
              }}
              onToggleFeatured={(id) => {
                setVendors((prev) =>
                  prev.map((v) => (v.id === id ? { ...v, featured: !v.featured } : v))
                );
              }}
              onResolveComplaint={(id) => {
                setComplaints((prev) =>
                  prev.map((c) => (c.id === id ? { ...c, status: "Resolved" } : c))
                );
                alert("Complaint resolved and marked solved successfully!");
              }}
              onRemoveBooking={(id) => {
                if (window.confirm("Verify: Are you sure you wish to revoke this royal lock deposit?")) {
                  setBookings((prev) => prev.filter((b) => b.id !== id));
                  alert("Revoked booking transaction slot successfully!");
                }
              }}
            />
          )}

          {/* COMPACT GENERAL INFO BLOCKS IN ALL PAGES */}
          <div className="mt-12 pt-8 border-t border-[#F5F1EE] grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-zinc-500">
            <div>
              <h4 className="font-semibold text-zinc-700 flex items-center gap-1.5">
                <BadgeCheck size={14} className="text-[#B76E79]" />
                <span>The Alankara Royal Trust Slogan</span>
              </h4>
              <p className="mt-2 leading-relaxed">
                Every single partner listed on our directory is manually validated for sanitation, authentic product usage (MAC, Huda, Chanel, Tilbury), license insurance, and punctuality, adhering to global luxury hospitality benchmarks.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-zinc-700 flex items-center gap-1.5">
                <HelpCircle size={14} className="text-[#B76E79]" />
                <span>Bespoke FAQ Questions</span>
              </h4>
              <ul className="mt-2 space-y-2">
                <li>• <strong>What is standard lead time?</strong> Usually 60 to 90 days for major winters.</li>
                <li>• <strong>How do trials function?</strong> Fully credit-adjusted against actual booking deposits.</li>
              </ul>
            </div>
          </div>

          {/* BRIDAL BEAUTY BLOGS ROW */}
          <div className="mt-8 pt-8 border-t border-zinc-100">
            <h3 className="font-serif text-lg tracking-wide text-[#332D2D] mb-4">The Bridal Beauty Chronicle (Blogs)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              {BLOG_POSTS.map((post) => (
                <div key={post.id} className="p-4 bg-[#FAF6F0] rounded-xl flex items-center gap-4 border border-[#FAF6F0] hover:border-[#D4AF37]/30 transition-all">
                  <img src={post.image} alt={post.title} className="w-16 h-16 rounded-lg object-cover" />
                  <div>
                    <span className="text-[9px] text-[#B76E79] font-black uppercase tracking-wider">{post.category}</span>
                    <strong className="block text-zinc-800 leading-snug font-serif mt-0.5">{post.title}</strong>
                    <p className="text-[11px] text-zinc-500 mt-1 line-clamp-1">{post.summary}</p>
                    <span className="block text-[9px] text-zinc-400 mt-1">{post.readTime} • {post.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </main>

        {/* RIGHT FIXED PANEL - AI BRIDAL CONCIERGE & CHAT WINDOW (Shown statically on Desktop) */}
        <aside className="hidden lg:flex lg:w-80 lg:border-l border-[#D4AF37]/20 bg-[#FAF6F0]/40 p-4 flex-col justify-between">
          <div className="space-y-4">
            
            <div className="p-3 bg-white border border-[#D4AF37]/20 rounded-xl text-[11px] leading-relaxed italic text-zinc-600 border-l-4 border-[#A11D33]">
              🛡️ <strong>Alankara Concierge:</strong> “Our model recommends scheduling your trial at GK-2 at least 3 weeks before the primary mehndi night.”
            </div>

            <div className="h-[385px]">
              <AiAssistant
                userBudget={userProfile.budget}
                weddingDate={userProfile.weddingDate}
                beautyPreference={userProfile.beautyPreference}
              />
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-[#D4AF37]/10 flex flex-col gap-2 items-center text-center">
            <span className="text-[9px] uppercase tracking-widest text-zinc-400 font-bold">ESTABLISHED IN DELHI • WINTER COLLECTION 2026</span>
            <div className="w-full h-[1px] bg-[#D4AF37]/20" />
            <span className="text-[10px] font-serif italic text-luxury-red">The Art of Bridal Beauty</span>
          </div>

        </aside>

        {/* FLOATING ACTION BUTTON FOR MOBILE AI CONCIERGE ACCESS */}
        <div className="lg:hidden fixed bottom-20 right-4 z-40">
          <button
            onClick={() => setIsMobileChatOpen(true)}
            className="flex items-center gap-2 bg-[#A11D33] text-white px-4 py-3 rounded-full shadow-2xl hover:bg-luxury-red-dark transition-all duration-300 border border-[#D4AF37]/45 scale-100 active:scale-95 cursor-pointer animate-bounce [animation-duration:3s]"
            style={{ boxShadow: '0 10px 25px -5px rgba(161, 29, 51, 0.4), 0 8px 10px -6px rgba(161, 29, 51, 0.4)' }}
          >
            <Sparkles className="text-[#D4AF37]" size={14} />
            <span className="text-[11px] font-extrabold uppercase tracking-widest font-sans">AI Concierge</span>
          </button>
        </div>

        {/* RESPONSIVE MOBILE CHAT SHEET / OVERLAY CONTROLS */}
        {isMobileChatOpen && (
          <div className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex flex-col justify-end">
            {/* Backdrop click dismiss */}
            <div className="absolute inset-0 z-0" onClick={() => setIsMobileChatOpen(false)} />
            
            {/* Bottom Sheet Drawer Container */}
            <div className="relative bg-[#FAF6F0] rounded-t-3xl shadow-2xl p-4 max-h-[85vh] flex flex-col border-t border-[#D4AF37]/50 z-10 animate-in slide-in-from-bottom duration-300 ease-out">
              {/* Grab Handle */}
              <div className="w-12 h-1 bg-zinc-300 rounded-full mx-auto mb-3" />
              
              <div className="flex items-center justify-between pb-3 border-b border-[#D4AF37]/20 mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-serif font-bold text-luxury-red tracking-wider uppercase">Alankara Royal Assistant</span>
                </div>
                <button
                  onClick={() => setIsMobileChatOpen(false)}
                  className="text-[10px] font-extrabold uppercase tracking-widest text-[#A11D33] bg-white border border-[#D4AF37]/20 px-3 py-1.5 rounded-full cursor-pointer hover:bg-zinc-50"
                >
                  Close
                </button>
              </div>

              {/* Smart tip/alert inside mobile drawer */}
              <div className="p-3 bg-white border border-[#D4AF37]/20 rounded-xl text-[10px] leading-relaxed italic text-[#7A6B5D] border-l-4 border-[#A11D33] mb-3">
                🛡️ <strong>Alankara Assist:</strong> “Our model recommends scheduling your trial at least 3 weeks before the mehndi night.”
              </div>

              {/* Chat Container Wrapper (Sized elegantly) */}
              <div className="h-[420px] flex flex-col min-h-0 bg-white rounded-2xl overflow-hidden border border-[#D4AF37]/10" id="mobile-chatbot-wrapper">
                <AiAssistant
                  userBudget={userProfile.budget}
                  weddingDate={userProfile.weddingDate}
                  beautyPreference={userProfile.beautyPreference}
                />
              </div>
            </div>
          </div>
        )}

      </div>

      {/* FOOTER BAR */}
      <footer className="py-12 bg-[#A11D33] text-white flex flex-col gap-8 px-6 lg:px-12 border-t border-[#D4AF37]/20 relative z-30">
        <div className="flex flex-col md:flex-row gap-8 justify-between items-center md:items-start">
          
          {/* Brand & Social Column */}
          <div className="text-[10px] tracking-[0.2em] font-medium uppercase space-y-3.5 text-center md:text-left max-w-sm">
            <div className="font-serif tracking-widest text-[#D4AF37] text-sm sm:text-base font-bold flex flex-wrap items-center justify-center md:justify-start gap-1.5 sm:gap-2">
              <span>ALANKARA</span>
              <span className="hidden sm:inline text-white/40">•</span>
              <span className="text-white text-xs sm:text-sm tracking-[0.1em] font-sans font-normal">THE ART OF BRIDAL BEAUTY</span>
            </div>

            <p className="normal-case tracking-normal text-zinc-300 text-xs leading-relaxed max-w-xs hidden sm:block">
              Connecting modern brides with Delhi NCR’s premier pre-vetted beauty artists, luxury hair experts, and premium henna master craftsmen.
            </p>

            {/* Premium Animated Social Channels next to company details */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 py-1 normal-case tracking-normal">
              <a 
                href="#facebook" 
                className="flex items-center gap-1.5 bg-white/10 hover:bg-[#1877F2]/25 border border-white/15 hover:border-[#1877F2]/45 rounded-full px-2.5 py-1 text-[10px] font-medium text-white transition-all duration-300 transform hover:scale-105 active:scale-95 hover:animate-none group cursor-pointer"
                onClick={(e) => { e.preventDefault(); alert("Welcome to Alankara's Royal Facebook Page!"); }}
              >
                <Facebook size={12} className="text-white group-hover:text-[#1877F2] transition-colors" />
                <span>fb.com/alankarabeauty</span>
              </a>
              <a 
                href="#twitter" 
                className="flex items-center gap-1.5 bg-white/10 hover:bg-[#1DA1F2]/25 border border-white/15 hover:border-[#1DA1F2]/45 rounded-full px-2.5 py-1 text-[10px] font-medium text-white transition-all duration-300 transform hover:scale-105 active:scale-95 hover:animate-none group cursor-pointer"
                onClick={(e) => { e.preventDefault(); alert("Welcome to Alankara's Royal Twitter / X Feed!"); }}
              >
                <Twitter size={12} className="text-white group-hover:text-[#1DA1F2] transition-colors" />
                <span>@alankarabeauty</span>
              </a>
              <a 
                href="#instagram" 
                className="flex items-center gap-1.5 bg-white/10 hover:bg-[#E1306C]/25 border border-white/15 hover:border-[#E1306C]/45 rounded-full px-2.5 py-1 text-[10px] font-medium text-white transition-all duration-300 transform hover:scale-105 active:scale-95 hover:animate-none group cursor-pointer"
                onClick={(e) => { e.preventDefault(); alert("Welcome to Alankara's Royal Instagram Gallery!"); }}
              >
                <Instagram size={12} className="text-white group-hover:text-[#E1306C] transition-colors" />
                <span>@alankarabeauty</span>
              </a>
            </div>
          </div>

          {/* Core Contact Info Column with LARGER, MORE VISIBLE text */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold">Royal Concierge Inquiries</span>
            <div className="bg-[#5B0F19] border border-[#D4AF37]/35 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row gap-4 sm:gap-6 items-center shadow-md">
              <a 
                href="tel:+919811234567" 
                className="flex items-center gap-2.5 text-sm sm:text-base font-bold text-[#FFF3D1] hover:text-[#D4AF37] transition-all tracking-wide group"
              >
                <div className="w-8 h-8 rounded-full bg-[#A11D33] flex items-center justify-center text-[#D4AF37] border border-[#D4AF37]/20 group-hover:scale-110 transition-transform">
                  <Phone size={14} />
                </div>
                <span>+91 98112 34567</span>
              </a>
              <div className="hidden sm:block w-[1px] h-8 bg-[#D4AF37]/25" />
              <a 
                href="mailto:contact@alankara.in" 
                className="flex items-center gap-2.5 text-sm sm:text-base font-bold text-[#FFF3D1] hover:text-[#D4AF37] transition-all tracking-wide group"
              >
                <div className="w-8 h-8 rounded-full bg-[#A11D33] flex items-center justify-center text-[#D4AF37] border border-[#D4AF37]/20 group-hover:scale-110 transition-transform">
                  <Send size={14} />
                </div>
                <span>contact@alankara.in</span>
              </a>
            </div>
            <span className="text-[9px] text-[#D4AF37]/80 tracking-wide font-mono mt-1 text-center md:text-left">
              📍 GK-2, New Delhi, India — Available 24/7 for Elite Registered Brides
            </span>
          </div>

          {/* Newsletter Form */}
          <div className="flex flex-col gap-3 items-center md:items-start">
            <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold">Digital Bridal Chronicle</span>
            <form 
              className="flex items-center gap-2"
              aria-label="Newsletter subscription"
              onSubmit={(e) => {
                e.preventDefault();
                if (!newsletterEmail.trim()) return;
                alert(`Thank you! Dispatched digital bridal chronicle subscription successfully to ${newsletterEmail}`);
                setNewsletterEmail("");
              }}
            >
              <input
                type="email"
                placeholder="bride@alankara.in"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="bg-[#631017] border border-[#D4AF37]/20 rounded-lg px-3 py-2 text-xs w-44 text-white outline-none placeholder-zinc-300 focus:border-[#D4AF37]/60 transition-all font-mono"
                required
              />
              <button 
                type="submit" 
                className="bg-[#D4AF37] hover:bg-[#C19A2E] text-[#A11D33] px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Join
              </button>
            </form>
          </div>

        </div>

        {/* Separator */}
        <div className="w-full h-[1px] bg-[#D4AF37]/15" />

        {/* Bottom Bar: Interactive Terms and Privacy Controls */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between text-[10px] sm:text-xs uppercase tracking-widest text-zinc-300">
          <div className="flex gap-6">
            <button 
              onClick={() => setIsTermsOpen(true)}
              className="hover:text-[#D4AF37] transition-colors cursor-pointer font-bold focus:outline-none flex items-center gap-1 hover:underline"
            >
              <span>Terms of Service</span>
              <span className="text-[#D4AF37]/60">•</span>
            </button>
            <button 
              onClick={() => setIsPrivacyOpen(true)}
              className="hover:text-[#D4AF37] transition-colors cursor-pointer font-bold focus:outline-none flex items-center gap-1 hover:underline"
            >
              <span>Privacy Concierge</span>
              <span className="text-[#D4AF37]/60">•</span>
            </button>
          </div>
          <div className="flex items-center gap-2 text-[9px] text-[#D4AF37]">
            <BadgeCheck size={12} />
            <span className="font-serif italic font-medium normal-case tracking-wide">Elite Royal Registry Partner — Verified Bookings Only</span>
          </div>
        </div>
      </footer>

      {/* MODAL OVERLAYS */}

      {/* RETAIN LOGGED IN / AUTH MODAL */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={(name, email) => {
          setUserProfile((prev) => ({ ...prev, name: name, email: email }));
          setUserLogged(true);
        }}
      />

      {/* SELECTIVE APPOINTMENT BOOKING PROCESS MODAL */}
      {selectedVendorForBooking && (
        <BookingModal
          isOpen={!!selectedVendorForBooking}
          onClose={() => setSelectedVendorForBooking(null)}
          vendor={selectedVendorForBooking}
          userName={userProfile.name}
          userEmail={userProfile.email}
          onBookingCreated={handleBookingCreated}
        />
      )}

      {/* Terms of Service Modal */}
      <AnimatePresence>
        {isTermsOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsTermsOpen(false)}
              className="absolute inset-0 bg-black/75 backdrop-blur-md"
            />
            {/* Content Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-[#FAF6F0] border-2 border-[#D4AF37] rounded-3xl p-6 sm:p-8 max-w-lg w-full relative z-10 shadow-[0_24px_50px_rgba(0,0,0,0.3)] text-zinc-800 overflow-hidden"
            >
              {/* Decorative corners */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#D4AF37]/50 rounded-tl-2xl" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#D4AF37]/50 rounded-tr-2xl" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#D4AF37]/50 rounded-bl-2xl" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#D4AF37]/50 rounded-br-2xl" />

              <div className="flex justify-between items-center pb-4 border-b border-[#D4AF37]/25 mb-5">
                <div className="flex items-center gap-2">
                  <BadgeInfo className="text-[#A11D33]" size={18} />
                  <h3 className="font-serif text-lg font-bold tracking-wide text-zinc-900">Terms of Royal Service</h3>
                </div>
                <button
                  onClick={() => setIsTermsOpen(false)}
                  className="w-8 h-8 rounded-full bg-zinc-100 hover:bg-[#A11D33]/10 text-zinc-500 hover:text-[#A11D33] flex items-center justify-center transition-colors font-extrabold cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2 text-xs sm:text-sm leading-relaxed text-zinc-700">
                <div className="p-3 bg-[#FFF0F2] rounded-xl border border-[#F3C2CC]/50">
                  <p className="font-serif italic font-bold text-[#A11D33]">“Alankara secures premier craftsmanship so you experience pristine beauty with absolute certainty.”</p>
                </div>
                <div>
                  <h4 className="font-bold text-zinc-900 uppercase tracking-widest text-[10px] text-[#A11D33] mb-1">1. Royal Bridal Trust</h4>
                  <p>Every bride scheduling via Alankara is entitled to one complimentary pre-consultation mapping with our Elite Concierge matchmakers to direct your bridal schedule flawlessly.</p>
                </div>

                <div>
                  <h4 className="font-bold text-zinc-900 uppercase tracking-widest text-[10px] text-[#A11D33] mb-1">2. Secure Reservation & Refunds</h4>
                  <p>Booking down-payments are securely processed. Alankara guarantees 100% full refund policy or reservation modification if canceled at least 15 days before the pre-scheduled session.</p>
                </div>

                <div>
                  <h4 className="font-bold text-zinc-900 uppercase tracking-widest text-[10px] text-[#A11D33] mb-1">3. Dual-Tier Verification</h4>
                  <p>All featured craftsmen, designers, and salons operate under the Alankara Dual-Tier Admin screening, validating rigorous hygiene, licensing, and professional master heritage.</p>
                </div>

                <div>
                  <h4 className="font-bold text-zinc-900 uppercase tracking-widest text-[10px] text-[#A11D33] mb-1">4. Safety Backups</h4>
                  <p>In the highly improbable circumstance that an artist encounters emergency cancellations, Alankara instantly schedules an equal or higher-status alternate artist from our reserve tier list.</p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#D4AF37]/25 flex justify-end">
                <button
                  onClick={() => setIsTermsOpen(false)}
                  className="px-6 py-2.5 bg-[#A11D33] hover:bg-[#801424] text-white text-xs font-bold uppercase tracking-widest rounded-full shadow-lg transition-all active:scale-95 cursor-pointer"
                >
                  I Understand & Accept
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Privacy Concierge Modal */}
      <AnimatePresence>
        {isPrivacyOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsPrivacyOpen(false)}
              className="absolute inset-0 bg-black/75 backdrop-blur-md"
            />
            {/* Content Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-[#FAF6F0] border-2 border-[#D4AF37] rounded-3xl p-6 sm:p-8 max-w-lg w-full relative z-10 shadow-[0_24px_50px_rgba(0,0,0,0.3)] text-zinc-800 overflow-hidden"
            >
              {/* Decorative corners */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#D4AF37]/50 rounded-tl-2xl" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#D4AF37]/50 rounded-tr-2xl" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#D4AF37]/50 rounded-bl-2xl" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#D4AF37]/50 rounded-br-2xl" />

              <div className="flex justify-between items-center pb-4 border-b border-[#D4AF37]/25 mb-5">
                <div className="flex items-center gap-2">
                  <BookOpen className="text-[#A11D33]" size={18} />
                  <h3 className="font-serif text-lg font-bold tracking-wide text-zinc-900">Privacy Concierge Guarantee</h3>
                </div>
                <button
                  onClick={() => setIsPrivacyOpen(false)}
                  className="w-8 h-8 rounded-full bg-zinc-100 hover:bg-[#A11D33]/10 text-zinc-500 hover:text-[#A11D33] flex items-center justify-center transition-colors font-extrabold cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2 text-xs sm:text-sm leading-relaxed text-zinc-700">
                <div className="p-3 bg-[#FFF0F2] rounded-xl border border-[#F3C2CC]/50">
                  <p className="font-serif italic font-bold text-[#A11D33]">“Alankara holds your digital beauty assets, booking values, and styling data under absolute biometric confidentiality.”</p>
                </div>
                <div>
                  <h4 className="font-bold text-zinc-900 uppercase tracking-widest text-[10px] text-[#A11D33] mb-1">1. Absolute Encryption</h4>
                  <p>All personal contacts, wedding timelines, look preferences, and trial specifications are safe-kept. No external marketing systems can crawl your bridal files.</p>
                </div>

                <div>
                  <h4 className="font-bold text-zinc-900 uppercase tracking-widest text-[10px] text-[#A11D33] mb-1">2. Safe Consultation Handshake</h4>
                  <p>Individual cell numbers or private e-addresses are only provided to artists you explicitly book, preventing speculative cold-calling or listing harassment.</p>
                </div>

                <div>
                  <h4 className="font-bold text-zinc-900 uppercase tracking-widest text-[10px] text-[#A11D33] mb-1">3. Biometric Look Deletion</h4>
                  <p>AI Virtual Looks or photo uploads in our immersive digital studio are never trained on by third-party image systems. You can permanently wipe these uploads with a single tap.</p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#D4AF37]/25 flex justify-end">
                <button
                  onClick={() => setIsPrivacyOpen(false)}
                  className="px-6 py-2.5 bg-[#A11D33] hover:bg-[#801424] text-white text-xs font-bold uppercase tracking-widest rounded-full shadow-lg transition-all active:scale-95 cursor-pointer"
                >
                  Acknowledge Guarantee
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
