"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight, Instagram, Linkedin, Mail, Menu, X, Youtube } from "lucide-react";
import { contactMailto, siteConfig } from "@/config/site";
import { BrandMark } from "@/components/ui/BrandMark";
import { TikTokIcon } from "@/components/ui/TikTokIcon";
import { cn } from "@/lib/cn";
import { EASE_LUX, staggerVariants } from "@/lib/motion";
import { useLockBodyScroll } from "@/lib/useLockBodyScroll";

const SECTION_IDS = siteConfig.nav.map((item) => item.href.replace("#", ""));
const FIRST_SECTION = SECTION_IDS[0] ?? "home";
const LAST_SECTION = SECTION_IDS[SECTION_IDS.length - 1] ?? "contact";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>(FIRST_SECTION);
  const [menuOpen, setMenuOpen] = useState(false);

  const reduceMotion = useReducedMotion() ?? false;
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  /* Set when a nav link is clicked. Holds that item as active while the page
     travels to it and while the matching block is in view — needed because
     `#about` and `#testimonials` share the same row and scroll position alone
     cannot tell which one the visitor picked. Released once the probe leaves
     the block (or after the scroll settles elsewhere). */
  const navLockRef = useRef<{ id: string; entered: boolean; at: number } | null>(null);

  useLockBodyScroll(menuOpen);

  /* Scroll state + scroll-spy ------------------------------------------------ */
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const scrollY = window.scrollY;
      setScrolled(scrollY > 24);

      const probe = scrollY + window.innerHeight * 0.34;

      /* Click lock takes priority over the scroll-spy heuristics. */
      const lock = navLockRef.current;
      if (lock) {
        const el = document.getElementById(lock.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          const top = rect.top + scrollY;
          const inRange = probe >= top - 2 && probe <= top + rect.height + 2;
          if (inRange) lock.entered = true;
          const travelling = !lock.entered && performance.now() - lock.at < 1400;
          if (inRange || travelling) {
            setActive(lock.id);
            return;
          }
        }
        navLockRef.current = null;
      }

      const atBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 8;
      if (atBottom) {
        setActive(LAST_SECTION);
        return;
      }

      /* Collect every section the probe has passed. `#about` and
         `#testimonials` sit side-by-side and share the same top, so a plain
         last-passed-wins loop can never tell them apart — resolve ties with a
         midpoint switch (first-in-nav wins the top half, last-in-nav the
         bottom half of the shared block). */
      const passed: { id: string; top: number; bottom: number }[] = [];
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const top = rect.top + scrollY;
        if (top <= probe) passed.push({ id, top, bottom: top + rect.height });
      }

      if (passed.length === 0) {
        setActive(FIRST_SECTION);
        return;
      }

      const maxTop = Math.max(...passed.map((entry) => entry.top));
      /* 2px tolerance: sub-pixel layout rounding must not break the tie. */
      const tied = passed.filter((entry) => maxTop - entry.top <= 2);

      if (tied.length > 1) {
        const shared = tied[0];
        const midpoint = shared.top + (shared.bottom - shared.top) / 2;
        const tiedIds = new Set(tied.map((entry) => entry.id));
        const firstTied = SECTION_IDS.find((id) => tiedIds.has(id));
        const lastTied = [...SECTION_IDS].reverse().find((id) => tiedIds.has(id));
        setActive(probe < midpoint ? (firstTied ?? LAST_SECTION) : (lastTied ?? LAST_SECTION));
        return;
      }

      setActive(tied[0].id);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  /* Close the drawer if the viewport grows into the desktop layout ----------- */
  useEffect(() => {
    /* Keep in sync with --breakpoint-lg (60rem = 960px). */
    const query = window.matchMedia("(min-width: 960px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  /* Drawer: Escape, focus trap, initial focus, focus restore ----------------- */
  useEffect(() => {
    if (!menuOpen) return;

    const previouslyFocused = (document.activeElement as HTMLElement | null) ?? menuButtonRef.current;
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 90);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }
      if (event.key !== "Tab") return;

      const panel = panelRef.current;
      if (!panel) return;

      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ).filter((el) => el.offsetParent !== null);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus?.({ preventScroll: true });
    };
  }, [menuOpen, closeMenu]);

  const solid = scrolled || menuOpen;

  const drawerVariants = reduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : { initial: { x: "100%" }, animate: { x: 0 }, exit: { x: "100%" } };

  const menuItemVariants: Variants = reduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.25 } } }
    : {
        hidden: { opacity: 0, x: 26 },
        show: { opacity: 1, x: 0, transition: { duration: 0.55, ease: EASE_LUX } },
      };

  const handleNavClick = (href: string) => {
    const id = href.replace("#", "");
    navLockRef.current = { id, entered: false, at: performance.now() };
    setActive(id);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-500 ease-lux",
          solid
            ? "border-line bg-ink/85 shadow-[0_18px_50px_-24px_rgba(0,0,0,0.95)] backdrop-blur-xl"
            : "border-transparent bg-transparent",
        )}
      >
        <div
          className={cn(
            "shell grid grid-cols-[1fr_auto] items-center transition-[height] duration-500 ease-lux lg:grid-cols-[1fr_auto_1fr]",
            scrolled ? "h-[66px]" : "h-[76px] sm:h-[82px]",
          )}
        >
          {/* Brand */}
          <a
            href="#home"
            onClick={() => handleNavClick("#home")}
            aria-label={`${siteConfig.brand.shortName} — back to top`}
            className="group inline-flex items-center gap-2.5 justify-self-start rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light focus-visible:ring-offset-4 focus-visible:ring-offset-ink sm:gap-3"
          >
            <BrandMark className="h-[22px] w-[22px] text-gold-light transition-transform duration-700 ease-lux group-hover:rotate-90 sm:h-6 sm:w-6" />
            <span className="font-serif text-[14.5px] font-semibold uppercase leading-none tracking-[0.25em] text-cream transition-colors duration-500 group-hover:text-gold-light sm:text-[15.5px] sm:tracking-[0.28em]">
              {siteConfig.brand.name}
            </span>
          </a>

          {/* Desktop navigation */}
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-6 xl:gap-9 2xl:gap-10">
              {siteConfig.nav.map((item) => {
                const id = item.href.replace("#", "");
                const isActive = active === id;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => handleNavClick(item.href)}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "group relative inline-flex py-2 text-[12.5px] font-medium tracking-[0.01em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light focus-visible:ring-offset-4 focus-visible:ring-offset-ink xl:text-[13px]",
                        isActive ? "text-cream" : "text-cream/70 hover:text-cream",
                      )}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute inset-x-0 -bottom-0.5 mx-auto h-px w-5 bg-gold-light transition-transform duration-500 ease-lux",
                          isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                        )}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 justify-self-end">
            <a
              href="#contact"
              onClick={() => handleNavClick("#contact")}
              className="group hidden h-9 items-center gap-2 rounded-full bg-[linear-gradient(135deg,#F1D7B7_0%,#E4C39D_48%,#D3AE84_100%)] px-5 text-[12.5px] font-semibold text-[#17110c] shadow-[0_12px_28px_-18px_rgba(0,0,0,0.9)] transition-[transform,box-shadow,filter] duration-500 ease-lux hover:-translate-y-0.5 hover:brightness-[1.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light focus-visible:ring-offset-2 focus-visible:ring-offset-ink sm:inline-flex"
            >
              Let&apos;s Talk
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-500 ease-lux group-hover:translate-x-1"
              />
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-cream transition-colors duration-300 hover:border-gold/60 hover:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light focus-visible:ring-offset-2 focus-visible:ring-offset-ink lg:hidden"
            >
              {menuOpen ? (
                <X aria-hidden="true" className="h-5 w-5" />
              ) : (
                <Menu aria-hidden="true" className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            key="mobile-menu-root"
            className="fixed inset-0 z-[60] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.3 }}
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={closeMenu}
            />

            <motion.div
              ref={panelRef}
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              initial={reduceMotion ? false : drawerVariants.initial}
              animate={drawerVariants.animate}
              exit={drawerVariants.exit}
              transition={{ duration: reduceMotion ? 0.2 : 0.55, ease: EASE_LUX }}
              className="absolute inset-y-0 right-0 flex w-[88%] max-w-[400px] flex-col overflow-y-auto border-l border-line bg-[#100E0C] shadow-[-40px_0_90px_-30px_rgba(0,0,0,0.95)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 top-1/4 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(201,164,119,0.16)_0%,transparent_65%)]"
              />

              <div className="relative flex items-center justify-between px-6 pb-5 pt-5">
                <span className="flex items-center gap-2.5">
                  <BrandMark className="h-6 w-6 text-gold-light" />
                  <span className="font-serif text-[15px] font-semibold uppercase leading-none tracking-[0.28em] text-cream">
                    {siteConfig.brand.name}
                  </span>
                </span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeMenu}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-cream transition-colors duration-300 hover:border-gold/60 hover:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light"
                >
                  <X aria-hidden="true" className="h-5 w-5" />
                </button>
              </div>

              <motion.nav
                aria-label="Mobile"
                className="relative flex-1 px-6 pt-4"
                initial={reduceMotion ? false : "hidden"}
                animate="show"
                variants={staggerVariants(0.06, 0.08)}
              >
                <ul className="flex flex-col">
                  {siteConfig.nav.map((item, index) => {
                    const id = item.href.replace("#", "");
                    const isActive = active === id;
                    return (
                      <motion.li
                        key={item.href}
                        variants={menuItemVariants}
                        className="border-b border-line/60"
                      >
                        <a
                          href={item.href}
                          onClick={() => {
                            handleNavClick(item.href);
                            closeMenu();
                          }}
                          aria-current={isActive ? "location" : undefined}
                          className="group flex items-baseline gap-4 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light"
                        >
                          <span className="w-6 text-[10px] font-semibold tracking-[0.24em] text-gold/70">
                            0{index + 1}
                          </span>
                          <span
                            className={cn(
                              "font-serif text-[1.75rem] leading-none transition-colors duration-300",
                              isActive
                                ? "italic text-gold-light"
                                : "text-cream group-hover:text-gold-light",
                            )}
                          >
                            {item.label}
                          </span>
                          <ArrowRight
                            aria-hidden="true"
                            className={cn(
                              "ml-auto h-4 w-4 self-center text-gold transition-all duration-500 ease-lux",
                              isActive
                                ? "translate-x-0 opacity-100"
                                : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100",
                            )}
                          />
                        </a>
                      </motion.li>
                    );
                  })}
                </ul>
              </motion.nav>

              <div className="relative mt-auto space-y-5 px-6 pb-8 pt-8">
                <a
                  href="#contact"
                  onClick={() => {
                    handleNavClick("#contact");
                    closeMenu();
                  }}
                  className="group flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-[linear-gradient(135deg,#F1D7B7_0%,#E4C39D_48%,#D3AE84_100%)] text-sm font-semibold text-[#17110c] shadow-[0_14px_32px_-18px_rgba(0,0,0,0.9)] transition-[filter,box-shadow] duration-500 ease-lux hover:brightness-[1.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light focus-visible:ring-offset-2 focus-visible:ring-offset-[#100E0C]"
                >
                  Let&apos;s Talk
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-500 ease-lux group-hover:translate-x-1"
                  />
                </a>

                <a
                  href={contactMailto}
                  className="flex items-center gap-3 text-[13px] text-sand transition-colors duration-300 hover:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light"
                >
                  <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-gold" />
                  <span className="truncate">{siteConfig.contact.email}</span>
                </a>

                <div className="flex items-center gap-3">
                  <a
                    href={siteConfig.social.youtube.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMenu}
                    aria-label={`${siteConfig.brand.shortName} on YouTube (link placeholder)`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-sand transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light"
                  >
                    <Youtube aria-hidden="true" className="h-[17px] w-[17px]" />
                  </a>
                  <a
                    href={siteConfig.social.instagram.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMenu}
                    aria-label={`${siteConfig.brand.shortName} on Instagram (link placeholder)`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-sand transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light"
                  >
                    <Instagram aria-hidden="true" className="h-[17px] w-[17px]" />
                  </a>
                  <a
                    href={siteConfig.social.linkedin.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMenu}
                    aria-label={`${siteConfig.brand.shortName} on LinkedIn (link placeholder)`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-sand transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light"
                  >
                    <Linkedin aria-hidden="true" className="h-[17px] w-[17px]" />
                  </a>
                  <a
                    href={siteConfig.social.tiktok.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMenu}
                    aria-label={`${siteConfig.brand.shortName} on TikTok (link placeholder)`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-sand transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light"
                  >
                    <TikTokIcon className="h-[15px] w-[15px]" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
