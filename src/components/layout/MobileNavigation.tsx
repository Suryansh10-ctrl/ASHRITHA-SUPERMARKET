"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, MapPin } from "lucide-react";
import { primaryNavItems } from "@/data/navigation";
import { BrandMark } from "@/components/layout/BrandMark";

interface MobileNavigationProps {
  id: string;
  isOpen: boolean;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function MobileNavigation({
  id,
  isOpen,
  onClose,
  triggerRef,
}: MobileNavigationProps) {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (!isOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        triggerRef.current?.focus();
      }
      return;
    }

    wasOpenRef.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Move focus inside the drawer on open.
    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusable.length === 0) return;

        const first = focusable[0]!;
        const last = focusable[focusable.length - 1]!;
        const active = document.activeElement as HTMLElement | null;

        if (event.shiftKey) {
          if (!active || active === first || !dialogRef.current.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else {
          if (!active || active === last || !dialogRef.current.contains(active)) {
            event.preventDefault();
            first.focus();
          }
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose, triggerRef]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      id={id}
      ref={dialogRef}
    >
      <div
        className="absolute inset-0 bg-ink/55 transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="on-leaf absolute inset-y-0 right-0 flex w-full max-w-xs flex-col bg-leaf text-cream shadow-xl">
        <div className="flex items-center justify-between border-b border-cream/15 px-5 py-4">
          <Link
            href="/"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center gap-2.5 text-cream"
          >
            <BrandMark className="h-8 w-8 shrink-0" />
            <span className="font-heading text-base font-extrabold leading-tight tracking-[-0.02em]">
              Ashritha Supermarket
            </span>
          </Link>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius)] border border-cream/30 text-cream transition-colors hover:bg-cream hover:text-leaf cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile primary" className="flex-1 overflow-y-auto px-5 py-6">
          <ul className="flex flex-col gap-1">
            {primaryNavItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href.replace(/\/$/, ""));

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex min-h-[48px] items-center justify-between rounded-[var(--radius)] px-4 text-base font-medium transition-colors duration-200 ${
                      isActive
                        ? "bg-cream text-leaf font-semibold"
                        : "text-cream hover:bg-cream/12"
                    }`}
                  >
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-8 border-t border-cream/15 pt-6">
            <Link
              href="/stores/"
              onClick={onClose}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[var(--radius)] bg-mango px-4 py-3 text-[0.95rem] font-semibold text-ink transition-colors hover:bg-[#f2b224]"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>Find a Store</span>
            </Link>
          </div>
        </nav>

        <div className="border-t border-cream/15 px-5 py-4 text-xs text-cream/80">
          Part of Ashritha Group
        </div>
      </div>
    </div>
  );
}
