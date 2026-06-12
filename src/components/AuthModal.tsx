import React, { useState } from "react";
import { X, Lock, Mail, User, Phone, CheckCircle2, ShieldCheck, Facebook, Twitter, Ghost } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (name: string, email: string) => void;
}

export default function AuthModal({ isOpen, onClose, onLoginSuccess }: AuthModalProps) {
  const [mode, setMode] = useState<"login" | "signup" | "otp" | "forgot">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [message, setMessage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!email || !password) {
      setErrorMsg("Please fill in all standard credentials.");
      return;
    }
    // Success simulation
    const userName = email.split("@")[0];
    const capitalized = userName.charAt(0).toUpperCase() + userName.slice(1);
    onLoginSuccess(capitalized, email);
    onClose();
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!name || !email || !phone || !password) {
      setErrorMsg("Please adorn all registration fields.");
      return;
    }
    // Go to simulated OTP
    setMode("otp");
    setMessage(`We have simulated an OTP transmission to +91 ${phone || "981xx xxxxx"}`);
  };

  const handleOtpVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const enteredOtp = otp.join("");
    if (enteredOtp.length < 4) {
      setErrorMsg("Please complete the 4-digit code.");
      return;
    }
    // Simulate successful login
    onLoginSuccess(name || "Gilded Royal Bride", email || "bride@alankara.in");
    setMessage(null);
    onClose();
  };

  const handleForgot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setErrorMsg("Please supply your registered email address.");
      return;
    }
    setMessage("Verification instructions dispatched successfully to your email!");
    setTimeout(() => {
      setMode("login");
      setMessage(null);
    }, 3000);
  };

  const handleSocialLogin = (platform: "facebook" | "twitter" | "snapchat") => {
    let userName = "Kiara Advani";
    let userEmail = "kiara@alankara.in";
    if (platform === "facebook") {
      userName = "Sanjana Kapoor";
      userEmail = "sanjana@facebook.com";
    } else if (platform === "twitter") {
      userName = "Ananya Panday";
      userEmail = "ananya@x.com";
    } else if (platform === "snapchat") {
      userName = "Rhea Mehra";
      userEmail = "rhea@snapchat.com";
    }
    onLoginSuccess(userName, userEmail);
    onClose();
  };

  const renderSocialButtons = () => (
    <div className="space-y-3 mt-4">
      <div className="relative flex py-1 items-center">
        <div className="flex-grow border-t border-zinc-100"></div>
        <span className="flex-shrink mx-3 text-[9px] text-zinc-400 font-bold uppercase tracking-widest">Or Continue With</span>
        <div className="flex-grow border-t border-zinc-100"></div>
      </div>
      <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={() => handleSocialLogin("facebook")}
          className="flex items-center justify-center gap-1 py-2 px-1 rounded-xl border border-zinc-100 hover:bg-zinc-50 hover:border-zinc-200 transition-all text-zinc-700 font-bold text-[10px] cursor-pointer"
          title="Connect with Facebook"
        >
          <Facebook size={12} className="text-[#1877F2] fill-[#1877F2]" />
          <span>Facebook</span>
        </button>
        <button
          type="button"
          onClick={() => handleSocialLogin("twitter")}
          className="flex items-center justify-center gap-1 py-2 px-1 rounded-xl border border-zinc-100 hover:bg-zinc-50 hover:border-zinc-200 transition-all text-zinc-700 font-bold text-[10px] cursor-pointer"
          title="Connect with Twitter"
        >
          <Twitter size={12} className="text-[#1DA1F2] fill-[#1DA1F2]" />
          <span>Twitter</span>
        </button>
        <button
          type="button"
          onClick={() => handleSocialLogin("snapchat")}
          className="flex items-center justify-center gap-1 py-2 px-1 rounded-xl border border-zinc-100 hover:bg-zinc-50 hover:border-zinc-200 transition-all text-zinc-700 font-bold text-[10px] cursor-pointer"
          title="Connect with Snapchat"
        >
          <Ghost size={12} className="text-[#FFCD00] fill-[#FFFC00]" />
          <span>Snapchat</span>
        </button>
      </div>
    </div>
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-zinc-950/60 backdrop-blur-xs"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md max-h-[90vh] overflow-y-auto rounded-2xl border border-[#D4AF37]/30 bg-white p-6 sm:p-8 shadow-2xl scrollbar-thin">
        {/* Background glow lines */}
        <div className="absolute -top-16 -right-16 h-32 w-32 rounded-full bg-luxury-red/5 blur-xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 h-32 w-32 rounded-full bg-champagne-gold/10 blur-xl pointer-events-none" />

        {/* Header */}
        <div className="relative mb-6 flex justify-between items-start">
          <div>
            <h3 className="font-serif text-2xl tracking-wide text-luxury-red">
              {mode === "login" && "Welcome to Alankara"}
              {mode === "signup" && "Begin Your Journey"}
              {mode === "otp" && "Royal Verification"}
              {mode === "forgot" && "Recover Account"}
            </h3>
            <p className="text-xs text-zinc-500 mt-1">
              {mode === "login" && "Enter your credentials to manage your bridal arrangements."}
              {mode === "signup" && "Join India's most exclusive curated bridal beauty list."}
              {mode === "otp" && "Confirm your mobile token for immediate bookings."}
              {mode === "forgot" && "Re-establish secure access to your concierge."}
            </p>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-full text-zinc-400 hover:text-zinc-600 hover:bg-zinc-100 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Message Banner */}
        {message && (
          <div className="mb-4 p-3 bg-emerald-50 text-emerald-800 rounded-lg text-xs flex items-center gap-2 border border-emerald-100">
            <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0" />
            <span>{message}</span>
          </div>
        )}

        {/* Error Banner */}
        {errorMsg && (
          <div className="mb-4 p-3 bg-rose-50 text-rose-800 rounded-lg text-xs flex items-center gap-2 border border-rose-100">
            <X size={16} className="text-rose-600 flex-shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Forms */}
        {mode === "login" && (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-zinc-600 mb-1.5 uppercase tracking-wider">Email Address</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-3.5 text-rose-gold" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. bride@alankara.in" 
                  required
                  className="w-full bg-white text-zinc-800 pl-10 pr-4 py-2.5 rounded-xl border border-rose-gold/20 focus:border-luxury-red focus:outline-hidden text-sm shadow-xs transition-all"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-xs font-medium text-zinc-600 uppercase tracking-wider">Password</label>
                <button 
                  type="button" 
                  onClick={() => setMode("forgot")}
                  className="text-xs text-rose-gold hover:text-luxury-red font-medium"
                >
                  Forgot?
                </button>
              </div>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-3.5 text-rose-gold" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="******" 
                  required
                  className="w-full bg-white text-zinc-800 pl-10 pr-4 py-2.5 rounded-xl border border-rose-gold/20 focus:border-luxury-red focus:outline-hidden text-sm shadow-xs transition-all"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <button 
                type="submit"
                className="w-full bg-gradient-to-r from-luxury-red to-luxury-red-dark hover:from-luxury-red-dark hover:to-luxury-red text-white py-3 rounded-xl font-medium text-sm shadow-lg shadow-luxury-red/20 transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                Access Luxury Portal
              </button>

              <div className="relative flex py-1 items-center">
                <div className="flex-grow border-t border-zinc-100"></div>
                <span className="flex-shrink mx-3 text-[9px] text-zinc-400 font-bold uppercase tracking-widest">Demo Access</span>
                <div className="flex-grow border-t border-zinc-100"></div>
              </div>

              <button 
                type="button"
                onClick={() => {
                  onLoginSuccess("Priyal Sharma", "priyal@gmail.com");
                  onClose();
                }}
                className="w-full bg-[#F5F1EE] text-[#A11D33] hover:bg-[#EAE1DA] py-2.5 rounded-xl font-bold text-xs shadow-xs transition-all border border-[#D4AF37]/20 uppercase tracking-wider cursor-pointer"
              >
                ✨ One-Click Auto Login
              </button>
            </div>

            {renderSocialButtons()}

            <div className="text-center mt-4">
              <span className="text-xs text-zinc-500">New to Alankara? </span>
              <button 
                type="button" 
                onClick={() => setMode("signup")}
                className="text-xs text-luxury-red hover:underline font-semibold"
              >
                Create Bridal Account
              </button>
            </div>
          </form>
        )}

        {mode === "signup" && (
          <form onSubmit={handleSignup} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-zinc-600 mb-1.5 uppercase tracking-wider">Full Name</label>
              <div className="relative">
                <User size={16} className="absolute left-3 top-3.5 text-rose-gold" />
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Priyal Sharma" 
                  required
                  className="w-full bg-white text-zinc-800 pl-10 pr-4 py-2.5 rounded-xl border border-rose-gold/20 focus:border-luxury-red focus:outline-hidden text-sm shadow-xs transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-600 mb-1.5 uppercase tracking-wider">Email Address</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-3.5 text-rose-gold" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. priyal@gmail.com" 
                  required
                  className="w-full bg-white text-zinc-800 pl-10 pr-4 py-2.5 rounded-xl border border-rose-gold/20 focus:border-luxury-red focus:outline-hidden text-sm shadow-xs transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-600 mb-1.5 uppercase tracking-wider">Phone Number</label>
              <div className="relative">
                <Phone size={16} className="absolute left-3 top-3.5 text-rose-gold" />
                <input 
                  type="tel" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 9811234567" 
                  required
                  className="w-full bg-white text-zinc-800 pl-10 pr-4 py-2.5 rounded-xl border border-rose-gold/20 focus:border-luxury-red focus:outline-hidden text-sm shadow-xs transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-600 mb-1.5 uppercase tracking-wider">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-3.5 text-rose-gold" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Setup secure password" 
                  required
                  className="w-full bg-white text-zinc-800 pl-10 pr-4 py-2.5 rounded-xl border border-rose-gold/20 focus:border-luxury-red focus:outline-hidden text-sm shadow-xs transition-all"
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-gradient-to-r from-luxury-red to-luxury-red-dark text-white py-3 rounded-xl font-medium text-sm shadow-lg transition-all hover:-translate-y-0.5"
            >
              Simulate OTP Dispatch
            </button>

            {renderSocialButtons()}

            <div className="text-center mt-4">
              <span className="text-xs text-zinc-500">Already registered? </span>
              <button 
                type="button" 
                onClick={() => setMode("login")}
                className="text-xs text-luxury-red hover:underline font-semibold"
              >
                Log In
              </button>
            </div>
          </form>
        )}

        {mode === "otp" && (
          <form onSubmit={handleOtpVerify} className="space-y-5 text-center">
            <div className="flex justify-center mb-2 text-rose-gold">
              <ShieldCheck size={48} className="animate-pulse" />
            </div>
            
            <p className="text-xs text-zinc-500 max-w-sm mx-auto">
              For demo safety, enter any 4 digits (e.g. <span className="font-semibold text-luxury-red text-xs">1810</span>) to immediately authenticate.
            </p>

            <div className="flex justify-center gap-3">
              {otp.map((digit, index) => (
                <input 
                  key={index}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (/^\d?$/.test(value)) {
                      const newOtp = [...otp];
                      newOtp[index] = value;
                      setOtp(newOtp);
                      // Auto-focus next field
                      if (value && index < 3) {
                        const nextField = e.target.nextElementSibling as HTMLInputElement;
                        nextField?.focus();
                      }
                    }
                  }}
                  className="w-12 h-12 text-center text-xl font-bold bg-white text-luxury-red rounded-xl border border-rose-gold/30 focus:border-luxury-red focus:outline-hidden shadow-xs transition-all"
                />
              ))}
            </div>

            <button 
              type="submit"
              className="w-full bg-gradient-to-r from-luxury-red to-luxury-red-dark text-white py-3 rounded-xl font-medium text-sm shadow-lg transition-all hover:-translate-y-0.5"
            >
              Verify OTP
            </button>

            <button 
              type="button" 
              onClick={() => {
                setOtp(["", "", "", ""]);
                setMessage("New OTP simulated code dispatched!");
              }}
              className="text-xs text-rose-gold hover:text-luxury-red font-medium block mx-auto underline mt-2"
            >
              Resend verification code
            </button>
          </form>
        )}

        {mode === "forgot" && (
          <form onSubmit={handleForgot} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-zinc-600 mb-1.5 uppercase tracking-wider">Account Email</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-3.5 text-rose-gold" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="bride@alankara.in" 
                  required
                  className="w-full bg-white text-zinc-800 pl-10 pr-4 py-2.5 rounded-xl border border-rose-gold/20 focus:border-luxury-red focus:outline-hidden text-sm shadow-xs transition-all"
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-gradient-to-r from-luxury-red to-luxury-red-dark text-white py-3 rounded-xl font-medium text-sm shadow-lg transition-all hover:-translate-y-0.5"
            >
              Dispatch Recovery Instructions
            </button>

            <button 
              type="button" 
              onClick={() => setMode("login")}
              className="text-xs text-rose-gold hover:text-luxury-red font-medium block mx-auto underline mt-2"
            >
              Return to login options
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
