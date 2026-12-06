"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

export type MenuLink = {
  href: string;
  label: string;
  current?: boolean;
  download?: boolean;
};

export default function MobileMenu({ links }: { links: MenuLink[] }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = (returnFocus = false) => {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  };

  useEffect(() => {
    if (!open) return;

    // Lock page scroll behind the menu.
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    // Move focus to the first link so keyboard and screen reader users land in the menu.
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }
      // Keep Tab cycling between the toggle and the menu links.
      if (e.key !== "Tab" || !panelRef.current || !buttonRef.current) return;
      const items = [buttonRef.current, ...panelRef.current.querySelectorAll<HTMLElement>("a")];
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    // Close if the window grows past the phone breakpoint.
    const mq = window.matchMedia("(min-width: 861px)");
    const onResize = () => mq.matches && setOpen(false);

    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <div className="mobile-menu">
      <button
        ref={buttonRef}
        type="button"
        className="menu-toggle"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
      >
        <svg className="menu-icon" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
          <path className="menu-line top" d="M3 8h18" />
          <path className="menu-line bottom" d="M3 16h18" />
        </svg>
      </button>

      <div id={panelId} ref={panelRef} className="menu-panel" data-open={open} hidden={!open}>
        <ul className="menu-list">
          {links.map((l) => (
            <li key={l.href}>
              {l.download ? (
                <a className="display menu-link" href={l.href} download onClick={() => close()}>
                  {l.label}
                </a>
              ) : (
                <Link
                  className="display menu-link"
                  href={l.href}
                  aria-current={l.current ? "page" : undefined}
                  onClick={() => close()}
                >
                  {l.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
        <Link className="cta menu-cta" href="/lets-talk" onClick={() => close()}>
          Let&apos;s talk
        </Link>
      </div>
    </div>
  );
}
