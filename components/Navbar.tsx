"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-[#EBEAE5] bg-[#FCFBF8]/80 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo & Subtitle */}
          <Link href="/" className="flex flex-col group">
            <span className="font-serif text-lg tracking-tight text-[#111111] transition-colors duration-300">
              Elizabeth Adefila
            </span>
            <span className="text-[10px] uppercase tracking-[0.15em] text-[#5F6368] font-sans">
              The Visibility Architect
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative text-xs uppercase tracking-widest transition-colors duration-300 py-2 hover:text-[#C46B48] ${
                    isActive ? "text-[#C46B48] font-medium" : "text-[#5F6368]"
                  }`}
                >
                  <span className="hover-underline-effect">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Book Discovery Call */}
          <div className="hidden md:flex items-center">
            <Link
              href="/work-with-elizabeth"
              className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#111111] text-xs uppercase tracking-widest text-[#111111] hover:bg-[#111111] hover:text-[#FCFBF8] transition-all duration-300 rounded-none font-medium"
            >
              Book Discovery Call
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-[#111111]"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <div className="md:hidden border-b border-[#EBEAE5] bg-[#FCFBF8] px-6 py-6 absolute top-20 left-0 w-full flex flex-col gap-6 animate-fade-in-up">
          <nav className="flex flex-col gap-4">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`text-sm uppercase tracking-widest transition-colors py-2 border-b border-[#FCFBF8] hover:text-[#C46B48] ${
                    isActive ? "text-[#C46B48] font-medium" : "text-[#5F6368]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <Link
            href="/work-with-elizabeth"
            onClick={() => setIsOpen(false)}
            className="w-full text-center px-4 py-3 bg-[#111111] text-xs uppercase tracking-widest text-[#FCFBF8] hover:bg-[#C46B48] transition-colors duration-300 rounded-none font-medium"
          >
            Book Discovery Call
          </Link>
        </div>
      )}
    </header>
  );
}
