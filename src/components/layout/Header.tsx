"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { navLinks } from "@/lib/content";

export function Header() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    const focusTimer = window.setTimeout(() => firstLinkRef.current?.focus(), 120);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      clearTimeout(focusTimer);
    };
  }, [open]);

  const isCurrent = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
    <motion.header
      initial={reduceMotion ? undefined : { y: -24, opacity: 0 }}
      animate={reduceMotion ? undefined : { y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`absolute inset-x-0 top-0 z-50 max-lg:fixed ${
        scrolled
          ? "max-lg:border-b max-lg:border-line max-lg:bg-soft/95 max-lg:backdrop-blur-md"
          : ""
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between px-5 py-5 sm:px-[30px] min-[1340px]:px-0 lg:py-[26px]">
        <Link
          href="/"
          aria-label="DHETech Nigeria Limited home"
          onClick={() => setOpen(false)}
          className="relative z-10 shrink-0 rounded-sm"
        >
          <Image
            src="/logos/dhetech-logo-dark.png"
            alt="DHETech"
            width={743}
            height={220}
            priority
            className="h-[30px] w-auto sm:h-[34px]"
          />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center justify-center gap-8">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  aria-current={isCurrent(link.href) ? "page" : undefined}
                  className="text-[17px] font-medium text-ink transition-colors hover:text-green"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <Button href="/contact">Contact Us</Button>
        </div>

        <button
          ref={toggleRef}
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
          className="relative z-10 flex size-11 flex-col items-center justify-center gap-[5px] rounded-full border border-line bg-white/60 backdrop-blur-sm transition-colors hover:border-ink lg:hidden"
        >
          <span
            aria-hidden="true"
            className={`block h-[2px] w-5 rounded-full bg-ink transition-transform duration-300 ${
              open ? "translate-y-[3.5px] rotate-45" : ""
            }`}
          />
          <span
            aria-hidden="true"
            className={`block h-[2px] w-5 rounded-full bg-ink transition-transform duration-300 ${
              open ? "-translate-y-[3.5px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>
    </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-navigation"
            key="mobile-navigation"
            initial={reduceMotion ? undefined : { opacity: 0, y: -16 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 top-[73px] z-40 overflow-y-auto border-t border-line bg-soft px-5 pb-10 pt-8 lg:hidden"
          >
            <nav aria-label="Mobile primary">
              <ul className="flex flex-col">
                {navLinks.map((link, index) => (
                  <li key={link.label} className="border-b border-line">
                    <Link
                      ref={index === 0 ? firstLinkRef : undefined}
                      href={link.href}
                      aria-current={isCurrent(link.href) ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between py-5 text-[28px] font-medium tracking-[-0.02em] text-ink transition-colors hover:text-green"
                    >
                      {link.label}
                      <span aria-hidden="true" className="text-2xl text-body">
                        ↗
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-8" onClick={() => setOpen(false)}>
              <Button href="/contact" className="w-full py-4 text-base">
                Contact Us
              </Button>
            </div>

            <p className="mt-8 text-sm leading-relaxed text-body">
              Technology training, industrial experience, and digital
              solutions — from DHETech Nigeria Limited.
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
