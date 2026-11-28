"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Close, Menu } from "@/components/icons";
import { Logo } from "@/components/Logo";

const navItems = [
  { label: "Packages", href: "/#packages" },
  { label: "About", href: "/#about" },
  { label: "Process", href: "/#process" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className={`site-header${scrolled || open ? " is-scrolled" : ""}`}>
      <div className="shell header-inner">
        <Link href="/" className="brand" aria-label="Logobeas — home">
          <Logo />
        </Link>

        <nav className="desktop-nav" aria-label="Primary">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <Link href="/#packages" className="button button-small button-light desktop-only">
            Start a project
          </Link>
          <button
            type="button"
            className="menu-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`mobile-menu${open ? " is-open" : ""}`} aria-hidden={!open}>
        <nav className="mobile-nav" aria-label="Mobile">
          {navItems.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              className="mobile-nav-link"
              style={{ transitionDelay: open ? `${80 + index * 45}ms` : "0ms" }}
              tabIndex={open ? 0 : -1}
            >
              <span className="mobile-nav-index">0{index + 1}</span>
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/#packages"
          className="button button-light mobile-menu-cta"
          tabIndex={open ? 0 : -1}
        >
          Explore packages
        </Link>
        <p className="mobile-menu-note">Independent logo design studio · logobeas.it</p>
      </div>
    </header>
  );
}
