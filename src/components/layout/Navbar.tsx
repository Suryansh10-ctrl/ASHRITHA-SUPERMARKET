"use client";

import { useState, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MapPin } from "lucide-react";
import { primaryNavItems } from "@/data/navigation";
import { Container } from "@/components/ui/Container";
import { BrandMark } from "@/components/layout/BrandMark";
import { MobileNavigation } from "@/components/layout/MobileNavigation";

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuId = "mobile-navigation-drawer";

  const handleClose = useCallback(() => {
    setMenuOpen(false);
  }, []);

  return (
    <header className="on-leaf sticky top-0 z-40 border-b border-cream/15 bg-leaf text-cream">
      <Container>
        <div className="flex h-[72px] items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2.5 text-cream transition-opacity hover:opacity-90"
          >
            <BrandMark className="h-8 w-8 shrink-0 sm:h-9 sm:w-9" />
            <span className="flex flex-col leading-none">
              <span className="font-heading text-[1.05rem] font-extrabold tracking-[-0.02em] sm:text-[1.15rem]">
                Ashritha
              </span>
              <span className="mt-0.5 text-[0.7rem] font-medium uppercase tracking-[0.14em] text-cream/85">
                Supermarket
              </span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {primaryNavItems.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href.replace(/\/$/, ""));

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`inline-flex min-h-[44px] items-center rounded-[var(--radius)] px-3.5 text-[0.9375rem] font-medium transition-colors duration-200 ${
                        isActive
                          ? "bg-cream/15 font-semibold text-cream underline decoration-mango decoration-2 underline-offset-8"
                          : "text-cream/90 hover:bg-cream/10 hover:text-cream"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/stores/"
              className="hidden min-h-[44px] items-center justify-center gap-2 rounded-[var(--radius)] bg-mango px-4 py-2 text-[0.9375rem] font-semibold text-ink transition-colors duration-200 hover:bg-[#f2b224] active:bg-[#e8a820] lg:inline-flex"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>Find a Store</span>
            </Link>

            <Link
              href="/stores/"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius)] border border-cream/35 px-3 text-sm font-semibold text-cream transition-colors hover:bg-cream hover:text-leaf lg:hidden"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>Stores</span>
            </Link>

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls={menuId}
              aria-label="Open navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius)] border border-cream/35 text-cream transition-colors hover:bg-cream hover:text-leaf lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </Container>

      <MobileNavigation
        id={menuId}
        isOpen={menuOpen}
        onClose={handleClose}
        triggerRef={triggerRef}
      />
    </header>
  );
}
