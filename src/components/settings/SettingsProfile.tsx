"use client";

import { useState } from "react";

export default function SettingsProfile() {
  const [form, setForm] = useState({
    name: "Moe",
    email: "moe@subpay.app",
    whatsapp: "",
    currency: "USD",
  });
  const [saved, setSaved] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl p-6">
      {/* Avatar row */}
      <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100">
        <div className="w-14 h-14 rounded-2xl bg-[#1e3a5f] flex items-center justify-center text-white text-xl font-bold">
          M
        </div>
        <div>
          <p className="text-sm font-bold text-gray-800">{form.name}</p>
          <p className="text-xs text-gray-400">{form.email}</p>
        </div>
      </div>

      <h2 className="text-sm font-bold text-gray-800 mb-4">
        Profile & Preferences
      </h2>

      <div className="grid grid-cols-2 gap-4">
        {/* Name */}
        <div>
          <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide block mb-1.5">
            Display Name
          </label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-[#1e3a5f] transition-colors"
          />
        </div>

        {/* Email */}
        <div>
          <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide block mb-1.5">
            Email Address
          </label>
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-[#1e3a5f] transition-colors"
          />
        </div>

        {/* WhatsApp */}
        <div>
          <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide block mb-1.5">
            WhatsApp Number
          </label>
          <input
            name="whatsapp"
            value={form.whatsapp}
            onChange={handleChange}
            placeholder="+234 800 000 0000"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:border-[#1e3a5f] transition-colors"
          />
        </div>

        {/* Currency */}
        <div>
          <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide block mb-1.5">
            Default Currency
          </label>
          <select
            name="currency"
            value={form.currency}
            onChange={handleChange}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-[#1e3a5f] transition-colors"
          >
            <option value="USD">USD — US Dollar</option>
            <option value="NGN">NGN — Nigerian Naira</option>
          </select>
        </div>
      </div>

      <button
        onClick={handleSave}
        className={`mt-5 w-full py-3 rounded-xl text-sm font-bold transition-all ${
          saved
            ? "bg-green-500 text-white"
            : "bg-[#1e3a5f] text-white hover:bg-[#162d4a]"
        }`}
      >
        {saved ? "✓ Saved!" : "Save Changes"}
      </button>
    </div>
  );
}
