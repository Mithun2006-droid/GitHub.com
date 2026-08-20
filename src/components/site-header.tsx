"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import {
  headerMenus,
  pricingLink,
  type NavMenu,
} from "@/lib/navigation";
import {
  ArrowRightIcon,
  ChevronDownIcon,
  GitHubMarkIcon,
  SearchIcon,
  ThreeBarsIcon,
  XIconMenu,
} from "./icons";
import { buttonClass } from "./ui";

function SignOutActions({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`flex items-center gap-2 ${compact ? "flex md:hidden" : ""}`}>
      <a
        href="https://github.com/login"
        className={`rounded-brand-sm px-3 py-2 type-ui text-fg no-underline transition-colors hover:text-fg-muted ${
          compact ? "hidden md:inline-flex" : ""
        }`.trim()}
      >
        Sign in
      </a>
      <a
        href="https://github.com/signup?ref_cta=Sign+up&source=header-home"
        className={`${buttonClass("primary", "min-h-10 px-4 text-[14px]")} ${
          compact ? "md:hidden" : ""
        }`.trim()}
      >
        Sign up
      </a>
    </div>
  );
}

function DropdownPanel({ menu }: { menu: NavMenu }) {
  return (
    <div className="absolute left-0 top-[calc(100%+8px)] z-50 min-w-max">
      <div
        className="overflow-hidden rounded-brand-md border border-hairline bg-canvas py-1 shadow-[0_8px_24px_rgba(1,4,9,0.6)]"
        style={{ animation: "menu-in 0.15s var(--ease-brand-out)" }}
      >
        <div className="flex gap-10 p-7 max-lg:grid max-lg:grid-cols-2 max-lg:gap-8">
          {menu.groups.map((group) => (
            <div key={group.heading} className="flex min-w-44 flex-col gap-5">
              <p className="type-meta uppercase tracking-wide text-fg-subtle">
                {group.heading}
              </p>
              <ul className="flex list-none flex-col gap-4 p-0">
                {group.items.map((item) => (
                  <li key={item.title}>
                    <a
                      href={item.href}
                      className="group/item inline-flex max-w-[260px] flex-col gap-0.5 no-outline"
                    >
                      <span className="type-meta fw-medium-brand text-fg transition-colors group-hover/item:text-link">
                        {item.title}
                      </span>
                      {item.description ? (
                        <span className="text-[12px] leading-4 text-fg-subtle">
                          {item.description}
                        </span>
                      ) : null}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {menu.trailingLink ? (
          <div className="border-t border-hairline bg-surface px-7 py-4 xl:px-8">
            <a
              href={menu.trailingLink.href}
              className="inline-flex items-center gap-1.5 type-meta fw-medium-brand text-link no-underline"
            >
              {menu.trailingLink.title}
              <ArrowRightIcon size={14} />
            </a>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function SearchDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (open) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 30);
      document.body.style.overflow = "hidden";
      return () => {
        window.clearTimeout(t);
        document.body.style.overflow = "";
      };
    }
  }, [open]);

  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[100] flex justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
        if (e.key === "Tab") {
          // Simple focus trap between input and the last suggestion button.
          const dialog = e.currentTarget.firstElementChild as HTMLElement | null;
          const focusables = dialog?.querySelectorAll<HTMLElement>(
            "input, button, a[href]",
          );
          if (!focusables || focusables.length === 0) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search GitHub"
        className="h-fit w-full max-w-xl overflow-hidden rounded-brand-lg border border-hairline bg-surface shadow-[0_16px_48px_rgba(1,4,9,0.8)]"
      >
        <form
          className="flex items-center gap-3 border-b border-hairline px-4"
          onSubmit={(e) => {
            e.preventDefault();
            const q = query.trim();
            window.location.href = q
              ? `https://github.com/search?q=${encodeURIComponent(q)}`
              : "https://github.com/search";
          }}
        >
          <SearchIcon size={16} className="shrink-0 text-fg-subtle" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            type="search"
            placeholder="Search or jump to…"
            aria-label="Search or jump to…"
            className="h-14 w-full bg-transparent type-ui text-fg outline-none placeholder:text-fg-subtle"
          />
          <kbd className="hidden shrink-0 rounded-brand-sm border border-edge px-2 py-1 font-mono text-[11px] text-fg-subtle sm:block">
            esc
          </kbd>
        </form>
        <div className="flex flex-col gap-1 p-3">
          <p className="px-2 pb-1 text-[12px] uppercase tracking-wide text-fg-subtle">
            Suggestions
          </p>
          {["github/next.js", "actions/starter-workflows", "topics: react"].map(
            (s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  window.location.href = `https://github.com/search?q=${encodeURIComponent(
                    s.replace("topics: ", "topic:"),
                  )}`;
                }}
                className="rounded-brand-sm px-2 py-2 text-left type-meta text-fg-muted transition-colors hover:bg-surface-2 hover:text-fg"
              >
                {s}
              </button>
            ),
          )}
        </div>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const raf = window.requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      const target = e.target;
      const typing =
        target instanceof HTMLElement &&
        (["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName) ||
          target.isContentEditable);
      if (e.key === "/" && !typing && !searchOpen) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [searchOpen]);

  const closeAll = useCallback(() => setOpenMenu(null), []);

  useEffect(() => {
    if (openMenu === null) return;
    const onDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        closeAll();
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [openMenu, closeAll]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  function menuKeyDown(e: KeyboardEvent, label: string) {
    if (e.key === "Escape") {
      setOpenMenu(null);
      (e.currentTarget as HTMLElement).focus();
    }
    if (e.key === "ArrowDown" && openMenu === label) {
      e.preventDefault();
      const panel = navRef.current?.querySelector<HTMLElement>(
        `[data-panel="${label}"] a`,
      );
      panel?.focus();
    }
  }

  return (
    <>
      <a href="#start-of-content" className="skip-link">
        Skip to content
      </a>
      <header
        className={`sticky top-0 z-50 w-full border-b transition-colors duration-300 ${
          scrolled || mobileOpen
            ? "border-hairline bg-canvas"
            : "border-transparent bg-canvas"
        }`}
      >
        <div className="container-page flex h-16 items-center gap-4 lg:px-8">
          {/* Mobile: menu toggle / Desktop: logo */}
          <button
            type="button"
            className="-ml-2 rounded-brand-sm p-2 text-fg cursor-pointer lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? (
              <XIconMenu size={20} />
            ) : (
              <ThreeBarsIcon size={20} />
            )}
            <span className="visually-hidden">
              {mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            </span>
          </button>

          <Link
            href="/"
            aria-label="Homepage"
            className="mr-2 text-fg transition-opacity hover:opacity-80 lg:mr-4"
          >
            <GitHubMarkIcon size={32} />
          </Link>

          {/* Desktop nav */}
          <div
            ref={navRef}
            className="relative hidden min-w-0 flex-1 items-center lg:flex"
          >
            <nav aria-label="Global">
              <ul className="m-0 flex list-none items-center p-0">
                {headerMenus.map((menu) => {
                  const open = openMenu === menu.label;
                  return (
                    <li key={menu.label} className="relative">
                      <button
                        type="button"
                        className={`flex cursor-pointer items-center gap-1 rounded-brand-sm px-2 py-2 type-ui fw-medium-brand text-fg transition-colors hover:text-fg-muted ${
                          open ? "text-fg-muted" : ""
                        }`}
                        aria-expanded={open}
                        aria-haspopup="true"
                        onClick={() =>
                          setOpenMenu(open ? null : menu.label)
                        }
                        onMouseEnter={() => setOpenMenu(menu.label)}
                        onKeyDown={(e) => menuKeyDown(e, menu.label)}
                      >
                        {menu.label}
                        <ChevronDownIcon
                          size={12}
                          className={`transition-transform duration-200 ${
                            open ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {open ? (
                        <div data-panel={menu.label}>
                          <DropdownPanel menu={menu} />
                        </div>
                      ) : null}
                    </li>
                  );
                })}
                <li>
                  <Link
                    href={pricingLink.href}
                    className="rounded-brand-sm px-2 py-2 type-ui fw-medium-brand text-fg no-underline transition-colors hover:text-fg-muted"
                  >
                    {pricingLink.title}
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          {/* Search + auth */}
          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="hidden h-8 w-[200px] cursor-pointer items-center gap-2 rounded-brand-md border border-[#ffffff26] bg-[#0d1117] px-2.5 type-meta text-fg-muted transition-colors hover:border-[#ffffff4d] hover:text-fg 2xl:flex"
              aria-label="Search GitHub"
            >
              <SearchIcon size={14} />
              <span className="truncate">Search</span>
              <kbd className="ml-auto rounded-brand-sm border border-edge px-1.5 font-mono text-[11px] leading-4">
                /
              </kbd>
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="rounded-brand-sm p-2 text-fg cursor-pointer transition-colors hover:text-fg-muted 2xl:hidden"
              aria-label="Search GitHub"
            >
              <SearchIcon size={16} />
            </button>
            <div className="hidden items-center gap-2 lg:flex">
              <SignOutActions />
            </div>
            <div className="lg:hidden">
              <SignOutActions compact />
            </div>
          </div>
        </div>

        {/* Mobile full-screen menu */}
        <div
          id="mobile-menu"
          hidden={!mobileOpen}
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-hairline bg-canvas lg:hidden"
        >
          <nav aria-label="Global" className="container-page py-6">
            <ul className="m-0 flex list-none flex-col p-0">
              {headerMenus.map((menu) => {
                const expanded = mobileExpanded === menu.label;
                return (
                  <li key={menu.label} className="border-b border-hairline">
                    <button
                      type="button"
                      className="flex w-full cursor-pointer items-center justify-between py-4 text-left text-xl fw-semibold-brand text-fg"
                      aria-expanded={expanded}
                      aria-controls={`mobile-panel-${menu.label}`}
                      onClick={() =>
                        setMobileExpanded(expanded ? null : menu.label)
                      }
                    >
                      {menu.label}
                      <ChevronDownIcon
                        size={16}
                        className={`transition-transform duration-200 ${
                          expanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <div
                      id={`mobile-panel-${menu.label}`}
                      className="grid transition-[grid-template-rows] duration-300 ease-brand-in-out"
                      style={{ gridTemplateRows: expanded ? "1fr" : "0fr" }}
                    >
                      <div className="overflow-hidden">
                        <div className="flex flex-col gap-7 pb-6">
                          {menu.groups.map((group) => (
                            <div
                              key={group.heading}
                              className="flex flex-col gap-4"
                            >
                              <p className="type-meta uppercase tracking-wide text-fg-subtle">
                                {group.heading}
                              </p>
                              <ul className="m-0 flex list-none flex-col gap-4 p-0">
                                {group.items.map((item) => (
                                  <li key={item.title}>
                                    <a
                                      href={item.href}
                                      className="inline-flex flex-col gap-0.5"
                                    >
                                      <span className="type-ui text-fg">
                                        {item.title}
                                      </span>
                                      {item.description ? (
                                        <span className="text-[13px] text-fg-subtle">
                                          {item.description}
                                        </span>
                                      ) : null}
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                          {menu.trailingLink ? (
                            <a
                              href={menu.trailingLink.href}
                              className="inline-flex items-center gap-1.5 type-ui fw-medium-brand text-link"
                            >
                              {menu.trailingLink.title}
                              <ArrowRightIcon size={14} />
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
              <li className="border-b border-hairline">
                <Link
                  href={pricingLink.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-4 text-xl fw-semibold-brand text-fg"
                >
                  {pricingLink.title}
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />

      <style>{`
        @keyframes menu-in {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
}
