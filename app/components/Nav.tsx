"use client";

import { smoothScrollTo } from "../utils/scroll";

const links = [
  { label: "About", href: "about" },
  { label: "Skills", href: "skills" },
  { label: "Works", href: "works" },
  { label: "Contact", href: "contact" },
];

export default function Nav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-sm border-b border-gray-100">
      <nav className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        <button className="text-sm text-[#311b92] font-semibold tracking-tight" onClick={() => smoothScrollTo("hero")}>Emi Setoguchi</button>

        <ul className="flex items-center gap-6">
          {links.map((link) => (
            <li key={link.label}>
              <button className="text-sm text-[#311b92] hover:text-[#3949ab] transition-colors" onClick={() => smoothScrollTo(link.href)}>{link.label}</button>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}