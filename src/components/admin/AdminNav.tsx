"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

const NAV = [
  { label:"Overview", href:"/admin", icon:"📊" },
  { label:"Event Registrations", href:"/admin/events", icon:"🎟️" },
  { label:"Digital Participation", href:"/admin/digital", icon:"💻" },
  { label:"Patron Requests", href:"/admin/patrons", icon:"🤝" },
  { label:"Partner Enquiries", href:"/admin/partners", icon:"🏢" },
  { label:"Institutional Partners", href:"/admin/institutional", icon:"🏛️" },
  { label:"Volunteers", href:"/admin/volunteers", icon:"🙏" },
  { label:"International", href:"/admin/international", icon:"🌍" },
  { label:"Contact", href:"/admin/contact", icon:"✉️" },
];

export function AdminNav({ userName }: { userName: string }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <aside className="w-64 flex-shrink-0 flex flex-col"
      style={{ background: "rgba(255,255,255,0.03)", borderRight: "1px solid rgba(255,255,255,0.06)" }}>
      {/* Logo */}
      <div className="p-6 border-b border-white/5">
        <p className="text-gold-400 text-[10px] devanagari mb-1">ॐ नमो भगवते वासुदेवाय</p>
        <p className="text-white text-sm font-bold" style={{ fontFamily: "'Playfair Display',serif" }}>BGVM 2027</p>
        <p className="text-white/40 text-xs">Admin Dashboard</p>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4" aria-label="Admin navigation">
        <ul className="space-y-1" role="list">
          {NAV.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm transition-all duration-200",
                  pathname === item.href
                    ? "bg-gold-500/10 text-gold-400 border border-gold-500/20"
                    : "text-white/60 hover:text-white hover:bg-white/5"
                )}
              >
                <span aria-hidden="true">{item.icon}</span>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* User */}
      <div className="p-4 border-t border-white/5">
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl mb-2"
          style={{ background: "rgba(255,255,255,0.03)" }}>
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
            style={{ background: "rgba(200,150,44,0.2)", color: "#c8962c" }}>
            {userName.charAt(0).toUpperCase()}
          </div>
          <span className="text-white/70 text-sm truncate">{userName}</span>
        </div>
        <button onClick={handleLogout}
          className="w-full text-left px-4 py-2 text-sm text-white/40 hover:text-white hover:bg-white/5 rounded-xl transition-all">
          Sign Out
        </button>
      </div>
    </aside>
  );
}
