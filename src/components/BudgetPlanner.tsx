import React, { useState } from "react";
import { Plus, Trash2, IndianRupee, PieChart, TrendingUp, Sparkles, CheckCircle } from "lucide-react";
import { BudgetItem } from "../types";

interface BudgetPlannerProps {
  initialBudget: number;
  onBudgetChange: (newBudget: number) => void;
}

export default function BudgetPlanner({ initialBudget, onBudgetChange }: BudgetPlannerProps) {
  const [items, setItems] = useState<BudgetItem[]>([
    { id: "b1", category: "Bridal Makeup Artist", allocated: 120000, spent: 95000, notes: "Selected Meera Sakhrani Studio" },
    { id: "b2", category: "Mehendi & Henna Art", allocated: 50000, spent: 35000, notes: "Veena Nagda premium booking" },
    { id: "b3", category: "Luxury Spa Treatment", allocated: 40000, spent: 30000, notes: "Amatrra Spa royal package" },
    { id: "b4", category: "Hair Couture Stylist", allocated: 30000, spent: 25000, notes: "Geetanjali Salon booking" },
    { id: "b5", category: "Nail Extensions & Chrome", allocated: 20000, spent: 12000, notes: "Nail Sutra GK" },
    { id: "b6", category: "Skin Hydration Facials", allocated: 40000, spent: 18000, notes: "Kaya Clinique skincare reserve" }
  ]);

  const [newCategory, setNewCategory] = useState("");
  const [newAllocated, setNewAllocated] = useState("");
  const [newSpent, setNewSpent] = useState("");
  const [newNotes, setNewNotes] = useState("");

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategory || !newAllocated) return;

    const item: BudgetItem = {
      id: "bb-" + Date.now(),
      category: newCategory,
      allocated: Number(newAllocated) || 0,
      spent: Number(newSpent) || 0,
      notes: newNotes
    };

    setItems((prev) => [...prev, item]);
    setNewCategory("");
    setNewAllocated("");
    setNewSpent("");
    setNewNotes("");
  };

  const handleDeleteItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleUpdateSpent = (id: string, amount: number) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, spent: Math.max(0, amount) } : item))
    );
  };

  const totalAllocated = items.reduce((acc, curr) => acc + curr.allocated, 0);
  const totalSpent = items.reduce((acc, curr) => acc + curr.spent, 0);
  const percentSpent = totalAllocated > 0 ? (totalSpent / totalAllocated) * 100 : 0;

  return (
    <div className="bg-white rounded-3xl border border-rose-gold/20 p-6 md:p-8 shadow-xs">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#F5F1EE] mb-6">
        <div>
          <div className="flex items-center gap-1.5 text-[#B76E79] font-medium tracking-widest text-xs uppercase mb-1">
            <PieChart size={13} />
            <span>Bridal Concierge Finance Suite</span>
          </div>
          <h2 className="font-serif text-3xl text-zinc-900 tracking-wide">Bridal Budget Planner</h2>
          <p className="text-xs text-zinc-500 mt-1">
            Carefully allocate, edit, and keep absolute visual control of your premium beauty expenditures.
          </p>
        </div>

        {/* Global Wedding Budget adjust */}
        <div className="bg-soft-blush/60 p-4 rounded-2xl border border-rose-gold/20 flex items-center gap-3">
          <div>
            <span className="block text-[10px] font-bold uppercase tracking-wider text-rose-gold mb-1">Target Total Limit</span>
            <div className="flex items-center gap-1 text-luxury-red font-bold font-serif text-xl">
              <IndianRupee size={18} />
              <input 
                type="number" 
                value={initialBudget}
                onChange={(e) => onBudgetChange(Number(e.target.value) || 0)}
                className="w-28 bg-transparent focus:outline-hidden font-semibold border-b border-transparent focus:border-luxury-red"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Overview Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-zinc-50 p-5 rounded-2xl border border-zinc-100 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 block mb-1">Sum Allocated</span>
            <span className="text-2xl font-serif text-zinc-800 font-semibold flex items-center">
              <IndianRupee size={18} className="text-rose-gold mr-1" />
              {totalAllocated.toLocaleString("en-IN")}
            </span>
          </div>
          <p className="text-[10px] text-zinc-400 mt-2">Aggregated across {items.length} key categories</p>
        </div>

        <div className="bg-soft-blush/20 p-5 rounded-2xl border border-rose-gold/10 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-luxury-red block mb-1">Total Spent</span>
            <span className="text-2xl font-serif text-luxury-red font-bold flex items-center">
              <IndianRupee size={18} className="text-luxury-red/70 mr-1" />
              {totalSpent.toLocaleString("en-IN")}
            </span>
          </div>
          <p className="text-[10px] text-luxury-red/80 mt-2 font-medium">✨ Real-time calculated booking fees</p>
        </div>

        <div className="bg-emerald-50/40 p-5 rounded-2xl border border-emerald-100 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-800 block mb-1">Remaining Vault</span>
            <span className="text-2xl font-serif text-emerald-800 font-bold flex items-center">
              <IndianRupee size={18} className="text-emerald-600 mr-1" />
              {Math.max(0, initialBudget - totalSpent).toLocaleString("en-IN")}
            </span>
          </div>
          <p className="text-[10px] text-emerald-700/80 mt-2">Within your strict target limit of ₹{initialBudget.toLocaleString("en-IN")}</p>
        </div>
      </div>

      {/* Visual Progress Bar */}
      <div className="mb-8 bg-zinc-50 p-5 rounded-2xl border border-zinc-100">
        <div className="flex justify-between items-center text-xs mb-2">
          <span className="font-semibold text-zinc-700">Financial Consumption Metric</span>
          <span className={`text-xs font-semibold ${percentSpent > 100 ? "text-luxury-red" : "text-emerald-700"}`}>
            {percentSpent.toFixed(1)}% {percentSpent > 100 && "(Allocated limit exceeded)"}
          </span>
        </div>
        <div className="h-3 w-full bg-zinc-200 rounded-full overflow-hidden">
          <div 
            className={`h-full rounded-full transition-all duration-500 ${
              percentSpent > 90 ? "bg-luxury-red" : "bg-gradient-to-r from-rose-gold to-luxury-red"
            }`}
            style={{ width: `${Math.min(100, percentSpent)}%` }}
          />
        </div>
      </div>

      {/* Main Budget Items List */}
      <div className="space-y-4 mb-8">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-600 pb-2 border-b border-zinc-100">Beauty & Bridal Expense Ledger</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-zinc-100 text-zinc-400 font-medium">
                <th className="py-3 px-2">Category</th>
                <th className="py-3 px-2 text-right">Budgeted</th>
                <th className="py-3 px-2 text-right">Spent Log</th>
                <th className="py-3 px-2">Status & Explanations</th>
                <th className="py-3 px-2 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              {items.map((item) => {
                const ratio = item.allocated > 0 ? (item.spent / item.allocated) * 100 : 0;
                return (
                  <tr key={item.id} className="hover:bg-zinc-50/50 transition-colors">
                    <td className="py-3.5 px-2 font-medium text-zinc-800">{item.category}</td>
                    <td className="py-3.5 px-2 text-right font-serif font-medium text-zinc-700">₹{item.allocated.toLocaleString("en-IN")}</td>
                    <td className="py-3.5 px-2 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <span className="text-[10px] text-zinc-400 font-serif">₹</span>
                        <input
                          type="number"
                          value={item.spent}
                          onChange={(e) => handleUpdateSpent(item.id, Number(e.target.value) || 0)}
                          className="w-16 bg-transparent text-right font-serif font-bold text-luxury-red focus:border-b focus:border-rose-gold focus:outline-hidden"
                        />
                      </div>
                    </td>
                    <td className="py-3.5 px-2 text-zinc-500">
                      <div className="flex flex-col gap-1">
                        <span className="text-[10px] block truncate max-w-xs italic">“{item.notes || "No notes logged"}”</span>
                        <div className="flex items-center gap-1.5">
                          <div className="h-1 w-20 bg-zinc-200 rounded-full overflow-hidden">
                            <div className="h-full bg-rose-gold" style={{ width: `${Math.min(100, ratio)}%` }} />
                          </div>
                          <span className="text-[9px] text-[#B76E79]">{ratio.toFixed(0)}% spent</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-2 text-center">
                      <button
                        onClick={() => handleDeleteItem(item.id)}
                        className="p-1.5 text-zinc-400 hover:text-luxury-red rounded-lg hover:bg-rose-50 transition-colors cursor-pointer"
                        title="Remove expense"
                      >
                        <Trash2 size={13} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add New Budget Category Form */}
      <form onSubmit={handleAddItem} className="bg-zinc-50 p-4 rounded-2xl border border-zinc-100 flex flex-wrap gap-4 items-end">
        <div className="flex-1 min-w-[200px]">
          <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">New Category / Asset</label>
          <input
            type="text"
            required
            placeholder="e.g. Traditional Kalire Jewelry"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            className="w-full bg-white text-xs px-3 py-2 rounded-lg border border-zinc-200 focus:border-luxury-red focus:outline-hidden"
          />
        </div>
        <div className="w-32">
          <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Budget Allocation</label>
          <input
            type="number"
            required
            placeholder="₹"
            value={newAllocated}
            onChange={(e) => setNewAllocated(e.target.value)}
            className="w-full bg-white text-xs px-3 py-2 rounded-lg border border-zinc-200 focus:border-luxury-red focus:outline-hidden"
          />
        </div>
        <div className="w-32">
          <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Spent Till Date</label>
          <input
            type="number"
            placeholder="₹"
            value={newSpent}
            onChange={(e) => setNewSpent(e.target.value)}
            className="w-full bg-white text-xs px-3 py-2 rounded-lg border border-zinc-200 focus:border-luxury-red focus:outline-hidden"
          />
        </div>
        <div className="flex-1 min-w-[150px]">
          <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Notes</label>
          <input
            type="text"
            placeholder="e.g. Gold plating upgrade"
            value={newNotes}
            onChange={(e) => setNewNotes(e.target.value)}
            className="w-full bg-white text-xs px-3 py-2 rounded-lg border border-zinc-200 focus:border-luxury-red focus:outline-hidden"
          />
        </div>
        <button
          type="submit"
          className="bg-luxury-red text-white hover:bg-luxury-red-dark text-xs uppercase font-bold tracking-wider py-2.5 px-4 rounded-lg flex items-center gap-1 cursor-pointer"
        >
          <Plus size={14} />
          <span>Add Asset</span>
        </button>
      </form>
    </div>
  );
}
