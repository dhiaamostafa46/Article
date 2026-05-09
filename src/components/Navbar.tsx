"use client";

import Link from "next/link";
import { Phone, Mail } from "lucide-react";

const NAV_LINKS = [
  { name: "الرئيسية", href: "#hero" },
  { name: "عن الشركة", href: "#about" },
  { name: "الخدمات", href: "#services" },
  { name: "المشاريع", href: "#projects" },
  { name: "اتصل بنا", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="w-full bg-white border-b-4 border-[var(--accent)] z-50 relative">
      {/* Top Bar - Very corporate */}
      <div className="bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] py-2">
        <div className="container mx-auto px-6 flex justify-between items-center text-sm font-bold text-[var(--text-muted)]">
          <div className="flex gap-6">
            <span className="flex items-center gap-2">
              <Phone size={14} className="text-[var(--secondary)]" />
              <span dir="ltr">050 520 1122</span>
            </span>
            <span className="flex items-center gap-2">
              <Mail size={14} className="text-[var(--secondary)]" />
              <span>info@saifalamarah.com</span>
            </span>
          </div>
          <div className="hidden md:block">
            <span>شركة سيف العمارة للمقاولات العامة - تصنيف رابع</span>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Simple Text Logo matching official site */}
        <Link href="/" className="flex items-center gap-3">
          <div className="w-12 h-12 bg-[var(--accent)] flex items-center justify-center text-white font-black text-2xl border-b-4 border-[var(--secondary)]">
            س
          </div>
          <div className="flex flex-col">
            <span className="text-[var(--accent)] font-black text-2xl leading-none mb-1">
              سيف العمارة
            </span>
            <span className="text-[var(--text-muted)] text-xs font-bold tracking-widest uppercase">
              للمقاولات
            </span>
          </div>
        </Link>

        {/* Links */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[var(--text-main)] font-bold hover:text-[var(--secondary)] transition-colors text-lg"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a href="#contact" className="btn-primary hidden md:flex text-sm py-3 px-6">
          طلب عرض سعر
        </a>
      </div>
    </header>
  );
}
