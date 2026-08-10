"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flame, MessageCircle, User } from "lucide-react";

const tabs = [
  { href: "/discover", icon: Flame, label: "Discover" },
  { href: "/matches", icon: MessageCircle, label: "Matches" },
  { href: "/profile", icon: User, label: "Profile" },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center justify-around border-t border-white/10 bg-[#0f0f13]/90 backdrop-blur-md px-2 py-2">
      {tabs.map(({ href, icon: Icon, label }) => {
        const isActive = pathname === href || pathname.startsWith(href + "/");
        return (
          <Link
            key={href}
            href={href}
            className="flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-2xl transition-all"
          >
            <Icon
              size={22}
              className={
                isActive
                  ? "text-rose-400 drop-shadow-[0_0_8px_rgba(251,113,133,0.8)]"
                  : "text-white/40"
              }
              strokeWidth={isActive ? 2.5 : 1.8}
            />
            <span
              className={`text-[10px] font-medium transition-colors ${
                isActive ? "text-rose-400" : "text-white/30"
              }`}
            >
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
