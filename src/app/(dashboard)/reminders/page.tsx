import AggressiveModeList from "@/components/reminders/AggressiveModeList";
import DeliveryChannels from "@/components/reminders/DeliveryChannels";
import StandardCadence from "@/components/reminders/StandardCadence";
import { subscriptions, defaultReminderSetting } from "@/lib/data/constants";

export default function RemindersPage() {
  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Reminders & Notifications
        </h1>
        <p className="text-sm text-gray-400 mt-0.5">
          Configure how and when you want to be alerted about upcoming payments.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left column */}
        <div className="flex flex-col gap-6">
          <DeliveryChannels channels={defaultReminderSetting.channels} />
          <StandardCadence cadence={defaultReminderSetting.standardCadence} />
        </div>

        {/* Right column */}
        <AggressiveModeList subscriptions={subscriptions} />
      </div>

      {/* Critical Payment Failure Banner */}
      <div className="bg-[#7f1d1d] rounded-2xl p-5 flex items-center justify-between text-white">
        <div className="flex items-center gap-3">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
              d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="12"
              y1="9"
              x2="12"
              y2="13"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="12" cy="17" r="0.5" fill="white" stroke="white" />
          </svg>
          <div>
            <p className="text-sm font-bold">Critical Payment Failure</p>
            <p className="text-xs text-white/70 mt-0.5">
              Your card was declined on the last billing attempt. Fund your
              Cardtonic card now.
            </p>
          </div>
        </div>
        <button className="bg-white text-[#7f1d1d] text-xs font-bold px-4 py-2 rounded-lg hover:bg-white/90 transition-colors shrink-0">
          Fix Now
        </button>
      </div>
    </div>
  );
}
