import React, { useState, useRef } from "react";
import { Sparkles, Upload, Shuffle, CheckCircle, RefreshCw, Sliders, Image as ImageIcon } from "lucide-react";

const MODELS = [
  { id: "m1", name: "Ananya (Warm Ivory)", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=600" },
  { id: "m2", name: "Pooja (Pearl Glow)", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=600" },
  { id: "m3", name: "Riya (Sand Beige)", image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=600" }
];

export default function VirtualLook() {
  const [selectedModel, setSelectedModel] = useState(MODELS[0]);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [stylePreset, setStylePreset] = useState("Royal Red");

  // Style attributes
  const [lipstickColor, setLipstickColor] = useState("#A11D33");
  const [blushLevel, setBlushLevel] = useState(30);
  const [bindiSize, setBindiSize] = useState(6);
  const [bindiColor, setBindiColor] = useState("#A11D33");
  const [lashLength, setLashLength] = useState(60);
  const [goldSparkles, setGoldSparkles] = useState(15);
  const [glossLevel, setGlossLevel] = useState(40);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const applyPreset = (presetName: string) => {
    setStylePreset(presetName);
    switch (presetName) {
      case "Royal Red":
        setLipstickColor("#A11D33");
        setBindiColor("#A11D33");
        setBlushLevel(45);
        setBindiSize(8);
        setLashLength(80);
        setGoldSparkles(40);
        setGlossLevel(30);
        break;
      case "Rose Gold Glass":
        setLipstickColor("#C48F93");
        setBindiColor("#D4AF37");
        setBlushLevel(25);
        setBindiSize(4);
        setLashLength(55);
        setGoldSparkles(10);
        setGlossLevel(85);
        break;
      case "Terracotta Traditional":
        setLipstickColor("#92400e");
        setBindiColor("#A11D33");
        setBlushLevel(35);
        setBindiSize(10);
        setLashLength(70);
        setGoldSparkles(25);
        setGlossLevel(15);
        break;
      case "Classic Champagne":
        setLipstickColor("#dec193");
        setBindiColor("#dec193");
        setBlushLevel(15);
        setBindiSize(0);
        setLashLength(90);
        setGoldSparkles(60);
        setGlossLevel(50);
        break;
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPhotoUrl(url);
    }
  };

  const randomizeLook = () => {
    const randomColors = ["#A11D33", "#C48F93", "#92400e", "#b91c1c", "#be185d", "#db2777"];
    const randomColor = randomColors[Math.floor(Math.random() * randomColors.length)];
    setLipstickColor(randomColor);
    setBlushLevel(Math.floor(Math.random() * 80) + 10);
    setBindiSize(Math.floor(Math.random() * 12));
    setLashLength(Math.floor(Math.random() * 60) + 40);
    setGoldSparkles(Math.floor(Math.random() * 80));
    setGlossLevel(Math.floor(Math.random() * 90) + 10);
  };

  const activeImage = photoUrl || selectedModel.image;

  return (
    <div className="bg-white rounded-3xl border border-rose-gold/20 p-6 md:p-8 shadow-xs">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-[#F5F1EE]">
        <div>
          <div className="flex items-center gap-1.5 text-luxury-red font-medium tracking-widest text-xs uppercase mb-1">
            <Sparkles className="animate-pulse" size={13} />
            <span>Virtual Beauty Studio</span>
          </div>
          <h2 className="font-serif text-3xl text-zinc-900 tracking-wide">AI Bridal Look Preview</h2>
          <p className="text-xs text-zinc-500 mt-1">
            Experiment with elite makeup formulas, traditional bindis, and gold leaf highlights.
          </p>
        </div>

        {/* Action Preset Buttons */}
        <div className="flex flex-wrap gap-2">
          {["Royal Red", "Rose Gold Glass", "Terracotta Traditional", "Classic Champagne"].map((preset) => (
            <button
              key={preset}
              onClick={() => applyPreset(preset)}
              className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                stylePreset === preset
                  ? "bg-luxury-red text-white shadow-xs"
                  : "bg-soft-blush/60 text-luxury-red hover:bg-rose-gold/10"
              }`}
            >
              {preset}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Interactive Canvas & Model Selection */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          
          {/* Main Visual Arena */}
          <div className="relative aspect-square md:aspect-video lg:aspect-square w-full rounded-2xl bg-zinc-50 border border-[#F5F1EE] overflow-hidden group">
            {/* Base Image */}
            <img 
              src={activeImage} 
              alt="Bridal simulation base" 
              className="w-full h-full object-cover transition-transform duration-700 select-none"
            />

            {/* Custom Overlay filters representing sliders */}
            {/* Lipstick overlay: mapped to small lips container absolute spot */}
            <div 
              className="absolute inset-0 pointer-events-none mix-blend-multiply opacity-20 transition-all duration-300"
              style={{
                backgroundColor: lipstickColor,
                maskImage: 'radial-gradient(ellipse at 50% 64%, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 12%)',
                WebkitMaskImage: 'radial-gradient(ellipse at 50% 64%, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 12%)'
              }}
            />
            {/* Lipstick Gloss shine overlay */}
            <div 
              className="absolute inset-0 pointer-events-none mix-blend-color-dodge transition-all duration-300"
              style={{
                background: `radial-gradient(ellipse at 50% 63%, rgba(255,255,255,${glossLevel/100}) 0%, rgba(255,255,255,0) 10%)`
              }}
            />

            {/* Blush cheeks overlay */}
            <div 
              className="absolute inset-0 pointer-events-none mix-blend-soft-light transition-all duration-300"
              style={{
                background: `radial-gradient(circle at 35% 55%, ${lipstickColor}88 0%, transparent 18%), radial-gradient(circle at 65% 55%, ${lipstickColor}88 0%, transparent 18%)`,
                opacity: blushLevel / 100
              }}
            />

            {/* Traditional Bindi custom absolute element */}
            {bindiSize > 0 && (
              <div 
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-xs flex items-center justify-center transition-all duration-300"
                style={{
                  top: "44.5%",
                  width: `${bindiSize + 2}px`,
                  height: `${bindiSize + 2}px`,
                  backgroundColor: bindiColor,
                  border: bindiSize > 6 ? "1px solid #D4AF37" : "none"
                }}
              >
                {/* Micro gold center for big bindis */}
                {bindiSize > 7 && (
                  <div className="w-1 h-1 rounded-full bg-champagne-gold" />
                )}
              </div>
            )}

            {/* Gold leaf sparkles overlay */}
            <div 
              className="absolute inset-0 pointer-events-none opacity-30 mix-blend-color-dodge transition-all duration-300"
              style={{
                backgroundImage: `radial-gradient(circle at 50% 40%, rgba(212,175,55,${goldSparkles/100}) 1px, transparent 1px)`,
                backgroundSize: '24px 24px'
              }}
            />

            {/* Ambient vignette shimmer */}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/40 via-transparent to-transparent pointer-events-none" />

            {/* Top Indicator Tags */}
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="bg-luxury-red text-white text-[9px] font-extrabold tracking-widest px-2.5 py-1 rounded-full uppercase shadow-xs">
                AI Preview Active
              </span>
              {photoUrl && (
                <span className="bg-zinc-900/80 text-white text-[9px] font-semibold px-2.5 py-1 rounded-full uppercase backdrop-blur-xs">
                  Your Upload
                </span>
              )}
            </div>

            <div className="absolute bottom-4 right-4 text-white text-[10px] bg-zinc-950/50 backdrop-blur-md px-3 py-1 rounded-md font-medium">
              Look: {stylePreset} Preset
            </div>
          </div>

          {/* Model Switcher & Upload */}
          <div className="flex flex-col sm:flex-row items-center gap-4 bg-zinc-50 p-4 rounded-xl border border-zinc-100">
            <div className="flex items-center gap-2 flex-grow">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#7A6B5D]">Model:</span>
              <div className="flex gap-2">
                {MODELS.map((model) => (
                  <button
                    key={model.id}
                    onClick={() => {
                      setSelectedModel(model);
                      setPhotoUrl(null);
                    }}
                    className={`px-2.5 py-1 text-[11px] rounded-md font-medium border transition-colors cursor-pointer ${
                      selectedModel.id === model.id && !photoUrl
                        ? "bg-white border-rose-gold text-luxury-red font-semibold shadow-xs"
                        : "bg-white border-zinc-100 text-zinc-500 hover:text-zinc-700"
                    }`}
                  >
                    {model.name.split(" ")[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Drag & Drop Upload Simulated Button */}
            <div className="flex items-center gap-2">
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileUpload} 
                accept="image/*" 
                className="hidden" 
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-zinc-100 text-zinc-700 text-xs rounded-lg border border-zinc-200 transition-colors cursor-pointer"
              >
                <Upload size={13} />
                <span>Upload Photo</span>
              </button>
              {photoUrl && (
                <button
                  onClick={() => setPhotoUrl(null)}
                  className="p-1 px-2 hover:bg-rose-50 text-rose-600 text-xs rounded-md transition-colors"
                  title="Clear custom photo"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

        </div>

        {/* Right Column: Custom Control Sliders */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div className="flex items-center gap-2 pb-2 border-b border-[#F5F1EE]">
              <Sliders size={16} className="text-[#7A6B5D]" />
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#7A6B5D]">Formula Customization</h4>
            </div>

            {/* Lipstick Hue Picker */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-zinc-500">Lipstick Tint</span>
                <span className="font-semibold text-luxury-red px-1 rounded-sm bg-rose-50" style={{ color: lipstickColor }}>
                  {lipstickColor}
                </span>
              </div>
              <div className="flex gap-2">
                {["#A11D33", "#C48F93", "#92400e", "#b91c1c", "#be185d", "#db2777", "#f43f5e", "#dec193"].map((col) => (
                  <button
                    key={col}
                    onClick={() => setLipstickColor(col)}
                    className="w-6 h-6 rounded-full border border-white shadow-xs transition-transform cursor-pointer hover:scale-110 flex-shrink-0"
                    style={{ backgroundColor: col }}
                  />
                ))}
              </div>
            </div>

            {/* Gloss levels */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-zinc-500">Gloss Finish Intensity</span>
                <span className="font-semibold text-zinc-700">{glossLevel}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={glossLevel} 
                onChange={(e) => setGlossLevel(Number(e.target.value))}
                className="w-full accent-luxury-red"
              />
            </div>

            {/* Cheek blush level */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-zinc-500">Cheek Blush Density</span>
                <span className="font-semibold text-zinc-700">{blushLevel}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={blushLevel} 
                onChange={(e) => setBlushLevel(Number(e.target.value))}
                className="w-full accent-luxury-red"
              />
            </div>

            {/* Traditional Bindi Diameter */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-zinc-500">Traditional Bindi Diameter</span>
                <span className="font-semibold text-zinc-700">{bindiSize === 0 ? "No Bindi" : `${bindiSize}mm`}</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="12" 
                value={bindiSize} 
                onChange={(e) => setBindiSize(Number(e.target.value))}
                className="w-full accent-luxury-red"
              />
              <div className="flex gap-2 mt-1">
                {["#A11D33", "#D4AF37", "#000000"].map((cb) => (
                  <button
                    key={cb}
                    onClick={() => {
                      setBindiColor(cb);
                      if (bindiSize === 0) setBindiSize(6);
                    }}
                    className="w-4 h-4 rounded-full border hover:scale-110 cursor-pointer"
                    style={{ backgroundColor: cb }}
                  />
                ))}
              </div>
            </div>

            {/* Luxury Gold Leaf Sparkles */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-zinc-500">24k Gold Leaf Shimmer</span>
                <span className="font-semibold text-zinc-700">{goldSparkles}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={goldSparkles} 
                onChange={(e) => setGoldSparkles(Number(e.target.value))}
                className="w-full accent-luxury-red"
              />
            </div>
          </div>

          {/* Randomizer & Reset Actions */}
          <div className="pt-4 border-t border-[#F5F1EE] flex gap-3">
            <button
              onClick={randomizeLook}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-zinc-900 text-white hover:bg-zinc-800 text-xs font-bold uppercase tracking-wider rounded-xl transition-colors cursor-pointer"
            >
              <Shuffle size={13} />
              <span>Randomize Look</span>
            </button>
            <button
              onClick={() => {
                applyPreset("Royal Red");
                setPhotoUrl(null);
              }}
              className="px-4 py-2.5 border border-zinc-200 text-zinc-500 hover:text-zinc-700 text-xs rounded-xl hover:bg-zinc-50 transition-colors flex items-center justify-center gap-1 cursor-pointer"
              title="Reset"
            >
              <RefreshCw size={13} />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
