"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, Menu } from "lucide-react";
import { XiknalIcon } from "./XiknalIcon";
import { buildCotizaGratisUrl, buildXiknalUrl, getHandoffMode } from "@/lib/ecosystem";

const NAV_ITEMS = [
  { href: "/nuevo", label: "Bóveda CoDi" },
  { href: "/demo", label: "Demo $1" },
  { href: "/#calculadoras", label: "Calculadoras" },
  { href: "/#kit-whatsapp", label: "Kit WhatsApp" },
] as const;

export function Header() {
  const pathname = usePathname();
  const menuRef = useRef<HTMLUListElement>(null);
  const handoffMode = getHandoffMode();

  const xiknalBadgeUrl = buildXiknalUrl({
    utmMedium: "header",
    triggerId: "header_badge",
  });
  const xiknalCtaUrl = buildXiknalUrl({
    utmMedium: "header",
    triggerId: "header_cta",
  });
  const cotizaGratisUrl = buildCotizaGratisUrl({ utmMedium: "header" });

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
      void import("@oddbird/popover-polyfill");
    }

    const menuEl = menuRef.current;
    if (!menuEl) return;

    const mql = window.matchMedia("(min-width: 768px)");
    const syncPopoverAttr = () => {
      if (mql.matches) {
        if (menuEl.matches(":popover-open")) {
          menuEl.hidePopover();
        }
        menuEl.removeAttribute("popover");
      } else {
        menuEl.setAttribute("popover", "auto");
      }
    };

    syncPopoverAttr();
    mql.addEventListener("change", syncPopoverAttr);
    return () => {
      mql.removeEventListener("change", syncPopoverAttr);
    };
  }, []);

  const closeMenuIfOpen = () => {
    const menuEl = menuRef.current;
    if (!menuEl) return;
    try {
      if (menuEl.hasAttribute("popover") && menuEl.matches(":popover-open")) {
        menuEl.hidePopover();
      }
    } catch {
      // Ignorar si el navegador aún no soporta :popover-open
    }
  };

  return (
    <header className="site-header sticky top-0 z-40 border-b border-[#CBD5E1] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            className="inline-flex items-baseline gap-0.5 text-lg font-extrabold tracking-tight text-[#0D1117] transition-opacity hover:opacity-85 aria-[current=page]:underline aria-[current=page]:decoration-[#e73f11] aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-4 sm:text-xl"
          >
            <span>ComoCobrar</span>
            <span className="font-mono text-[#e73f11]">.com</span>
          </Link>

          <a
            href={xiknalBadgeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-[#F1F5F9] px-2.5 py-1 text-xs font-medium text-[#475569] transition-colors hover:border-[#0D1117] hover:text-[#0D1117]"
          >
            <XiknalIcon size={13} color="#16A34A" decorative />
            <span>by</span>
            <strong className="font-semibold text-[#0D1117]">Xiknal</strong>
            <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
          </a>
        </div>

        <nav aria-label="Principal" className="flex items-center">
          <button
            type="button"
            popoverTarget="site-menu"
            popoverTargetAction="toggle"
            aria-controls="site-menu"
            className="menu-button inline-flex min-h-10 items-center gap-1.5 rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-semibold text-[#0D1117] transition-colors hover:bg-[#F1F5F9]"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
            <span>Menú</span>
          </button>

          <ul id="site-menu" ref={menuRef} className="site-menu" popover="auto">
            {NAV_ITEMS.map((item) => {
              const isActive =
                (item.href === "/nuevo" && pathname === "/nuevo") ||
                (item.href === "/demo" && pathname === "/demo") ||
                (item.href === "/#calculadoras" && pathname.startsWith("/calculadoras")) ||
                (item.href === "/#kit-whatsapp" && pathname.startsWith("/herramientas"));
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={closeMenuIfOpen}
                    className="block rounded-md px-3 py-2 text-sm font-medium text-[#475569] transition-colors hover:bg-[#F1F5F9] hover:text-[#0D1117] aria-[current=page]:font-semibold aria-[current=page]:text-[#0D1117] aria-[current=page]:underline aria-[current=page]:decoration-[#e73f11] aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-4 md:py-1.5"
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}

            <li className="md:ml-1">
              <a
                href={cotizaGratisUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenuIfOpen}
                className="inline-flex w-full items-center justify-between gap-1.5 rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-semibold text-[#0D1117] transition-colors hover:border-[#0D1117] hover:bg-[#F1F5F9] md:w-auto md:py-1.5"
              >
                <span>CotizaGratis</span>
                <ExternalLink className="h-3 w-3 text-[#64748b]" aria-hidden="true" />
              </a>
            </li>

            <li className="mt-1 md:ml-1.5 md:mt-0">
              <a
                href={xiknalCtaUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenuIfOpen}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-[#e73f11] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#c9340c] md:w-auto md:py-1.5"
              >
                <XiknalIcon size={14} color="#ffffff" decorative />
                <span>{handoffMode === "direct" ? "Abrir Xiknal" : "Solicitar acceso"}</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
