"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Category, Currency } from "@/types";
import { createSubscription } from "@/lib/actions/subscription";

const categories: Category[] = [
  "Entertainment",
  "Music",
  "Cloud Storage",
  "Productivity",
  "Lifestyle",
];

const popularServices = [
  {
    name: "Netflix",
    description: "Premium 4K Plan",
    icon: "🎬",
    color: "#ef4444",
    category: "Entertainment" as Category,
    amount: 19.99,
  },
  {
    name: "Spotify",
    description: "Duo Subscription",
    icon: "🎵",
    color: "#22c55e",
    category: "Music" as Category,
    amount: 14.99,
  },
  {
    name: "iCloud+",
    description: "2TB Storage Family",
    icon: "☁️",
    color: "#3b82f6",
    category: "Cloud Storage" as Category,
    amount: 9.99,
  },
  {
    name: "YouTube Music",
    description: "Music Premium",
    icon: "▶️",
    color: "#ef4444",
    category: "Music" as Category,
    amount: 10.99,
  },
  {
    name: "Amazon Prime",
    description: "Prime Membership",
    icon: "📦",
    color: "#f59e0b",
    category: "Lifestyle" as Category,
    amount: 14.99,
  },
  {
    name: "Custom",
    description: "Add your own",
    icon: "➕",
    color: "#64748b",
    category: "Productivity" as Category,
    amount: 0,
  },
];

const defaultForm = {
  name: "",
  description: "",
  amount: "",
  currency: "USD" as Currency,
  billingDate: "",
  category: "Entertainment" as Category,
  icon: "📱",
  color: "#1e3a5f",
  aggressiveMode: false,
};

export default function AddSubscriptionForm() {
  const router = useRouter();
  const [form, setForm] = useState(defaultForm);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleServiceSelect = (service: (typeof popularServices)[0]) => {
    if (service.name === "Custom") {
      setSelectedService("Custom");
      setForm(defaultForm);
      return;
    }
    setSelectedService(service.name);
    setForm((prev) => ({
      ...prev,
      name: service.name,
      description: service.description,
      icon: service.icon,
      color: service.color,
      category: service.category,
      amount: service.amount.toString(),
    }));
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = async () => {
    if (!form.name || !form.amount || !form.billingDate) return;
    setSaving(true);
    await createSubscription({
      name: form.name,
      description: form.description,
      billingDate: Number(form.billingDate),
      amount: Number(form.amount),
      currency: form.currency,
      category: form.category,
      icon: form.icon,
      color: form.color,
      aggressiveMode: form.aggressiveMode,
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => router.push("/subscriptions"), 1000);
  };

  const isValid = form.name && form.amount && form.billingDate;

  return (
    <div className="flex flex-col gap-5">
      {/* Step 1 — Find Service */}
      <div className="bg-white rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="8" stroke="#1e3a5f" strokeWidth="2" />
            <path
              d="m21 21-4.35-4.35"
              stroke="#1e3a5f"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <h2 className="text-sm font-bold text-gray-800">Find Service</h2>
        </div>

        {/* Search */}
        <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 mb-4">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            className="text-gray-400 shrink-0"
          >
            <circle
              cx="11"
              cy="11"
              r="8"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="m21 21-4.35-4.35"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <input
            type="text"
            placeholder="Search Netflix, Spotify, iCloud+..."
            className="bg-transparent text-sm text-gray-600 placeholder-gray-400 outline-none w-full"
          />
        </div>

        {/* Popular services grid */}
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
          Popular Services
        </p>
        <div className="grid grid-cols-3 gap-3">
          {popularServices.map((service) => {
            const isSelected = selectedService === service.name;
            return (
              <button
                key={service.name}
                onClick={() => handleServiceSelect(service)}
                className={`relative flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                  isSelected
                    ? "border-[#1e3a5f] bg-[#1e3a5f]/5"
                    : "border-gray-100 hover:border-gray-200"
                }`}
              >
                {isSelected && (
                  <span className="absolute top-2 right-2 text-[10px] bg-[#1e3a5f] text-white px-1.5 py-0.5 rounded-full font-bold">
                    ACTIVE
                  </span>
                )}
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                  style={{ backgroundColor: service.color + "20" }}
                >
                  {service.icon}
                </div>
                <span className="text-xs font-semibold text-gray-700">
                  {service.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 2 — Billing Structure */}
      <div className="bg-white rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <rect
              x="2"
              y="5"
              width="20"
              height="14"
              rx="2"
              stroke="#1e3a5f"
              strokeWidth="2"
            />
            <path d="M2 10h20" stroke="#1e3a5f" strokeWidth="2" />
          </svg>
          <h2 className="text-sm font-bold text-gray-800">Billing Structure</h2>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Name */}
          <div className="col-span-2">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide block mb-1.5">
              Service Name
            </label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Netflix"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:border-[#1e3a5f] transition-colors"
            />
          </div>

          {/* Description */}
          <div className="col-span-2">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide block mb-1.5">
              Plan Description
            </label>
            <input
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="e.g. Premium 4K Plan"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:border-[#1e3a5f] transition-colors"
            />
          </div>

          {/* Amount */}
          <div>
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide block mb-1.5">
              Amount
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-gray-400">
                $
              </span>
              <input
                name="amount"
                type="number"
                value={form.amount}
                onChange={handleChange}
                placeholder="0.00"
                className="w-full border border-gray-200 rounded-xl pl-8 pr-4 py-3 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:border-[#1e3a5f] transition-colors"
              />
            </div>
          </div>

          {/* Currency */}
          <div>
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide block mb-1.5">
              Currency
            </label>
            <select
              name="currency"
              value={form.currency}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-[#1e3a5f] transition-colors"
            >
              <option value="USD">USD</option>
              <option value="NGN">NGN</option>
            </select>
          </div>

          {/* Billing Date */}
          <div>
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide block mb-1.5">
              Next Billing Date
            </label>
            <input
              name="billingDate"
              type="number"
              min={1}
              max={31}
              value={form.billingDate}
              onChange={handleChange}
              placeholder="Day of month"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:border-[#1e3a5f] transition-colors"
            />
          </div>

          {/* Category */}
          <div>
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide block mb-1.5">
              Category
            </label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-[#1e3a5f] transition-colors"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Aggressive Mode */}
          <div className="col-span-2 flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <div>
              <p className="text-sm font-semibold text-gray-700">
                Aggressive Mode
              </p>
              <p className="text-xs text-gray-400 mt-0.5">
                Daily reminders 5 days before + WhatsApp 1hr before billing
              </p>
            </div>
            <button
              onClick={() =>
                setForm((prev) => ({
                  ...prev,
                  aggressiveMode: !prev.aggressiveMode,
                }))
              }
              className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${
                form.aggressiveMode ? "bg-[#1e3a5f]" : "bg-gray-200"
              }`}
            >
              <span
                className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${
                  form.aggressiveMode ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button
          onClick={handleSave}
          disabled={!isValid || saving}
          className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${
            saved
              ? "bg-green-500 text-white"
              : !isValid
                ? "bg-gray-100 text-gray-300 cursor-not-allowed"
                : saving
                  ? "bg-[#1e3a5f]/70 text-white cursor-wait"
                  : "bg-[#1e3a5f] text-white hover:bg-[#162d4a]"
          }`}
        >
          {saved
            ? "✓ Subscription Added!"
            : saving
              ? "Saving..."
              : "Confirm Architecture →"}
        </button>
        <button
          onClick={() => router.back()}
          className="flex-1 py-3 rounded-xl text-sm font-bold border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors"
        >
          Discard and Return
        </button>
      </div>
    </div>
  );
}
