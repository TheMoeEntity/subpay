import { APP_NAME } from "@/lib/data/constants";
import Link from "next/link";
import { navItems } from "./Sidebar";
import { usePathname } from "next/navigation";

export default function NavContent() {
  const pathname = usePathname();
  return (
    <>
      {/* Logo */}
      <div className="mb-8 px-2">
        <span className="text-xl font-bold text-[#1e3a5f]">{APP_NAME}</span>
        <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-0.5">
          Financial Architect
        </p>
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-1 flex-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                isActive
                  ? "bg-[#1e3a5f] text-white"
                  : "text-gray-500 hover:bg-gray-50 hover:text-[#1e3a5f]"
              }`}
            >
              <span className={isActive ? "text-white" : "text-gray-400"}>
                {item.icon}
              </span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Add New Subscription CTA */}
      <Link
        href="/subscriptions/new"
        className="flex items-center gap-2 bg-[#1e3a5f] text-white text-sm font-semibold px-4 py-3 rounded-xl mt-4 hover:bg-[#162d4a] transition-colors"
      >
        <span className="text-lg leading-none">+</span>
        Add New Subscription
      </Link>
    </>
  );
}
