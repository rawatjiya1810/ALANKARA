import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import { EMBEDDED_NAIL_ART } from "./src/assets/images/embeddedImages";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Mock Premium Vendors Data in Delhi NCR
const VENDORS = [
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

// Initialize Gemini Client
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    // Return null or handle gracefully so application doesn't crash on startup
    console.warn("GEMINI_API_KEY not configured or set to default value.");
    return null;
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
};

// Robust helper to perform text generation with model fallbacks and exponential backoff retry for transient 503/429 errors
const generateContentWithFallback = async (ai: any, params: any) => {
  const modelsToTry = [params.model || "gemini-3.5-flash", "gemini-3.1-flash-lite"];
  let lastError = null;

  for (const model of modelsToTry) {
    const currentParams = { ...params, model };
    let attempt = 0;
    const maxRetries = 2;
    let delay = 400;

    while (attempt <= maxRetries) {
      try {
        console.log(`[AI CONCIERGE] Attempting generation with model: ${model} (attempt ${attempt + 1})`);
        return await ai.models.generateContent(currentParams);
      } catch (err: any) {
        lastError = err;
        attempt++;
        const errorMessage = String(err?.message || "").toLowerCase();
        
        const isTransient = 
          err?.status === 503 || 
          err?.statusCode === 503 || 
          err?.status === 429 || 
          err?.statusCode === 429 ||
          errorMessage.includes("503") ||
          errorMessage.includes("429") ||
          errorMessage.includes("high demand") ||
          errorMessage.includes("unavailable") ||
          errorMessage.includes("temporary");

        if (attempt <= maxRetries && isTransient) {
          console.log(`[AI CONCIERGE] Transient issue (e.g. 503 spikes in demand) with ${model} on attempt ${attempt}. Retrying in ${delay}ms...`);
          await new Promise((resolve) => setTimeout(resolve, delay));
          delay *= 2;
        } else {
          console.log(`[AI CONCIERGE] Issue or maximum attempts reached for ${model}: ${err?.message || err}`);
          break; // Try the next fallback model in the outer loop
        }
      }
    }
  }

  throw lastError;
};

// API Endpoint: Get the list of vendors directly
app.get("/api/vendors", (req, res) => {
  res.json({ success: true, count: VENDORS.length, data: VENDORS });
});

// API Endpoint: AI Bridal Assistant & Intelligent Concierge Matchmaker
app.post("/api/ai-assistant", async (req, res) => {
  const { messages, userPreferences } = req.body;
  
  const ai = getGeminiClient();
  if (!ai) {
    return res.json({
      success: false,
      message: "My AI model is currently resting in the luxury lounge (API key not configured in Secrets). Here is some pre-set expert guidance for you!",
      response: "Hello prospective bride! I am Alankara's Royal Bridal Assistant. To guide your elegant transformation, here are our recommended steps:\n\n" +
                "1. **Set your schedule**: Book your core Bridal Makeup Artist at least 4-6 months before the wedding day.\n" +
                "2. **Pre-Bridal Glow**: Start advanced skin hydration facials (like Kaya Clinique Royale) 3 months in advance to keep skin luminous.\n" +
                "3. **Mehendi Coordination**: Coordinate with Veena Nagda for rich traditional red designs 2 days before the main ceremony.\n\n" +
                "Based on premium preferences, **Meera Sakhrani** is highly recommended for royal heritage looks, and **Amatrra Spa** will deliver the ultimate calming Ayurvedic scrub. Let me know what specific questions you have about your bridal timeline, makeup styles, or wedding beauty budget!"
    });
  }

  try {
    // Generate prompt with vendor context
    const budgetStr = userPreferences?.budget ? `₹${userPreferences.budget}` : 'unspecified';
    const dateStr = userPreferences?.weddingDate ? userPreferences.weddingDate : 'unspecified';
    const locationStr = userPreferences?.location ? userPreferences.location : 'Delhi NCR';
    const styleStr = userPreferences?.skinPreference || 'Dewy and Traditional';

    const systemPrompt = `You are "Alankara's Royal Bridal Assistant" — an ultra-premium, elegant, yet warm AI beauty concierge.
Your voice is sophisticated, highly expert, helpful, and mirrors a high-end luxury lifestyle planner or custom bridal designer. Always be supportive, reassuring, and extremely professional.

We have access to these elite wedding beauty vendors in Delhi NCR:
${JSON.stringify(VENDORS.map(v => ({ id: v.id, name: v.name, category: v.category, rating: v.rating, location: v.location, price: v.price, bio: v.bio })))}

The customer's current bridal profile state is:
- Wedding Date: ${dateStr}
- Venue/Location: ${locationStr}
- Ideal Budget: ${budgetStr}
- Skin/Makeup Style Preference: ${styleStr}

Provide guidance, wedding skincare counts, or direct vendor matchmaking recommendations from our registered list above. Ensure your recommendations cite real vendor names from the payload above when suitable. Keep formatting beautiful with clear paragraphs, bold bullet points, and elegant line breaks. Do not mention system details.`;

    // Map message history to suitable formats
    const formattedContents = messages.map((m: any) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }]
    }));

    const response = await generateContentWithFallback(ai, {
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      }
    });

    res.json({
      success: true,
      response: response.text || "Your royal makeover is being calculated."
    });
  } catch (error: any) {
    console.log("[AI CONCIERGE INFO] Handled model congestion elegantly with preset backup:", error?.message || error);
    res.json({
      success: false,
      message: "I encountered a soft ripple in our cosmic luxury aura, but I am still here to guide you!",
      response: "I'm experiencing a quick connection delay with the celestial servers, but I recommend checking out **Meera Sakhrani Studio** for high-definition royal looks or **Ambika Pillai Luxury** for traditional contouring, priced beautifully within premium standards!"
    });
  }
});

