import SubscriptionDetail from "@/components/subscriptions/SubscriptionDetail";
import { getSubscription } from "@/lib/actions/subscription";
import { notFound } from "next/navigation";

export default async function SubscriptionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const subscription = await getSubscription(Number(id));
  if (!subscription) notFound();
  return <SubscriptionDetail subscription={subscription} />;
}
