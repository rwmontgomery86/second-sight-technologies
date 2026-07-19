"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { navigation } from "@/lib/content";
import { trackEvent } from "@/lib/analytics";
import { OpticalMark } from "@/components/OpticalMark";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.dataset.menuOpen = open ? "true" : "false";
    return () => {
      delete document.body.dataset.menuOpen;
    };
  }, [open]);

  return (
    <header className="site-header">
      <a className="brand-link" href="#top" aria-label="Second Sight Technologies, home">
        <OpticalMark className="brand-mark" />
        <span className="brand-name">
          <span>Second Sight</span>
          <span>Technologies</span>
        </span>
      </a>

      <nav className="desktop-nav" aria-label="Primary navigation">
        {navigation.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      <a
        className="header-cta"
        href="#contact"
        onClick={() => trackEvent("cta_start_project", { location: "header" })}
      >
        Start a project
      </a>

      <button
        type="button"
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="sr-only">{open ? "Close navigation" : "Open navigation"}</span>
        <span aria-hidden="true" className="menu-toggle__line" />
        <span aria-hidden="true" className="menu-toggle__line" />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            {navigation.map((item, index) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {item.label}
              </a>
            ))}
            <a
              className="mobile-nav__cta"
              href="#contact"
              onClick={() => {
                setOpen(false);
                trackEvent("cta_start_project", { location: "mobile_navigation" });
              }}
            >
              Start a project
            </a>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
