"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#EBEAE5] bg-[#FCFBF8] py-16 mt-auto">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-start">
          
          {/* Logo & Philosophy */}
          <div className="col-span-1 md:col-span-6 flex flex-col gap-4">
            <Link href="/" className="flex flex-col">
              <span className="font-serif text-2xl tracking-tight text-[#111111]">
                Elizabeth Adefila
              </span>
              <span className="text-xs uppercase tracking-[0.15em] text-[#5F6368] font-sans">
                The Visibility Architect
              </span>
            </Link>
            <p className="max-w-md text-sm text-[#5F6368] leading-relaxed mt-2 font-sans font-light">
              I help founders, coaches and purpose-driven brands transform scattered ideas into compelling stories that build authority, earn trust and attract premium clients.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-span-1 md:col-span-3 flex flex-col gap-4">
            <span className="text-[10px] uppercase tracking-widest text-[#111111] font-semibold">
              Navigation
            </span>
            <ul className="flex flex-col gap-2.5">
              <li>
                <Link href="/" className="text-sm text-[#5F6368] hover:text-[#C46B48] transition-colors duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-[#5F6368] hover:text-[#C46B48] transition-colors duration-300">
                  About Elizabeth
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-sm text-[#5F6368] hover:text-[#C46B48] transition-colors duration-300">
                  Strategic Services
                </Link>
              </li>
              <li>
                <Link href="/work" className="text-sm text-[#5F6368] hover:text-[#C46B48] transition-colors duration-300">
                  Case Studies & Work
                </Link>
              </li>
              <li>
                <Link href="/journal" className="text-sm text-[#5F6368] hover:text-[#C46B48] transition-colors duration-300">
                  Journal & Writing
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-[#5F6368] hover:text-[#C46B48] transition-colors duration-300">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect & Newsletter Sign-up */}
          <div className="col-span-1 md:col-span-3 flex flex-col gap-4">
            <span className="text-[10px] uppercase tracking-widest text-[#111111] font-semibold">
              Connect
            </span>
            <ul className="flex flex-col gap-2.5 mb-4">
               <li>
                <a
                  href="https://wa.me/2348141540028"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-[#5F6368] hover:text-[#C46B48] transition-colors duration-300"
                >
                  WhatsApp <ArrowUpRight className="size-3" />
                </a>
              </li>
              
              <li>
                <a
                  href="https://www.linkedin.com/in/elizabeth-adefila-0ba462238/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-[#5F6368] hover:text-[#C46B48] transition-colors duration-300"
                >
                  LinkedIn <ArrowUpRight className="size-3" />
                </a>
              </li>
             
              <li>
                <a
                  href="https://medium.com/@elizabethadefila"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-[#5F6368] hover:text-[#C46B48] transition-colors duration-300"
                >
                  Medium <ArrowUpRight className="size-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-[#5F6368] hover:text-[#C46B48] transition-colors duration-300"
                >
                  Twitter <ArrowUpRight className="size-3" />
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#EBEAE5] mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-[#5F6368] font-sans font-light">
            &copy; {currentYear} Elizabeth Adefila. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-[#5F6368]">
            <Link href="/privacy" className="hover:text-[#C46B48] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#C46B48] transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
