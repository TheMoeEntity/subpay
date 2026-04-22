"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Subscription, Category } from "@/types";
import { getDaysUntilBilling, getUrgencyLabel } from "@/lib/data/subscriptions";
import {
  updateSubscription,
  deleteSubscription,
} from "@/lib/actions/subscription";

const categories: Category[] = [
  "Entertainment",
  "Music",
  "Cloud Storage",
  "Productivity",
  "Lifestyle",
];

const urgencyStyles = {
  critical: "bg-red-100 text-red-600",
  warning: "bg-yellow-100 text-yellow-700",
  safe: "bg-green-100 text-green-700",
};

export default function SubscriptionDetail({
  subscription,
}: {
  subscription: Subscription;
}) {
  const router = useRouter();
  const { push } = router;
  const [form, setForm] = useState({ ...subscription });
  const [saved, setSaved] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const daysUntil = getDaysUntilBilling(form.billingDate);
  const urgency =
    daysUntil <= 1 ? "critical" : daysUntil <= 3 ? "warning" : "safe";

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]:
        name === "amount" || name === "billingDate" ? Number(value) : value,
    }));
  };
  const handleDelete = async () => {
    setDeleting(true);
    await deleteSubscription(subscription.id);
    push("/subscriptions");
  };
  const handleSave = async () => {
    await updateSubscription(subscription.id, {
      name: form.name,
      description: form.description,
      amount: form.amount,
      billingDate: form.billingDate,
      category: form.category,
      currency: form.currency,
      aggressiveMode: form.aggressiveMode,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <>
      <button
        onClick={() => router.back()}
        className="flex mb-10 items-center gap-2 text-sm text-gray-400 hover:text-[#1e3a5f] transition-colors w-fit"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path
            d="M19 12H5M12 19l-7-7 7-7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Back to Subscriptions
      </button>

      <div className="flex flex-col items-center w-full gap-6 max-w-4xl mx-auto">
        {/* Back button */}

        {/* Header card */}
        <div className="bg-[#1e3a5f] rounded-2xl p-6 text-white w-full">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
                style={{ backgroundColor: form.color + "30" }}
              >
                {form.icon}
              </div>
              <div>
                <h1 className="text-xl font-bold">{form.name}</h1>
                <p className="text-white/60 text-sm mt-0.5">
                  {form.description}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold">${form.amount.toFixed(2)}</p>
              <p className="text-white/60 text-xs mt-0.5">per month</p>
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-4 mt-6 pt-5 border-t border-white/10">
            <div>
              <p className="text-white/50 text-xs uppercase tracking-wide">
                Billing Day
              </p>
              <p className="text-white font-bold mt-1">
                Day {form.billingDate}
              </p>
            </div>
            <div>
              <p className="text-white/50 text-xs uppercase tracking-wide">
                Next Billing
              </p>
              <p className="text-white font-bold mt-1">
                {getUrgencyLabel(daysUntil)}
              </p>
            </div>
            <div>
              <p className="text-white/50 text-xs uppercase tracking-wide">
                Status
              </p>
              <span
                className={`inline-block text-[11px] font-semibold px-2 py-0.5 rounded-full mt-1 ${urgencyStyles[urgency]}`}
              >
                {urgency.toUpperCase()}
              </span>
            </div>
          </div>
        </div>

        {/* Edit form */}
        <div className="bg-white rounded-2xl p-6 w-full">
          <h2 className="text-sm font-bold text-gray-800 mb-5">
            Edit Subscription
          </h2>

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
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-[#1e3a5f] transition-colors"
              />
            </div>

            {/* Description */}
            <div className="col-span-2">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide block mb-1.5">
                Description
              </label>
              <input
                name="description"
                value={form.description}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-[#1e3a5f] transition-colors"
              />
            </div>

            {/* Amount */}
            <div>
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide block mb-1.5">
                Amount ($)
              </label>
              <input
                name="amount"
                type="number"
                value={form.amount}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-[#1e3a5f] transition-colors"
              />
            </div>

            {/* Billing Date */}
            <div>
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide block mb-1.5">
                Billing Day (1–31)
              </label>
              <input
                name="billingDate"
                type="number"
                min={1}
                max={31}
                value={form.billingDate}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-[#1e3a5f] transition-colors"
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

            {/* Aggressive Mode */}
            <div className="col-span-2 flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div>
                <p className="text-sm font-semibold text-gray-700">
                  Aggressive Mode
                </p>
                <p className="text-xs text-gray-400 mt-0.5">
                  Send daily reminders 5 days before billing + WhatsApp 1hr
                  before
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

          {/* Actions */}
          {/* Actions */}
          <div className="flex flex-col gap-3 mt-6">
            <div className="flex gap-3">
              <button
                onClick={handleSave}
                className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${
                  saved
                    ? "bg-green-500 text-white"
                    : "bg-[#1e3a5f] text-white hover:bg-[#162d4a]"
                }`}
              >
                {saved ? "✓ Saved!" : "Save Changes"}
              </button>
              <button
                onClick={() => router.back()}
                className="flex-1 py-3 rounded-xl text-sm font-bold border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors"
              >
                Discard
              </button>
            </div>

            {/* Delete */}
            {!confirming ? (
              <button
                onClick={() => setConfirming(true)}
                className="w-full py-3 rounded-xl text-sm font-bold text-red-500 border border-red-200 hover:bg-red-50 transition-colors"
              >
                Delete Subscription
              </button>
            ) : (
              <div className="flex gap-3">
                <button
                  onClick={handleDelete}
                  disabled={deleting}
                  className="flex-1 py-3 rounded-xl text-sm font-bold bg-red-500 text-white hover:bg-red-600 transition-colors disabled:opacity-70"
                >
                  {deleting ? "Deleting..." : "Yes, Delete"}
                </button>
                <button
                  onClick={() => setConfirming(false)}
                  className="flex-1 py-3 rounded-xl text-sm font-bold border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
