"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { navLinks } from "@/data/company";
import { Logo } from "./Logo";

export function Header() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  function onSearch(e: FormEvent) {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/products?q=${encodeURIComponent(q)}` : "/products");
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#dfe3e6] bg-white shadow-sm">
      <div className="mx-auto flex max-w-[1200px] items-center gap-3 px-4 py-3 sm:gap-4 sm:px-6">
        <Logo />

        <form
          onSubmit={onSearch}
          className="relative mx-auto hidden flex-1 max-w-xl md:block"
        >
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for Medicine"
            className="w-full rounded-full border border-[#dfe3e6] bg-[#f5f8fa] py-2.5 pl-4 pr-12 text-sm text-[#30363c] outline-none transition focus:border-[#10847e] focus:bg-white focus:ring-2 focus:ring-[#10847e]/20"
          />
          <button
            type="submit"
            className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#10847e] text-white"
            aria-label="Search"
          >
            <SearchIcon />
          </button>
        </form>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <Link
            href="/contact"
            className="hidden rounded-full bg-[#10847e] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#0c6b66] sm:inline-flex"
          >
            Enquire Now
          </Link>
          <Link
            href="/about"
            className="hidden text-sm font-semibold text-[#30363c] hover:text-[#10847e] lg:inline"
          >
            About
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#dfe3e6] text-[#30363c] md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <nav className="hidden border-t border-[#eef2f3] bg-white md:block">
        <div className="mx-auto flex max-w-[1200px] gap-1 overflow-x-auto px-4 sm:px-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap px-3 py-3 text-sm font-semibold text-[#30363c] transition hover:text-[#10847e]"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>

      {menuOpen && (
        <div className="border-t border-[#dfe3e6] bg-white px-4 py-3 md:hidden">
          <form onSubmit={onSearch} className="mb-3 flex gap-2">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for Medicine"
              className="flex-1 rounded-full border border-[#dfe3e6] bg-[#f5f8fa] px-4 py-2.5 text-sm outline-none focus:border-[#10847e]"
            />
            <button
              type="submit"
              className="rounded-full bg-[#10847e] px-4 py-2 text-sm font-semibold text-white"
            >
              Go
            </button>
          </form>
          <div className="flex flex-col">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-[#eef2f3] py-3 text-sm font-semibold text-[#30363c]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
      <path
        d="M20 20L16.5 16.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
