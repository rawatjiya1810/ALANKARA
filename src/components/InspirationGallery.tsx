import React, { useState } from "react";
import { Heart, Sparkles, Filter, Eye } from "lucide-react";
import { InspirationItem } from "../types";

export default function InspirationGallery() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | "Makeup" | "Hairstyle" | "Mehendi">("All");
  const [items, setItems] = useState<InspirationItem[]>([
    {
      id: "i1",
      title: "Royal Crimson Lip with Glass Skin",
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=400",
      category: "Makeup",
      likes: 1240
    },
    {
      id: "i2",
      title: "Ornate Jasmine-Weaved Royal Bun",
      image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=400",
      category: "Hairstyle",
      likes: 852
    },
    {
      id: "i3",
      title: "Intricate Radha-Krishna Narrative Mehendi",
      image: "https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?q=80&w=400",
      category: "Mehendi",
      likes: 2190
    },
    {
      id: "i4",
      title: "Dewy Champagne Shimmer Palette",
      image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=400",
      category: "Makeup",
      likes: 1403
    },
    {
      id: "i5",
      title: "Bespoke Boho-Braid with Rose Gold Flakes",
      image: "https://images.unsplash.com/photo-1595853035070-59a39fe84de3?q=80&w=400",
      category: "Hairstyle",
      likes: 642
    },
    {
      id: "i6",
      title: "Geometric Mandala Intricate Henna",
      image: "https://images.unsplash.com/photo-1541256996761-85df2efaa164?q=80&w=400",
      category: "Mehendi",
      likes: 954
    }
  ]);
  const [likedIds, setLikedIds] = useState<string[]>([]);

  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (likedIds.includes(id)) {
      setLikedIds((prev) => prev.filter((item) => item !== id));
      setItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, likes: item.likes - 1 } : item))
      );
    } else {
      setLikedIds((prev) => [...prev, id]);
      setItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, likes: item.likes + 1 } : item))
      );
    }
  };

  const filteredItems = selectedCategory === "All" ? items : items.filter((item) => item.category === selectedCategory);

  return (
    <div className="bg-white rounded-3xl border border-rose-gold/20 p-6 md:p-8 shadow-xs">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 pb-6 border-b border-zinc-100">
        <div>
          <div className="flex items-center gap-1.5 text-luxury-red font-medium tracking-widest text-xs uppercase mb-1">
            <Sparkles className="animate-pulse" size={13} />
            <span>Digital Vision Board</span>
          </div>
          <h2 className="font-serif text-3xl text-zinc-900 tracking-wide font-light">
            Bridal <span className="text-luxury-red">Inspiration</span> Gallery
          </h2>
          <p className="text-xs text-zinc-500 mt-1">
            Exquisite couture templates curated across India’s leading premium wedding catalogs.
          </p>
        </div>

        {/* Categories filters */}
        <div className="flex flex-wrap gap-2">
          {(["All", "Makeup", "Hairstyle", "Mehendi"] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-luxury-red text-white shadow-xs"
                  : "bg-zinc-50 text-[#7A6B5D] hover:bg-[#D4AF37]/10"
              }`}
            >
              {cat === "All" ? "Browse All" : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of image cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => {
          const isLiked = likedIds.includes(item.id);
          return (
            <div
              key={item.id}
              className="group relative rounded-2xl overflow-hidden border border-zinc-100 bg-zinc-50 hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
            >
              {/* Image Area */}
              <div className="aspect-square relative overflow-hidden bg-zinc-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />

                {/* Shimmer gradient overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent opacity-60 transition-opacity" />

                {/* Floating tags */}
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur-xs text-luxury-red text-[9px] font-extrabold tracking-wider uppercase px-2.5 py-1 rounded-sm shadow-xs font-serif">
                    {item.category}
                  </span>
                </div>

                {/* Save / Like Trigger */}
                <button
                  onClick={(e) => handleLike(item.id, e)}
                  aria-label="Save look to favorites"
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center text-zinc-500 hover:text-luxury-red transition-all cursor-pointer active:scale-95 shadow-sm"
                >
                  <Heart
                    size={16}
                    className={`transition-colors duration-300 ${
                      isLiked ? "fill-luxury-red text-luxury-red" : "text-zinc-500"
                    }`}
                  />
                </button>

                {/* Quick actions info overlay visible on hover */}
                <div className="absolute inset-0 bg-zinc-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white text-xs tracking-wider uppercase font-bold flex items-center gap-1 bg-luxury-red/90 px-4 py-2 rounded-full cursor-pointer">
                    <Eye size={12} />
                    <span>Enlarge Look</span>
                  </span>
                </div>
              </div>

              {/* Title descriptive info */}
              <div className="p-4 bg-white flex justify-between items-center">
                <div>
                  <h4 className="font-serif text-sm text-zinc-800 line-clamp-1 group-hover:text-luxury-red transition-colors">
                    {item.title}
                  </h4>
                  <span className="text-[10px] text-[#7A6B5D] uppercase tracking-wider font-semibold">
                    Curated Alankara Elite
                  </span>
                </div>

                {/* Love counter */}
                <div className="flex items-center gap-1 text-zinc-500">
                  <Heart size={12} className="fill-zinc-300 text-zinc-300" />
                  <span className="text-xs font-medium font-serif">{item.likes}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
