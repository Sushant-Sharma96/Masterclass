/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { Search } from "lucide-react";
import Container from "./container";
import MobileMenu from "./mobile-menu";
import NavDropdown from "./nav-dropdown";
import { cn } from "../../lib/utils";
import { primaryCategories, moreMenu, primaryLinks } from "../../data/nav";

const ET_LOGO_SRC = "https://img.etb2bimg.com/files/cp/36ff4fb426c6716d3433.png";

const UTILITY_LINKS = [
  { label: "For Organisations", href: "#enquire" },
  { label: "Why ET", href: "#why-et" },
  { label: "Contact", href: "#final-cta" },
];

const PRIMARY_NAV: { label: string; href: string; external?: boolean }[] = [
  { label: "All Programmes", href: primaryLinks.allProgrammes },
  { label: "Workshops", href: primaryLinks.workshops, external: true },
  { label: "The Masters", href: primaryLinks.masters },
];

// Subtle utility search — icon that expands to a slim inline input (muted, no gold).
function HeaderSearch() {
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        window.location.href = "/programmes";
        setOpen(false);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
      className="flex items-center"
    >
      <div
        className={cn(
          "flex items-center overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          open ? "w-44 border-b border-white/20" : "w-0"
        )}
      >
        <input
          ref={inputRef}
          type="search"
          placeholder="Search programmes"
          tabIndex={open ? 0 : -1}
          onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
          className="w-full bg-transparent py-1 font-sans text-[12px] text-white placeholder:text-white/35 focus:outline-none [&::-webkit-search-cancel-button]:appearance-none"
        />
      </div>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close search" : "Search"}
        aria-expanded={open}
        className="p-1.5 rounded-full text-white/45 transition-colors duration-300 hover:text-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
      >
        <Search size={16} strokeWidth={1.5} />
      </button>
    </form>
  );
}

function BarLink({
  label,
  href,
  external,
}: {
  label: string;
  href: string;
  external?: boolean;
  key?: string;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group relative shrink-0 whitespace-nowrap font-sans text-[13px] tracking-[0.04em] text-white/60 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 focus-visible:rounded-[2px]"
    >
      {label}
      <span className="pointer-events-none absolute -bottom-1.5 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-gold transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
    </a>
  );
}

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 80);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full">
      <div
        className={cn(
          "w-full border-b transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          isScrolled
            ? "bg-[rgba(13,18,40,0.85)] backdrop-blur-[20px] border-white/10"
            : "bg-transparent border-transparent"
        )}
      >
        <Container>
          {/* Row 1 — brand + utility */}
          <div
            className={cn(
              "flex items-center justify-between transition-all duration-300",
              isScrolled ? "py-2" : "py-3"
            )}
          >
            <a href="/" className="group shrink-0" aria-label="ET Masterclass home">
              <img
                src={ET_LOGO_SRC}
                alt="ET Masterclass — From The Economic Times"
                referrerPolicy="no-referrer"
                className="h-9 md:h-10 w-auto transition-opacity duration-300 group-hover:opacity-90"
              />
            </a>

            <div className="hidden lg:flex items-center gap-6">
              <nav className="flex items-center gap-6" aria-label="Utility">
                {UTILITY_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="font-sans text-[12px] tracking-[0.03em] text-white/45 transition-colors duration-300 hover:text-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 focus-visible:rounded-[2px]"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
              <HeaderSearch />
              <a
                href="#enquire"
                className="inline-flex items-center justify-center rounded-full bg-gold px-5 py-2.5 font-sans text-[13px] font-semibold tracking-[0.02em] text-navy transition-all duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-gold-2 hover:shadow-[0_8px_28px_-6px_rgba(201,162,39,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
              >
                Talk to an Advisor
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden flex flex-col justify-center items-center gap-1.5 w-9 h-9 rounded-full border border-white/10 text-white hover:bg-white/5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
              aria-label="Open navigation menu"
            >
              <span className="w-4 h-[1.5px] bg-white rounded-full"></span>
              <span className="w-4 h-[1.5px] bg-white rounded-full"></span>
            </button>
          </div>

          {/* Row 2 — discovery + categories (Maven row, single line, no wrap) */}
          <nav
            className={cn(
              "hidden lg:flex flex-nowrap items-center gap-4 border-t border-white/5 transition-all duration-300",
              isScrolled ? "py-2" : "py-3"
            )}
            aria-label="Programmes and categories"
          >
            <div className="flex shrink-0 items-center gap-5">
              {PRIMARY_NAV.map((link) => (
                <BarLink key={link.href} {...link} />
              ))}
            </div>

            <span className="h-4 w-px shrink-0 bg-white/15" aria-hidden="true" />

            <div className="flex shrink-0 items-center gap-4">
              {primaryCategories.map((cat, i) => (
                <NavDropdown
                  key={cat.label}
                  label={cat.label}
                  menu={cat.menu}
                  align={i >= 3 ? "right" : "left"}
                />
              ))}
              <NavDropdown label="More" menu={moreMenu} align="right" />
            </div>
          </nav>
        </Container>
      </div>

      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </header>
  );
}
