"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { name: "Tips/Tricks", href: "/tips-and-tricks" },
  { name: "Saving", href: "/savings" },
  { name: "Budgeting", href: "/budgeting" },
  { name: "Investing", href: "/investing" },
  { name: "Goal Setting", href: "/goal-setting" },
  { name: "Games", href: "/games" },
  { name: "Our Team", href: "/our-team" },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <nav
      className={`bg-transparent backdrop-blur-md backdrop-brightness-95 shadow-md absolute w-full left-0 top-0 z-50 ${
        isHome ? "text-tertiary" : "text-gray-300/80"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="text-xl font-bold">
          <Link className="text-gray-300" href="/">💰 Finance Forward</Link>
        </div>
        <ul className="flex space-x-4 text-sm">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`px-3 py-1 rounded-md ${
                  isHome ? "hover:bg-secondary" : "hover:bg-tertiary"
                } ${
                  pathname === item.href ? "bg-tertiary font-semibold" : ""
                }`}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