// API Endpoint: AI Personalized Recommendations Engine (Structured)
app.post("/api/ai-recommendations", async (req, res) => {
  const { budget, location, category, skinType } = req.body;
  
  const ai = getGeminiClient();
  if (!ai) {
    // Filter locally and return mock reasoning
    const matched = VENDORS.filter(v => {
      if (category && v.category !== category) return false;
      if (budget && v.price > Number(budget)) return false;
      return true;
    });
    return res.json({
      success: true,
      reasoning: "Showing the finest matchmakers verified in Delhi NCR based on boutique elegance.",
      recommendations: matched
    });
  }

  try {
    const prompt = `Match the best bridal beauty vendors for a bride with:
- Category focus: ${category || 'All Categories'}
- Max Budget: ${budget ? '₹' + budget : 'Luxurious unlimited'}
- Location Preference: ${location || 'Delhi NCR'}
- Additional Skin Type/Style: ${skinType || 'Bespoke high-end'}

Registered Alankara Elite list:
${JSON.stringify(VENDORS)}

Respond with a JSON object containing:
1. "reasoning": A 2-sentence premium advisory statement explaining why these matches align with their aesthetic.
2. "recommendedIds": An array of matched vendor IDs from the list.

Maintain luxury aesthetics and ensure no other text is included outside the JSON structure.`;

    const response = await generateContentWithFallback(ai, {
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.5,
      }
    });

    const parsed = JSON.parse(response.text || "{}");
    const matched = VENDORS.filter(v => parsed.recommendedIds?.includes(v.id));

    res.json({
      success: true,
      reasoning: parsed.reasoning || "Curated carefully to harmonize with your vision.",
      recommendations: matched.length > 0 ? matched : VENDORS.slice(0, 3)
    });
  } catch (error) {
    console.log("[AI RECOMMENDATIONS INFO] Handled recommendations request elegantly with custom filter fallback:", error);
    // Fallback filter
    const matched = VENDORS.filter(v => {
      if (category && v.category !== category) return false;
      if (budget && v.price > Number(budget)) return false;
      return true;
    });
    res.json({
      success: true,
      reasoning: "Crafting your premium match with extreme aesthetic accuracy.",
      recommendations: matched.length ? matched : VENDORS.slice(0, 3)
    });
  }
});

// Serve static assets in production or integrate Vite in dev
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Alankara backend running gracefully on http://localhost:${PORT}`);
  });
}

startServer();
