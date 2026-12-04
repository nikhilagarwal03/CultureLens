"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { useAppState } from "@/components/providers/app-provider";
import { isDashboardRouteActive, resolveDashboardHref } from "@/lib/client/navigation";
import VisitorCounter from "@/components/ui/visitor-counter";

export function Footer() {
  const pathname = usePathname();
  const { user } = useAppState();
  const [metrics, setMetrics] = useState<{ searches: number } | null>(null);
  const dashboardHref = resolveDashboardHref(Boolean(user));

  useEffect(() => {
    fetch("/api/metrics")
      .then((res) => res.json())
      .then(setMetrics)
      .catch(() => setMetrics(null));
  }, []);

  const navItems = [
    { href: "/", label: "Home", active: pathname === "/" },
    {
      href: dashboardHref,
      label: "Dashboard",
      active: isDashboardRouteActive(pathname, dashboardHref),
    },
    { href: "/profile", label: "Profile", active: pathname === "/profile" },
    { href: "/developer", label: "Developer", active: pathname === "/developer" },
  ];

  return (
    <footer className="mt-auto border-t border-[var(--border-subtle)] bg-[color-mix(in_srgb,var(--panel)_90%,transparent)] px-6 py-10 text-ink-soft backdrop-blur-xl sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          {/* Zone (a): Brand block */}
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <img
                src="/logo_2.png"
                alt="CultureLens logo"
                width={32}
                height={32}
                className="h-8 w-8 rounded-lg object-contain"
              />
              <div>
                <p className="font-display text-base font-semibold tracking-tight text-foreground">
                  CultureLens
                </p>
                {/* RESTYLE: Sentence case description instead of uppercase */}
                <p className="text-xs font-medium text-ink-soft">
                  Cross-cultural clarity for the internet age
                </p>
              </div>
            </div>
          </div>

          {/* Zone (b): Navigation text links */}
          <nav
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
            aria-label="Footer navigation"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex min-h-[44px] items-center text-sm font-medium transition-colors duration-200 ${
                  item.active
                    ? "text-accent"
                    : "text-ink-soft hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Zone (c): Stats strip */}
          <div
            className="flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-4 lg:border-t-0 lg:border-l lg:pl-6 lg:pt-0"
            aria-label="Site statistics"
          >
            {/* RESTYLE: Rectangular 8px stat tag instead of capsule */}
            <div
              className="inline-flex min-h-[36px] items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border-card)] bg-surface-elevated px-3 py-1.5 text-xs font-medium text-ink-soft"
              aria-label={
                metrics
                  ? `${metrics.searches.toLocaleString()} searches`
                  : "Loading search count"
              }
            >
              <Search className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
              <span className="tabular-nums text-foreground">
                {metrics ? metrics.searches.toLocaleString() : "—"}
              </span>
              <span>searches</span>
            </div>
            <VisitorCounter />
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-8 flex flex-col gap-2 border-t border-[var(--border-subtle)] pt-6 text-sm text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-medium text-ink-muted">
            © {new Date().getFullYear()} CultureLens. All rights reserved.
          </p>
          <p className="text-sm leading-relaxed text-ink-soft">
            Built to attract curiosity, reduce confusion, and make cross-cultural context feel effortless.
          </p>
        </div>
      </div>
    </footer>
  );
}
