"use client";

import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
  { href: "#about", label: "About", id: "about" },
  { href: "#work", label: "Work", id: "work" },
  { href: "#skills", label: "Skills", id: "skills" },
  { href: "#contact", label: "Contact", id: "contact" },
];

export function SiteHeader() {
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [hasPopover, setHasPopover] = useState(true);

  useEffect(() => {
    const supportsPopover =
      typeof HTMLElement !== "undefined" &&
      Object.hasOwn(HTMLElement.prototype, "popover");
    setHasPopover(supportsPopover);

    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    const syncPopoverAttr = (collapsed: boolean) => {
      if (!supportsPopover) {
        if (!collapsed) setMenuOpen(false);
        return;
      }

      const wasOpen = menu.matches(":popover-open");
      if (collapsed) {
        menu.setAttribute("popover", "auto");
        if (wasOpen) {
          try {
            menu.showPopover();
          } catch {
            // Ignore if already open
          }
        }
      } else {
        if (wasOpen) {
          try {
            menu.hidePopover();
          } catch {
            // Ignore
          }
        }
        menu.removeAttribute("popover");
        setMenuOpen(false);
      }
    };

    const measure = () => {
      const mobileViewport = window.matchMedia("(max-width: 760px)").matches;
      if (mobileViewport) {
        setIsCollapsed(true);
        syncPopoverAttr(true);
        return;
      }

      header.classList.add("is-measuring");
      header.classList.remove("is-collapsed");
      const overflows = inner.scrollWidth > inner.clientWidth + 1;
      if (overflows) {
        header.classList.add("is-collapsed");
      }
      setIsCollapsed(overflows);
      syncPopoverAttr(overflows);

      requestAnimationFrame(() => {
        header.classList.remove("is-measuring");
      });
    };

    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(header);
    ro.observe(inner);

    const onToggle = (e: Event) => {
      const toggleEvent = e as ToggleEvent;
      setMenuOpen(toggleEvent.newState === "open");
    };
    menu.addEventListener("toggle", onToggle);

    return () => {
      ro.disconnect();
      menu.removeEventListener("toggle", onToggle);
    };
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.4] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleManualToggle = () => {
    if (!hasPopover) {
      setMenuOpen((prev) => !prev);
    }
  };

  const handleLinkClick = () => {
    if (!isCollapsed) return;
    if (hasPopover && menuRef.current?.matches(":popover-open")) {
      try {
        menuRef.current.hidePopover();
      } catch {
        // Ignore
      }
    } else {
      setMenuOpen(false);
    }
  };

  return (
    <header
      ref={headerRef}
      className={`site-header${isCollapsed ? " is-collapsed" : ""}`}
    >
      <div ref={innerRef} className="shell header-inner">
        <a className="wordmark" href="#top" aria-label="Uttam Vishwakarma home">
          <span>Uttam Vishwakarma</span>
          <i aria-hidden="true" />
        </a>

        <nav className="site-nav" aria-label="Primary">
          <button
            className="menu-button"
            type="button"
            popoverTarget={hasPopover ? "site-menu" : undefined}
            popoverTargetAction={hasPopover ? "toggle" : undefined}
            aria-controls="site-menu"
            aria-expanded={menuOpen}
            onClick={handleManualToggle}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 4.5h12M2 8h12M2 11.5h12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <span>Menu</span>
          </button>

          <ul
            id="site-menu"
            ref={menuRef}
            className={`site-menu${!hasPopover && menuOpen ? " is-open" : ""}`}
          >
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  aria-current={activeId === item.id ? "location" : undefined}
                  onClick={handleLinkClick}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="menu-cta-item">
              <a
                className="menu-cta-link"
                href="#contact"
                onClick={handleLinkClick}
              >
                Let&apos;s talk <span className="arrow" aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
        </nav>

        <div className="header-actions">
          <ThemeToggle />
          <a className="nav-cta" href="#contact">
            Let&apos;s talk <span className="arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <div className="scroll-progress" aria-hidden="true" />
    </header>
  );
}
