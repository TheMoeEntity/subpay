import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";
import NotificationPrompt from "@/components/ui/NotificationPrompt";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#f4f6f9]">
      <Sidebar />
      <Topbar />
      <main className="lg:ml-56 pt-14 min-h-screen">
        <div className="p-4 lg:p-6">{children}</div>
      </main>
      <NotificationPrompt />
    </div>
  );
}
