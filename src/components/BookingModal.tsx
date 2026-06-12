import React, { useState } from "react";
import { X, Calendar as CalendarIcon, Clock, CreditCard, ShieldCheck, CheckCircle, Smartphone } from "lucide-react";
import { Vendor, Booking } from "../types";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  vendor: Vendor;
  userName: string;
  userEmail: string;
  onBookingCreated: (booking: Booking) => void;
}

export default function BookingModal({ isOpen, onClose, vendor, userName, userEmail, onBookingCreated }: BookingModalProps) {
  const [selectedDate, setSelectedDate] = useState("2026-06-12");
  const [selectedSlot, setSelectedSlot] = useState("10:00 AM");
  const [paymentType, setPaymentType] = useState<"advance" | "full">("advance");
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "netbanking">("upi");
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [receiptBooking, setReceiptBooking] = useState<Booking | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const SLOTS = ["08:00 AM", "10:30 AM", "01:00 PM", "03:30 PM", "06:00 PM"];

  // Calculate prices based on vendor fee and selected payment type
  const totalPrice = vendor.price;
  const advancePrice = Math.round(totalPrice * 0.25); // 25% booking advance required
  const finalPrice = paymentType === "advance" ? advancePrice : totalPrice;

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate luxury transaction
    setTimeout(() => {
      const generatedId = "ALK-" + Math.floor(100000 + Math.random() * 900000);
      const newBooking: Booking = {
        id: generatedId,
        vendorId: vendor.id,
        vendorName: vendor.name,
        vendorCategory: vendor.category,
        date: selectedDate,
        slot: selectedSlot,
        price: totalPrice,
        paymentType: paymentType,
        paidAmount: finalPrice,
        paymentStatus: paymentType === "advance" ? "Advance Paid" : "Fully Paid",
        status: "Confirmed",
        createdAt: new Date().toISOString().split("T")[0]
      };

      setReceiptBooking(newBooking);
      onBookingCreated(newBooking);
      setIsProcessing(false);
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-zinc-950/60 backdrop-blur-xs" onClick={onClose} />

      {/* Main Container */}
      <div className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-rose-gold/30 bg-pearl-white shadow-2xl">
        
        {/* Header decoration */}
        <div className="h-2 bg-gradient-to-r from-luxury-red via-[#D4AF37] to-luxury-red-dark" />

        <button 
          onClick={onClose}
          className="absolute right-4 top-4 p-1.5 rounded-full text-zinc-400 hover:text-zinc-600 hover:bg-zinc-100 transition-colors z-10 cursor-pointer"
        >
          <X size={18} />
        </button>

        {!receiptBooking ? (
          <form onSubmit={handleSubmitBooking} className="p-6 md:p-8 flex flex-col justify-between max-h-[90vh] overflow-y-auto">
            
            {/* Header info */}
            <div className="mb-6">
              <span className="text-[10px] uppercase tracking-widest text-[#B76E79] font-medium block mb-1">Elite Reservation Suite</span>
              <h3 className="font-serif text-xl text-zinc-900 tracking-wide">
                Secure Booking with <span className="text-luxury-red">{vendor.name}</span>
              </h3>
              <p className="text-xs text-zinc-500 mt-1">
                Category: {vendor.category} • Certified pre-vetted artist
              </p>
            </div>

            {/* Step 1: Select Date & Slot */}
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-2 flex items-center gap-1.5">
                  <CalendarIcon size={12} className="text-[#B76E79]" />
                  <span>Choose Your Day</span>
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {vendor.availability.slice(0, 3).map((availDate) => {
                    const formattedDisplay = new Date(availDate).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      weekday: "short"
                    });
                    return (
                      <button
                        key={availDate}
                        type="button"
                        onClick={() => setSelectedDate(availDate)}
                        className={`py-2 px-1 text-xs rounded-lg border text-center transition-colors cursor-pointer ${
                          selectedDate === availDate
                            ? "bg-luxury-red text-white border-luxury-red font-semibold"
                            : "bg-white text-zinc-600 border-zinc-100 hover:border-rose-gold/40"
                        }`}
                      >
                        {formattedDisplay}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-2 flex items-center gap-1.5">
                  <Clock size={12} className="text-[#B76E79]" />
                  <span>Available slots (Realtime)</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={`py-1.5 px-3 rounded-lg border text-xs transition-colors cursor-pointer ${
                        selectedSlot === slot
                          ? "bg-rose-gold text-white border-rose-gold font-semibold"
                          : "bg-white text-zinc-600 border-zinc-100 hover:border-rose-gold/40"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 2: Payment splits (Advance vs Full) */}
            <div className="bg-zinc-50 p-4 rounded-2xl border border-zinc-100 mb-6">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-2.5">
                Luxury Booking Payment Plan
              </span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentType("advance")}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    paymentType === "advance"
                      ? "bg-white border-[#D4AF37] ring-1 ring-[#D4AF37]/50"
                      : "bg-white/40 border-zinc-100 hover:bg-white"
                  }`}
                >
                  <span className="block text-[9px] uppercase font-bold text-zinc-400">Lock Slot Advance</span>
                  <span className="block text-sm font-bold text-luxury-red mt-1 font-serif">₹{advancePrice.toLocaleString("en-IN")}</span>
                  <span className="block text-[9px] text-[#B76E79] mt-0.5 font-medium">Pay 25% now to secure</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentType("full")}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    paymentType === "full"
                      ? "bg-white border-[#D4AF37] ring-1 ring-[#D4AF37]/50"
                      : "bg-white/40 border-zinc-100 hover:bg-white"
                  }`}
                >
                  <span className="block text-[9px] uppercase font-bold text-zinc-400">Full Handover Payment</span>
                  <span className="block text-sm font-bold text-luxury-red mt-1 font-serif">₹{totalPrice.toLocaleString("en-IN")}</span>
                  <span className="block text-[9px] text-emerald-700 mt-0.5 font-medium">100% complete settlement</span>
                </button>
              </div>
            </div>

            {/* Step 3: Payment Method Details */}
            <div className="space-y-4 mb-6 text-xs">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1 flex items-center gap-1">
                <CreditCard size={12} className="text-[#B76E79]" />
                <span>Simulated Secure Payment Credentials</span>
              </label>

              {/* Payment Methods Tabs */}
              <div className="flex gap-2 mb-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("upi")}
                  className={`flex-1 py-2 rounded-lg text-center font-semibold tracking-wider uppercase text-[10px] border cursor-pointer transition-colors ${
                    paymentMethod === "upi"
                      ? "bg-zinc-900 text-white border-zinc-900"
                      : "bg-white text-zinc-600 border-zinc-100"
                  }`}
                >
                  BHIM UPI / PayTM
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("card")}
                  className={`flex-1 py-2 rounded-lg text-center font-semibold tracking-wider uppercase text-[10px] border cursor-pointer transition-colors ${
                    paymentMethod === "card"
                      ? "bg-zinc-900 text-white border-zinc-900"
                      : "bg-white text-zinc-600 border-zinc-100"
                  }`}
                >
                  Credit / Debit Card
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("netbanking")}
                  className={`flex-1 py-2 rounded-lg text-center font-semibold tracking-wider uppercase text-[10px] border cursor-pointer transition-colors ${
                    paymentMethod === "netbanking"
                      ? "bg-zinc-900 text-white border-zinc-900"
                      : "bg-white text-zinc-600 border-zinc-100"
                  }`}
                >
                  Net Banking
                </button>
              </div>

              {/* BHIM UPI inputs */}
              {paymentMethod === "upi" ? (
                <div>
                  <div className="relative">
                    <Smartphone size={16} className="absolute left-3 top-3 text-[#B76E79]" />
                    <input
                      type="text"
                      required
                      placeholder="Enter UPI ID (e.g. bride@upi)"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      className="w-full bg-white text-zinc-800 py-2.5 pl-10 pr-4 rounded-xl border border-rose-gold/20 focus:border-luxury-red focus:outline-hidden"
                    />
                  </div>
                  <span className="block text-[9px] text-[#B76E79] italic mt-1.5">
                    ✨ For safety, any simulated UPI string is automatically validated.
                  </span>
                </div>
              ) : paymentMethod === "card" ? (
                <div className="space-y-2.5">
                  <input
                    type="text"
                    required
                    placeholder="Enter Credit Card Number"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, "").slice(0, 16))}
                    className="w-full bg-white text-zinc-800 py-2 px-3 rounded-lg border border-rose-gold/20 focus:border-luxury-red focus:outline-hidden"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      required
                      placeholder="MM/YY"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="bg-white text-zinc-800 py-2 px-3 rounded-lg border border-rose-gold/20 focus:border-luxury-red focus:outline-hidden"
                    />
                    <input
                      type="password"
                      required
                      placeholder="CVV"
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, "").slice(0, 3))}
                      className="bg-white text-zinc-800 py-2 px-3 rounded-lg border border-rose-gold/20 focus:border-luxury-red focus:outline-hidden"
                    />
                  </div>
                </div>
              ) : (
                <div className="bg-zinc-50 p-2.5 rounded-lg text-[10px] text-zinc-500">
                  Secure instant login integration verified with HDFC, ICICI, SBI, Axis, and HSBC.
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-zinc-100 flex items-center justify-between gap-4">
              <div className="text-zinc-600">
                <span className="text-[10px] block uppercase font-bold text-zinc-400">Secure Due Today</span>
                <span className="font-serif text-xl font-bold text-luxury-red">₹{finalPrice.toLocaleString("en-IN")}</span>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className="flex-1 bg-gradient-to-r from-luxury-red to-luxury-red-dark hover:from-luxury-red-dark hover:to-luxury-red text-white py-3 px-6 rounded-xl font-semibold text-xs uppercase tracking-widest shadow-lg shadow-luxury-red/20 transition-all hover:-translate-y-0.5 cursor-pointer flex justify-center items-center gap-2"
              >
                {isProcessing ? (
                  <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                ) : (
                  <>
                    <ShieldCheck size={14} />
                    <span>Authorize Secure Lock</span>
                  </>
                )}
              </button>
            </div>

          </form>
        ) : (
          /* Receipt Card Layout */
          <div className="p-8 text-center text-zinc-800">
            <div className="flex justify-center mb-4 text-emerald-600">
              <CheckCircle size={56} className="animate-bounce" />
            </div>

            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#B76E79]">Booking Confirmed</span>
            <h3 className="font-serif text-2xl text-luxury-red mt-2 leading-tight">Your Royal Slot is Secured!</h3>
            <p className="text-xs text-zinc-500 mt-1">
              Receipt dispatched successfully to <strong className="text-zinc-700">{userEmail || "your email"}</strong>
            </p>

            {/* Printable Frame mockup */}
            <div className="my-6 border border-dashed border-rose-gold/40 p-5 rounded-2xl bg-white text-left font-sans space-y-2.5 relative">
              <div className="absolute -top-3 right-4 bg-zinc-900 border border-[#D4AF37] px-2.5 py-0.5 rounded text-[8px] font-bold text-champagne-gold uppercase tracking-wider">
                {receiptBooking.paymentStatus}
              </div>

              <div className="flex justify-between border-b border-zinc-100 pb-2">
                <span className="text-[10px] font-black uppercase text-zinc-400">Booking Key</span>
                <span className="font-serif font-bold text-zinc-700">{receiptBooking.id}</span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="block text-[9px] text-zinc-400 uppercase font-black">Artist / Vendor</span>
                  <strong className="text-zinc-800 font-serif leading-tight">{receiptBooking.vendorName}</strong>
                </div>
                <div>
                  <span className="block text-[9px] text-zinc-400 uppercase font-black">Category</span>
                  <span className="text-zinc-700 font-medium">{receiptBooking.vendorCategory}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs pt-1">
                <div>
                  <span className="block text-[9px] text-zinc-400 uppercase font-black">Scheduled Date</span>
                  <span className="text-zinc-700 font-semibold">{receiptBooking.date}</span>
                </div>
                <div>
                  <span className="block text-[9px] text-zinc-400 uppercase font-black">Scheduled Hour</span>
                  <span className="text-zinc-700 font-semibold">{receiptBooking.slot}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs pt-1 border-t border-zinc-100 pt-2.5">
                <div>
                  <span className="block text-[9px] text-zinc-400 uppercase font-black">Total Fee Due</span>
                  <span className="text-zinc-800 font-bold font-serif">₹{receiptBooking.price.toLocaleString("en-IN")}</span>
                </div>
                <div>
                  <span className="block text-[9px] text-zinc-400 uppercase font-black">Transferred Amount</span>
                  <span className="text-luxury-red font-bold font-serif">₹{receiptBooking.paidAmount.toLocaleString("en-IN")}</span>
                </div>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full bg-zinc-900 text-white hover:bg-zinc-800 py-3 rounded-xl font-bold uppercase tracking-widest text-xs cursor-pointer mt-2"
            >
              Done — Return to Console
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
