import React, { useState } from "react";
import { Check, ShieldCheck, Star } from "lucide-react";

interface PackageProps {
  onSelectPackage: (packageName: string, packagePrice: number) => void;
}

export default function PackagesComparison({ onSelectPackage }: PackageProps) {
  const [selectedTab, setSelectedTab] = useState<"Silver" | "Gold" | "Platinum">("Gold");

  const packages = [
    {
      name: "Silver Package",
      id: "Silver",
      price: 45000,
      description: "Ideal for intimate family ceremonies or minimalist elegant profiles.",
      features: [
        "Premium HD Bridal Makeup Session",
        "Classic Indian Hair Bun or Jasmine braids",
        "Sari or Chunni draping with perfect alignment",
        "Individual Mink Eyelashes",
        "Pre-bridal video consulting slot"
      ],
      leadTime: "30-day Booking Lead required"
    },
    {
      name: "Gold Package",
      id: "Gold",
      price: 75000,
      description: "Extravagant premium bridal selection with specialized Mehendi design services included.",
      features: [
        "Airbrush or Ultra HD Bridal Makeup by registered elite expert",
        "Detailed Traditional intricate Rajasthani Full Mehendi (Hands & Feet)",
        "Signature Jasmine Hair Couture styling with real florals",
        "Simulated 3D look consulting slot & skin hydration ritual",
        "Bridesmaid hair & makeup complimentary bundle (1 Person)"
      ],
      isFeatured: true,
      leadTime: "60-day Booking Lead recommended"
    },
    {
      name: "Platinum Package",
      id: "Platinum",
      price: 120000,
      description: "Complete royal bridal spa overhaul. Zero compromise luxury for magnificent heritage celebrations.",
      features: [
        "Celebrity Makeup masterclass artist (Meera Sakhrani studio line)",
        "Complete hand-drawn custom story Mehendi designs",
        "Royal Ayurvedic (Ubtan) Bridal body polish & Kaya Clinique signature facial",
        "Advanced swarovski nail extensions & premium gold leaf massage",
        "Complementary styling prep for the Mother of the Bride & Maid of honor",
        "Emergency Last-Minute concierge phone support line available"
      ],
      leadTime: "90-day booking priority line"
    }
  ];

  return (
    <div className="bg-white rounded-3xl border border-rose-gold/20 p-6 md:p-8 shadow-xs">
      {/* Title */}
      <div className="text-center max-w-xl mx-auto mb-10">
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B76E79] bg-soft-blush px-3 py-1 rounded-full">
          Curated Bridal Masterpieces
        </span>
        <h2 className="font-serif text-3xl text-zinc-900 mt-3 tracking-wide">Premium Bridal Packages</h2>
        <p className="text-xs text-zinc-500 mt-2">
          Compare our luxury tiers designed to address every aspect of your wedding look coordination.
        </p>
      </div>

      {/* Package Tabs for Mobile Comparison / Focus Toggle */}
      <div className="flex justify-center gap-2 mb-8 bg-zinc-50 p-1.5 rounded-xl max-w-md mx-auto border border-zinc-100">
        {packages.map((pkg) => (
          <button
            key={pkg.id}
            onClick={() => setSelectedTab(pkg.id as any)}
            className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-colors cursor-pointer ${
              selectedTab === pkg.id
                ? "bg-luxury-red text-white shadow-xs"
                : "text-zinc-500 hover:text-zinc-800"
            }`}
          >
            {pkg.name.split(" ")[0]}
          </button>
        ))}
      </div>

      {/* Side-by-Side Desktop Grid (Also responds to Tab selection on small screens) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {packages.map((pkg) => {
          const isSelected = selectedTab === pkg.id;
          return (
            <div
              key={pkg.id}
              className={`rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 border ${
                pkg.isFeatured 
                  ? "border-[#A11D33] bg-[#FAF6F0]/20 shadow-md ring-1 ring-[#A11D33]/30" 
                  : "border-zinc-100 bg-white hover:border-[#D4AF37]/50"
              } ${
                isSelected ? "block" : "hidden lg:flex"
              }`}
            >
              <div>
                {/* Featured Badge rendered inline inside card to prevent any absolute overlapping */}
                {pkg.isFeatured && (
                  <div className="mb-4 bg-gradient-to-r from-luxury-red to-luxury-red-dark text-white text-[9px] font-extrabold tracking-widest px-3 py-1.5 rounded-full uppercase flex items-center justify-center gap-1 shadow-xs">
                    <Star size={10} className="fill-white" />
                    <span>Most Preferred Royal Choice</span>
                  </div>
                )}

                <span className="text-xs font-semibold text-[#7A6B5D] uppercase tracking-widest">{pkg.name}</span>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-serif font-light text-luxury-red">₹{pkg.price.toLocaleString("en-IN")}</span>
                  <span className="text-zinc-500 text-xs font-normal"> / Complete package</span>
                </div>
                <p className="text-xs text-zinc-500 mt-3 leading-relaxed">{pkg.description}</p>

                {/* Features List */}
                <ul className="mt-6 space-y-3">
                  {pkg.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-zinc-700">
                      <Check size={14} className="text-rose-gold mt-0.5 flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Package Select Trigger button */}
              <div className="mt-8 pt-4 border-t border-zinc-100">
                <button
                  onClick={() => onSelectPackage(pkg.name, pkg.price)}
                  className={`w-full py-3 text-xs uppercase font-bold tracking-widest rounded-xl transition-all cursor-pointer ${
                    pkg.isFeatured
                      ? "bg-luxury-red text-white hover:bg-luxury-red-dark shadow-xs"
                      : "bg-zinc-50 hover:bg-zinc-100 text-zinc-700 border border-zinc-200"
                  }`}
                >
                  Configure {pkg.name.split(" ")[0]} Look
                </button>
                <span className="block text-center text-[9px] uppercase tracking-wider text-zinc-400 mt-2">
                  {pkg.leadTime}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
