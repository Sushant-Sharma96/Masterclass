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

function usePathname() {
  const [pathname, setPathname] = useState(
    () => window.location.pathname.replace(/\/+$/, "") || "/",
  );

  useEffect(() => {
    const sync = () => {
      setPathname(window.location.pathname.replace(/\/+$/, "") || "/");
    };
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  return pathname;
}

export default function App() {
  const pathname = usePathname();
  const isProgrammesHub =
    pathname === "/programmes" || pathname.startsWith("/programmes/");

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
