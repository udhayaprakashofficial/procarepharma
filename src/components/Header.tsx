"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { megaNav } from "@/data/company";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="procare-header-gradient sticky top-0 z-50 w-full bg-brand text-white shadow-[0_2px_12px_rgba(72,41,160,0.25)]">
      <div className="mx-auto flex w-full max-w-[1280px] items-center gap-4 px-4 py-3 sm:px-6 lg:py-3.5">
        <Logo light />

        <nav className="ml-6 hidden items-center gap-1 xl:flex">
          {megaNav.map((item) => {
            const basePath = item.href.split("#")[0];
            const active =
              pathname === basePath || pathname.startsWith(`${basePath}/`);
            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenMenu(item.label)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <Link
                  href={item.href}
                  className={`relative px-3 py-2 text-[13px] font-semibold transition ${
                    active || openMenu === item.label
                      ? "text-brand-accent"
                      : "text-white hover:text-white/90"
                  }`}
                >
                  {item.label}
                  {(active || openMenu === item.label) && (
                    <span className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-brand-accent" />
                  )}
                </Link>

                {openMenu === item.label && (
                  <div className="absolute left-0 top-full z-50 pt-3">
                    <div className="min-w-[420px] rounded-[1.75rem] bg-white p-6 shadow-xl ring-1 ring-black/5">
                      <div
                        className={`grid gap-8 ${
                          item.columns.length > 1 ? "grid-cols-2" : "grid-cols-1"
                        }`}
                      >
                        {item.columns.map((col, i) => (
                          <ul key={i} className="space-y-3">
                            {col.map((link) => (
                              <li key={link.href + link.label}>
                                <Link
                                  href={link.href}
                                  className="text-sm font-medium text-brand-deep transition hover:text-brand"
                                  onClick={() => setOpenMenu(null)}
                                >
                                  {link.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="ml-auto hidden items-center gap-4 lg:flex">
          <Link
            href="/contact"
            className="text-[13px] font-medium text-white/90 hover:text-white"
          >
            Contact
          </Link>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full border border-white/70 px-3.5 py-1.5 text-[13px] font-semibold text-white xl:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="site-navigation-menu"
          >
            <span className="hidden sm:inline">{mobileOpen ? "Close" : "Menu"}</span>
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        <button
          type="button"
          className="ml-auto inline-flex h-10 items-center gap-2 rounded-full border border-white/70 px-3.5 text-sm font-semibold text-white lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="site-navigation-menu"
        >
          {mobileOpen ? "Close" : "Menu"}
          {mobileOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="site-navigation-menu"
          className="border-t border-white/15 bg-brand-deep/95 px-4 py-4 xl:hidden"
        >
          <div className="mx-auto max-w-[1280px] space-y-4">
            {megaNav.map((item) => (
              <div key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2 text-sm font-bold text-white"
                >
                  {item.label}
                </Link>
                <div className="ml-2 space-y-1 border-l border-white/20 pl-3">
                  {item.columns.flat().map((link) => (
                    <Link
                      key={link.href + link.label}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-1.5 text-sm text-white/85"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-bold text-white"
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

function MenuIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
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
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
