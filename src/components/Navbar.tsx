
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Gallery", href: "/gallery" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isHome = pathname === "/";
  const transparent = isHome && !scrolled && !menuOpen;

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        transparent
          ? "bg-transparent text-white"
          : "border-b border-[#31563d]/10 bg-[#f8f5ef]/95 text-[#203e2d] backdrop-blur-xl"
      }`}
    >
      <div className="container-custom flex h-[76px] items-center justify-between lg:h-[82px]">
        {/* LOGO */}
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="relative z-50 flex flex-col leading-none"
        >
          <span className="text-[15px] font-bold tracking-[-0.045em] md:text-[17px]">
            GUDANG KREASI
          </span>

          <span
            className={`mt-1 text-[9px] font-semibold uppercase tracking-[0.28em] ${
              transparent ? "text-white/65" : "text-[#819080]"
            }`}
          >
            MANDIRI
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link) => {
            const active =
              pathname === link.href ||
              (link.href !== "/" &&
                pathname.startsWith(`${link.href}/`));

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-2 text-[13px] font-medium transition-opacity hover:opacity-60 ${
                  active ? "font-semibold" : ""
                }`}
              >
                {link.label}

                {active && (
                  <span
                    className={`absolute bottom-0 left-0 h-px w-full ${
                      transparent ? "bg-white" : "bg-[#31563d]"
                    }`}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* DESKTOP CONTACT */}
        <Link
          href="/contact"
          className={`hidden items-center gap-2 border px-5 py-3 text-[13px] font-semibold transition-all hover:gap-3 lg:inline-flex ${
            transparent
              ? "border-white/70 text-white hover:bg-white hover:text-[#203e2d]"
              : "border-[#31563d] text-[#31563d] hover:bg-[#31563d] hover:text-white"
          }`}
        >
          Let's Talk
          <ArrowUpRight size={16} />
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="relative z-50 flex h-11 w-11 items-center justify-center lg:hidden"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      {menuOpen && (
        <div className="border-t border-[#31563d]/10 bg-[#f8f5ef] text-[#203e2d] lg:hidden">
          <nav className="container-custom flex flex-col py-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`border-b border-[#31563d]/10 py-4 text-xl font-semibold tracking-[-0.04em] ${
                  pathname === link.href
                    ? "text-[#648168]"
                    : "text-[#203e2d]"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="mt-7 inline-flex w-fit items-center gap-3 border border-[#31563d] px-5 py-3 text-sm font-semibold"
            >
              Let's Talk
              <ArrowUpRight size={17} />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
