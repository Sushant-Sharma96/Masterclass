/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from "react";
import Header from "./components/layout/header";
import Footer from "./components/layout/footer";
import StickyCTA from "./components/layout/sticky-cta";
import { LeadDialogProvider } from "./components/ui/dialog-context";
import HomePage from "./pages/home-page";
import ProgrammesPage from "./pages/programmes-page";

function normalizePathname(path: string): string {
  const base = path.replace(/\/+$/, "") || "/";
  return base.startsWith("/") ? base : `/${base}`;
}

function usePathname() {
  const [pathname, setPathname] = useState(() =>
    normalizePathname(window.location.pathname),
  );

  useEffect(() => {
    const sync = () => {
      setPathname(normalizePathname(window.location.pathname));
    };
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  return pathname;
}

/** Client-side navigation for internal routes (avoids full reload on Vercel SPA). */
export function navigate(href: string) {
  const url = new URL(href, window.location.origin);
  if (url.origin !== window.location.origin) {
    window.location.href = href;
    return;
  }

  const next = normalizePathname(url.pathname);
  if (next === normalizePathname(window.location.pathname)) {
    if (url.hash) {
      window.location.hash = url.hash;
    }
    return;
  }

  window.history.pushState({}, "", `${next}${url.search}${url.hash}`);
  window.dispatchEvent(new PopStateEvent("popstate"));
  window.scrollTo({ top: 0, behavior: "auto" });
}

export default function App() {
  const pathname = usePathname();
  const isProgrammesHub =
    pathname === "/programmes" || pathname.startsWith("/programmes/");

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = (event.target as Element | null)?.closest("a[href]");
      if (!(target instanceof HTMLAnchorElement)) return;
      if (target.target && target.target !== "_self") return;

      const href = target.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
        return;
      }

      let url: URL;
      try {
        url = new URL(href, window.location.origin);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;

      const nextPath = normalizePathname(url.pathname);
      const isInternalRoute =
        nextPath === "/" ||
        nextPath === "/programmes" ||
        nextPath.startsWith("/programmes/") ||
        nextPath === "/masters";

      if (!isInternalRoute) return;

      event.preventDefault();
      navigate(`${nextPath}${url.search}${url.hash}`);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (pathname === "/masters" && !isProgrammesHub) {
      requestAnimationFrame(() => {
        document.getElementById("masters")?.scrollIntoView({ behavior: "smooth" });
      });
    }
  }, [pathname, isProgrammesHub]);

  return (
    <LeadDialogProvider>
      <div className="relative min-h-screen bg-navy text-body overflow-x-hidden selection:bg-gold/30 selection:text-white">
        <div className="film-grain" />
        <Header />
        {isProgrammesHub ? <ProgrammesPage /> : <HomePage />}
        <Footer />
        {!isProgrammesHub && <StickyCTA />}
      </div>
    </LeadDialogProvider>
  );
}
