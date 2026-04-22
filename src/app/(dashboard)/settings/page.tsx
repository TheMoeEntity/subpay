import SettingsDanger from "@/components/settings/SettingsDanger";
import SettingsNotifications from "@/components/settings/SettingsNotifications";
import SettingsProfile from "@/components/settings/SettingsProfile";

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-6 max-w-2xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-sm text-gray-400 mt-0.5">
          Manage your account and notification preferences.
        </p>
      </div>

      <SettingsProfile />
      <SettingsNotifications />
      <SettingsDanger />
    </div>
  );
}
