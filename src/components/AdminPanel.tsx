import React, { useState } from "react";
import { Users, Calendar, IndianRupee, MessageSquare, ShieldAlert, BadgeCheck, CheckCircle2, TrendingUp, Sparkles } from "lucide-react";
import { Vendor, Booking, Complaint } from "../types";

interface AdminPanelProps {
  vendors: Vendor[];
  bookings: Booking[];
  complaints: Complaint[];
  onToggleVerified: (vendorId: string) => void;
  onToggleFeatured: (vendorId: string) => void;
  onResolveComplaint: (complaintId: string) => void;
  onRemoveBooking: (bookingId: string) => void;
}

export default function AdminPanel({
  vendors,
  bookings,
  complaints,
  onToggleVerified,
  onToggleFeatured,
  onResolveComplaint,
  onRemoveBooking
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<"analytics" | "vendors" | "bookings" | "complaints">("analytics");

  // Sum total simulated revenue collected
  const totalCollected = bookings.reduce((sum, curr) => sum + curr.paidAmount, 0);

  return (
    <div className="bg-white rounded-3xl border border-rose-gold/20 p-6 md:p-8 shadow-xs">
      
      {/* Header design */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#F5F1EE] mb-6">
        <div>
          <div className="flex items-center gap-1.5 text-luxury-red font-semibold tracking-widest text-xs uppercase mb-1">
            <Sparkles size={13} className="animate-pulse" />
            <span>Alankara Management Console</span>
          </div>
          <h2 className="font-serif text-3xl text-zinc-900 tracking-wide font-light">
            Platform <span className="text-luxury-red">Admin</span> Dashboard
          </h2>
          <p className="text-xs text-zinc-500 mt-1">
            Supervise premium salon requests, verify verified badges, and track real-time revenue analytics.
          </p>
        </div>

        {/* Custom Admin navigation tabs */}
        <div className="flex flex-wrap gap-2">
          {([
            { id: "analytics", label: "Analytics" },
            { id: "vendors", label: "Manage Vendors" },
            { id: "bookings", label: "Bookings List" },
            { id: "complaints", label: "Complaints Tracker" }
          ] as const).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? "bg-zinc-900 text-white"
                  : "bg-zinc-50 text-[#7A6B5D] hover:bg-zinc-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Analytics view panel */}
      {activeTab === "analytics" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            
            <div className="bg-gradient-to-br from-luxury-red to-luxury-red-dark p-5 rounded-2xl text-white">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] block">Simulated Revenue</span>
              <span className="text-3xl font-serif font-bold flex items-center mt-2">
                <IndianRupee size={22} className="text-champagne-gold" />
                {totalCollected.toLocaleString("en-IN")}
              </span>
              <p className="text-[10px] text-zinc-100/70 mt-3 font-medium">✨ Over 100% of booking pipeline</p>
            </div>

            <div className="bg-zinc-50 p-5 rounded-2xl border border-zinc-100 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 block">Total Active Bookings</span>
                <span className="text-3xl font-serif text-zinc-800 font-semibold mt-2 block">{bookings.length}</span>
              </div>
              <p className="text-[10px] text-zinc-400 mt-3 font-medium">Real-time locks active</p>
            </div>

            <div className="bg-zinc-50 p-5 rounded-2xl border border-zinc-100 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 block">Delhi NCR Vendors</span>
                <span className="text-3xl font-serif text-zinc-800 font-semibold mt-2 block">{vendors.length}</span>
              </div>
              <p className="text-[10px] text-zinc-400 mt-3 font-medium">100% pre-vetted salons</p>
            </div>

            <div className="bg-zinc-50 p-5 rounded-2xl border border-zinc-100 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 block">Unresolved Logs</span>
                <span className={`text-3xl font-serif font-semibold mt-2 block ${complaints.length > 0 ? "text-amber-600" : "text-emerald-700"}`}>
                  {complaints.filter((c) => c.status === "Open").length}
                </span>
              </div>
              <p className="text-[10px] text-zinc-400 mt-3 font-medium">Under strict 24hr SLA</p>
            </div>

          </div>

          {/* Revenue distribution bar diagram */}
          <div className="bg-zinc-50 p-5 rounded-2xl border border-zinc-100">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#7A6B5D] mb-4 flex items-center gap-1">
              <TrendingUp size={13} />
              <span>Simulated Monthly Pipeline Trend</span>
            </h4>
            <div className="h-44 flex items-end gap-3 pt-6 px-4">
              {[
                { m: "Jan", val: 120000 },
                { m: "Feb", val: 240000 },
                { m: "Mar", val: 180000 },
                { m: "Apr", val: 320000 },
                { m: "May", val: 290000 },
                { m: "Jun (Current)", val: totalCollected || 95000, current: true }
              ].map((data, index) => {
                const max = 400000;
                const ratio = Math.max(10, (data.val / max) * 100);
                return (
                  <div key={index} className="flex-1 flex flex-col items-center h-full justify-end">
                    <span className="text-[9px] font-bold text-zinc-500 font-serif mb-1">₹{Math.round(data.val/1000)}k</span>
                    <div 
                      className={`w-full rounded-t-md transition-all duration-500 ${
                        data.current 
                          ? "bg-gradient-to-t from-luxury-red to-[#D4AF37] border border-[#D4AF37]/50" 
                          : "bg-rose-gold/40"
                      }`}
                      style={{ height: `${ratio}%` }}
                    />
                    <span className="text-[10px] text-[#7A6B5D] mt-2 text-center whitespace-nowrap overflow-hidden select-none">{data.m}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Manage Vendors tab */}
      {activeTab === "vendors" && (
        <div className="space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-600 pb-2 border-b border-zinc-100">Registered Bridal Partners</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-zinc-100 text-zinc-400">
                  <th className="py-3 px-2">Partner Name</th>
                  <th className="py-3 px-2">Category</th>
                  <th className="py-3 px-2">City Spot</th>
                  <th className="py-3 px-2">Base Pricing</th>
                  <th className="py-3 px-2">Verified Status</th>
                  <th className="py-3 px-2">Featured Rank</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-50">
                {vendors.map((vendor) => (
                  <tr key={vendor.id} className="hover:bg-zinc-50/50 transition-colors">
                    <td className="py-3 px-2 font-medium text-zinc-900 font-serif text-sm">{vendor.name}</td>
                    <td className="py-3 px-2 text-[#7A6B5D]">{vendor.category}</td>
                    <td className="py-3 px-2 text-zinc-500">{vendor.location}</td>
                    <td className="py-3 px-2 font-medium font-serif">₹{vendor.price.toLocaleString("en-IN")}</td>
                    <td className="py-3 px-2">
                      <button
                        onClick={() => onToggleVerified(vendor.id)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-sm text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                          vendor.verified
                            ? "bg-emerald-50 text-emerald-800"
                            : "bg-amber-50 text-amber-800"
                        }`}
                      >
                        <BadgeCheck size={12} className={vendor.verified ? "text-emerald-700" : "text-amber-600"} />
                        <span>{vendor.verified ? "Verified Badged" : "Standard"}</span>
                      </button>
                    </td>
                    <td className="py-3 px-2">
                      <button
                        onClick={() => onToggleFeatured(vendor.id)}
                        className={`px-2 py-1 rounded-xs text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                          vendor.featured
                            ? "bg-luxury-red text-white"
                            : "bg-zinc-100 text-zinc-500 hover:bg-zinc-200"
                        }`}
                      >
                        {vendor.featured ? "Featured Spotlight" : "Draft Rank"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Bookings managed */}
      {activeTab === "bookings" && (
        <div className="space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-600 pb-2 border-b border-zinc-100">Live Client locks</h4>
          {bookings.length === 0 ? (
            <p className="text-xs text-zinc-400 py-6 text-center italic">No client reservations locked yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-zinc-100 text-zinc-400">
                    <th className="py-3 px-2">Booking ID</th>
                    <th className="py-3 px-2">Artist Requested</th>
                    <th className="py-3 px-2">Scheduled Date</th>
                    <th className="py-3 px-2">Slot Time</th>
                    <th className="py-3 px-2 text-right">Transaction Paid</th>
                    <th className="py-3 px-2">Verification Key Status</th>
                    <th className="py-3 px-2 text-center">Manage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-50">
                  {bookings.map((booking) => (
                    <tr key={booking.id} className="hover:bg-zinc-50/50 transition-colors">
                      <td className="py-3 px-2 font-black text-luxury-red-dark font-serif">{booking.id}</td>
                      <td className="py-3 px-2 font-medium">{booking.vendorName}</td>
                      <td className="py-3 px-2 text-zinc-600 font-semibold">{booking.date}</td>
                      <td className="py-3 px-2 text-zinc-500">{booking.slot}</td>
                      <td className="py-3 px-2 text-right font-serif font-bold text-zinc-800">
                        ₹{booking.paidAmount.toLocaleString("en-IN")}
                      </td>
                      <td className="py-3 px-2">
                        <span className="inline-block px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-100 shadow-xs">
                          {booking.paymentStatus}
                        </span>
                      </td>
                      <td className="py-3 px-2 text-center">
                        <button
                          onClick={() => onRemoveBooking(booking.id)}
                          className="px-2 py-1 bg-rose-50 text-rose-700 hover:bg-rose-100 rounded-sm font-semibold transition-colors cursor-pointer"
                        >
                          Revoke Slot
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Complaints managed */}
      {activeTab === "complaints" && (
        <div className="space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-600 pb-2 border-b border-zinc-100">Customer feedback & Escalation tickets</h4>
          {complaints.length === 0 ? (
            <p className="text-xs text-zinc-400 py-6 text-center italic">No pending escalation tickets logged.</p>
          ) : (
            <div className="space-y-3">
              {complaints.map((item) => (
                <div key={item.id} className="p-4 bg-zinc-50 border border-zinc-100 rounded-xl flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-serif font-bold text-sm text-zinc-800">{item.subject}</span>
                      <span className={`px-2 py-0.5 text-[8px] font-bold uppercase tracking-wider rounded-sm ${
                        item.status === "Open" ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"
                      }`}>
                        {item.status}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-500">
                      Logged by {item.userName} regarding <strong>{item.vendorName}</strong> on {item.date}
                    </p>
                  </div>
                  {item.status === "Open" && (
                    <button
                      onClick={() => onResolveComplaint(item.id)}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-700 text-white hover:bg-emerald-800 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <CheckCircle2 size={12} />
                      <span>Resolve SLA</span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
