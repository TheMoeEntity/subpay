export type Currency = "USD" | "NGN";

export type Category =
  | "Entertainment"
  | "Cloud Storage"
  | "Music"
  | "Productivity"
  | "Lifestyle";

export type UrgencyLevel = "critical" | "warning" | "safe";

export type NotificationChannel = "whatsapp" | "push" | "email" | "sms";

export interface Subscription {
  id: number;
  name: string;
  description: string;
  billingDate: number; // day of month 1-31
  amount: number;
  currency: Currency;
  category: Category;
  icon: string; // emoji for now, swap for real icons later
  color: string; // brand color for the icon background
  isActive: boolean;
  aggressiveMode: boolean;
}

export interface ReminderSetting {
  channels: NotificationChannel[];
  standardCadence: number[]; // e.g. [3, 1] = 3 days and 1 day before
  whatsappNumber?: string;
}

export interface UpcomingRenewal extends Subscription {
  daysUntil: number;
  urgency: UrgencyLevel;
}
