"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useAppState } from "@/components/providers/app-provider";
import { isDashboardRouteActive, resolveDashboardHref } from "@/lib/client/navigation";

export function Navbar() {
  const pathname = usePathname();
  const { user, onboardingComplete } = useAppState();
  const dashboardHref = resolveDashboardHref(Boolean(user));
  const shouldReduceMotion = useReducedMotion();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const navItems = [
    { href: "/", label: "Home", current: pathname === "/" },
    {
      href: dashboardHref,
      label: "Dashboard",
      current: isDashboardRouteActive(pathname, dashboardHref),
    },
    { href: "/profile", label: "Profile", current: pathname === "/profile" },
    { href: "/developer", label: "Developer", current: pathname === "/developer" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--border-subtle)] bg-[color-mix(in_srgb,var(--panel)_86%,transparent)] backdrop-blur-xl">
      <div className="mx-auto flex min-h-[4.5rem] max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-8">
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex min-w-0 items-center gap-3 transition hover:opacity-90"
        >
          <img
            src="/logo_2.png"
            alt="CultureLens logo"
            width={32}
            height={32}
            className="h-8 w-8 shrink-0 rounded-lg object-contain"
          />
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold tracking-tight text-foreground">
              CultureLens
            </span>
            {/* RESTYLE: Sentence case tagline instead of uppercase */}
            <span className="block truncate text-xs font-medium text-ink-soft">
              Global context, locally understood
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-2 md:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <NavLink key={item.href} href={item.href} current={item.current}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          {user?.name ? (
            <div className="flex items-center gap-3">
              <span className="hidden text-sm font-medium text-ink-soft lg:inline">
                {user.name}
              </span>
              <div
                className="flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-card)] bg-surface-elevated text-xs font-bold text-accent"
                aria-label={`Signed in as ${user.name}`}
              >
                {user.name[0].toUpperCase()}
              </div>
            </div>
          ) : onboardingComplete ? (
            <Link href="/profile" className="btn-secondary hidden px-3 py-1.5 text-xs sm:inline-flex">
              Set up Profile
            </Link>
          ) : null}

          {/* RESTYLE: 8px radius button, no capsule */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-card)] bg-surface-elevated text-foreground transition-colors duration-150 hover:border-[var(--border-card-hover)] hover:text-accent md:hidden"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Compact Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              key="mobile-nav-backdrop"
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-x-0 top-[4.5rem] bottom-0 z-30 bg-black/50 backdrop-blur-sm md:hidden"
              aria-hidden="true"
            />

            <motion.nav
              key="mobile-nav-drawer"
              id="mobile-nav-drawer"
              aria-label="Mobile navigation"
              initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="absolute inset-x-0 top-full z-40 border-b border-[var(--border-card)] bg-[var(--panel)] px-4 py-4 md:hidden"
            >
              <ul className="flex flex-col gap-1.5">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex min-h-[44px] items-center justify-between rounded-[var(--radius-sm)] px-4 py-2.5 text-base font-medium transition-colors duration-150 ${
                        item.current
                          ? "border border-[var(--border-cyan)] bg-surface-elevated text-accent"
                          : "border border-transparent text-ink-soft hover:text-foreground"
                      }`}
                    >
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>

              {!user?.name && onboardingComplete && (
                <div className="mt-3 border-t border-[var(--border-subtle)] pt-3 sm:hidden">
                  <Link
                    href="/profile"
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn-secondary min-h-[44px] w-full px-4 py-2 text-sm font-semibold"
                  >
                    Set up Profile
                  </Link>
                </div>
              )}
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

function NavLink({
  href,
  current,
  children,
}: {
  href: string;
  current: boolean;
  children: React.ReactNode;
}) {
  return (
    /* RESTYLE: Plain text nav link with 2px cyan underline on active, no capsule */
    <Link
      href={href}
      className={`rounded-[var(--radius-sm)] px-3 py-2 text-sm font-medium transition-colors duration-150 ${
        current
          ? "text-foreground underline decoration-accent decoration-2 underline-offset-[6px]"
          : "text-ink-soft hover:text-foreground"
      }`}
    >
      {children}
    </Link>
  );
}
