"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const NAV_LINKS = [
  { label: "Homepage", href: "/admin/homepage" },
  { label: "Posts", href: "/admin/posts" },
  { label: "About", href: "/admin/about" },
];

export default function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <header className="flex items-center justify-between border-b border-white/10 px-8 py-6">
      <nav className="flex items-center gap-8">
        <span className="text-sm font-bold tracking-[0.25em] text-white">
          ADMIN
        </span>
        <ul className="flex items-center gap-6">
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`text-xs font-semibold tracking-[0.15em] transition-colors ${
                    active ? "text-white" : "text-white/50 hover:text-white"
                  }`}
                >
                  {link.label.toUpperCase()}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <button
        type="button"
        onClick={handleLogout}
        className="text-xs font-semibold tracking-[0.15em] text-white/60 hover:text-white"
      >
        LOG OUT
      </button>
    </header>
  );
}
