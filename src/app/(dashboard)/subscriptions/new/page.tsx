import AddSubscriptionForm from "@/components/subscriptions/AddSubscriptionForm";

export default function NewSubscriptionPage() {
  return (
    <div className="flex flex-col gap-6 max-w-2xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">New Subscription</h1>
        <p className="text-sm text-gray-400 mt-0.5">
          Architecture your finances by tracking a new recurring expense.
        </p>
      </div>
      <AddSubscriptionForm />
    </div>
  );
}
