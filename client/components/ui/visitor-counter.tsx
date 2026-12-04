"use client";

import { useEffect, useState } from "react";
import { Eye } from "lucide-react";

export default function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchVisitorCount = async () => {
      try {
        const response = await fetch("/api/visitor-count", {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        });

        if (!response.ok) {
          setCount(0);
          return;
        }

        const data = await response.json();
        if (typeof data.count === "number") {
          setCount(data.count);
        }
      } catch {
        // Visitor analytics should never affect page rendering.
        setCount(0);
      } finally {
        setIsLoading(false);
      }
    };

    fetchVisitorCount();
  }, []);

  /* RESTYLE: Rectangular 8px stat tag instead of capsule */
  return (
    <div
      className="inline-flex min-h-[36px] items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border-card)] bg-surface-elevated px-3 py-1.5 text-xs font-medium text-ink-soft"
      title="Unique visitors"
      aria-label={
        isLoading || count === null
          ? "Loading visitor count"
          : `${count.toLocaleString()} visitors`
      }
    >
      <Eye className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
      <span className="tabular-nums text-foreground">
        {isLoading || count === null ? "—" : count.toLocaleString()}
      </span>
      <span>visitors</span>
    </div>
  );
}
