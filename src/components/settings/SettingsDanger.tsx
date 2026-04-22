"use client";

import { useState } from "react";

export default function SettingsDanger() {
  const [confirming, setConfirming] = useState(false);

  return (
    <div className="bg-white rounded-2xl p-6 border border-red-100">
      <h2 className="text-sm font-bold text-red-600 mb-4">Danger Zone</h2>
      <div className="flex flex-col gap-3">
        {/* Clear all subscriptions */}
        <div className="flex items-center justify-between p-3 rounded-xl bg-red-50">
          <div>
            <p className="text-sm font-semibold text-gray-700">
              Clear All Subscriptions
            </p>
            <p className="text-xs text-gray-400 mt-0.5">
              Permanently remove all subscriptions from SubPay
            </p>
          </div>
          <button className="text-xs font-bold text-red-500 border border-red-200 px-3 py-1.5 rounded-lg hover:bg-red-100 transition-colors">
            Clear
          </button>
        </div>

        {/* Delete account */}
        <div className="flex items-center justify-between p-3 rounded-xl bg-red-50">
          <div>
            <p className="text-sm font-semibold text-gray-700">
              Delete Account
            </p>
            <p className="text-xs text-gray-400 mt-0.5">
              Permanently delete your SubPay account and all data
            </p>
          </div>
          {!confirming ? (
            <button
              onClick={() => setConfirming(true)}
              className="text-xs font-bold text-red-500 border border-red-200 px-3 py-1.5 rounded-lg hover:bg-red-100 transition-colors"
            >
              Delete
            </button>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={() => setConfirming(false)}
                className="text-xs font-bold text-gray-500 border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button className="text-xs font-bold text-white bg-red-500 px-3 py-1.5 rounded-lg hover:bg-red-600 transition-colors">
                Confirm
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
