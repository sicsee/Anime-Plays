"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#recursos", label: "Recursos" },
  { href: "#como-funciona", label: "Como funciona" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onResize = () => { if (window.innerWidth > 820) setOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  function goTo(hash: string) {
    setOpen(false);
    // allow menu to close before scrolling on mobile
    requestAnimationFrame(() => {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  return (
    <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
      <div className="container">
        <nav className="nav" aria-label="Principal">
          <Link href="/" className="brand" aria-label="Anime Plays, página inicial">
            <Image src="/logo.png" alt="" width={38} height={38} className="brand-mark" priority />
            <span className="brand-name">Anime<span>Plays</span></span>
          </Link>

          <div className="nav-links">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="nav-link">{l.label}</a>
            ))}
          </div>

          <div className="nav-actions">
            <Link href="/auth/sign-in" className="btn btn-ghost btn-sm">Entrar</Link>
            <Link href="/auth/sign-up" className="btn btn-primary btn-sm">Criar conta</Link>
          </div>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        <div id="mobile-nav" className={`mobile-menu ${open ? "open" : ""}`}>
          <div className="mobile-menu-inner">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="nav-link" onClick={(e) => { e.preventDefault(); goTo(l.href); }}>
                {l.label}
              </a>
            ))}
            <div className="mobile-menu-divider" />
            <div className="mobile-menu-actions">
              <Link href="/auth/sign-in" className="btn btn-secondary btn-sm" onClick={() => setOpen(false)}>Entrar</Link>
              <Link href="/auth/sign-up" className="btn btn-primary btn-sm" onClick={() => setOpen(false)}>Criar conta grátis</Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
