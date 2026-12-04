"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { useAppState } from "@/components/providers/app-provider";
import { resolveDashboardHref } from "@/lib/client/navigation";

type PromptKey =
  | "Skibidi"
  | "Met Gala"
  | "Hanami"
  | "Coachella"
  | "Bundesliga";

type SampleOutput = {
  reference: string;
  originContext: string;
  culturalImpact: string;
  localAnalogy: string;
};

const PROMPT_KEYS: PromptKey[] = [
  "Skibidi",
  "Met Gala",
  "Hanami",
  "Coachella",
  "Bundesliga",
];

/* RESTYLE: Proper curly quote pairs in sample copy */
const SAMPLE_OUTPUTS: Record<PromptKey, SampleOutput> = {
  Skibidi: {
    reference:
      "Viral Gen Alpha slang meaning cool, bad, or absurd, popularized by the surreal “Skibidi Toilet” YouTube series.",
    originContext:
      "Emerged from a 2023 Georgian animator’s Garry’s Mod videos and a Bulgarian song remix on TikTok.",
    culturalImpact:
      "Defined Gen Alpha internet humor worldwide, sparking countless memes, remixes, and generational confusion online.",
    localAnalogy:
      "Like “Binod” or “Moyee Moyee” — an absurd viral catchphrase people drop everywhere just for laughs.",
  },
  "Met Gala": {
    reference:
      "An annual invite-only charity fashion gala in New York famous for extravagant, themed celebrity outfits.",
    originContext:
      "Founded in 1948 to fundraise for the Met’s Costume Institute, now chaired by Anna Wintour.",
    culturalImpact:
      "Dominates global pop culture every May, turning red-carpet fashion into viral memes and designer commentary.",
    localAnalogy:
      "Like the Ambani wedding red carpet meets Filmfare, where every celebrity outfit becomes a week-long meme.",
  },
  Hanami: {
    reference:
      "The Japanese custom of gathering under blooming cherry blossom trees to picnic and appreciate spring’s fleeting beauty.",
    originContext:
      "Dates back over a thousand years to Japan’s Nara and Heian periods among imperial courtiers and poets.",
    culturalImpact:
      "Shapes Japan’s spring calendar, inspiring seasonal travel, limited-edition treats, and anime imagery globally.",
    localAnalogy:
      "Like gathering on terraces for Basant Panchami or Marine Drive evenings — celebrating a brief, joyful season together.",
  },
  Coachella: {
    reference:
      "A massive two-weekend music and arts festival in California’s desert, equally famous for headliners and fashion.",
    originContext:
      "Started in 1999 in Indio, California, evolving from an indie rock gathering into a global pop showcase.",
    culturalImpact:
      "Sets global music trends, launches viral live performances, and dictates summer festival fashion across social media.",
    localAnalogy:
      "Like a mix of Sunburn Festival in Goa and Lakmé Fashion Week, where outfits matter as much as music.",
  },
  "Bundesliga": {
    reference:
      "Self-aware, chaotic English-language jokes and edits posted by German football clubs’ official social media accounts.",
    originContext:
      "Started in the late 2010s when Bundesliga clubs hired Gen Z admins to win international fans.",
    culturalImpact:
      "Redefined corporate sports marketing worldwide, proving official brand accounts could be genuinely funny and meme-literate.",
    localAnalogy:
      "Like Rajasthan Royals’ or Swiggy’s witty admin posting self-roasts and Desi memes right after a match.",
  },
};

const MINI_DEMOS = [
  {
    phrase: "“no cap fr fr”",
    meaning: "I’m being completely honest, no exaggeration.",
    analogy: "Like saying “kasam se, bilkul sach” in Hinglish.",
  },
  {
    phrase: "“touch grass”",
    meaning: "Log off, step outside, and reconnect with reality.",
    analogy: "Like telling a friend “phone chhod, park chal.”",
  },
];

/* RESTYLE: Removed numbered labels (01, 02, 03) and uppercase tags */
const PILLARS = [
  {
    tag: "Etymology",
    title: "Genealogy & Source",
    body: "Pinpoint where the expression emerged, tracing its root path through digital subcultures.",
    preset: "Where did the 'Roman Empire' meme originate?",
  },
  {
    tag: "Translation",
    title: "Cultural Counterparts",
    body: "Re-frame foreign vernacular through analogies, idioms, and social parallels native to your region.",
    preset: "Explain 'Coachella' with a local analogy.",
  },
  {
    tag: "Synthesis",
    title: "Calibrated Cards",
    body: "Structured data models providing nuance, subtext, and usage etiquette in a single visual pass.",
    preset: "What does 'main character energy' mean?",
  },
];

export function LandingPage() {
  const { user } = useAppState();
  const dashboardHref = resolveDashboardHref(Boolean(user));
  const shouldReduceMotion = useReducedMotion();

  const [selectedPrompt, setSelectedPrompt] = useState<PromptKey>("Skibidi");
  const [miniDemoIndex, setMiniDemoIndex] = useState(0);
  const [pillarsVisible, setPillarsVisible] = useState(
    () => typeof IntersectionObserver === "undefined"
  );
  const pillarsRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (shouldReduceMotion || typeof IntersectionObserver === "undefined") {
      return;
    }

    const node = pillarsRef.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setPillarsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldReduceMotion]);

  const isPillarsVisible = Boolean(shouldReduceMotion) || pillarsVisible;
  const activeSample = SAMPLE_OUTPUTS[selectedPrompt];
  const activeMiniDemo = MINI_DEMOS[miniDemoIndex];

  return (
    /* RESTYLE: Removed decorative radial-gradient blobs; flat navy base comes from body */
    <div className="relative overflow-hidden">
      <main className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 pb-16 pt-8 md:px-10 md:pt-10">
        {/* Hero with static concentric lens rings behind right-hand card */}
        <section
          aria-labelledby="hero-heading"
          className="hero-lens-rings grid items-center gap-[clamp(32px,5vw,80px)] lg:grid-cols-[0.9fr_1.1fr]"
        >
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="relative z-[1]"
          >
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.11em] text-ink-soft">
              AI-Powered Cultural Interpretation
            </p>

            {/* RESTYLE: Solid cyan accent instead of gradient text */}
            <h1
              id="hero-heading"
              className="max-w-2xl text-4xl font-semibold leading-[0.98] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            >
              Translate the internet.{" "}
              <span className="text-accent">Catch the vibe instantly.</span>
            </h1>

            <p className="mt-5 max-w-lg text-base leading-7 text-ink-soft sm:text-lg">
              CultureLens helps you understand cultural references from viral
              slang to global moments — explaining the origin, meaning, cultural
              impact, and local equivalent in one hit.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href={dashboardHref}
                className="btn-primary group min-h-[48px] gap-2 px-7 py-3 text-base font-semibold"
              >
                <span>Try now</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <a
                href="https://github.com/nikhilagarwal03/CultureLens"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary min-h-[48px] gap-2 px-6 py-3 text-base font-semibold"
                aria-label="View CultureLens on GitHub"
              >
                <svg
                  height="20"
                  width="20"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M8 12.027l-3.717 2.21.711-4.15-3.02-2.944 4.17-.606L8 2.5l1.856 3.937 4.17.606-3.02 2.944.711 4.15z" />
                </svg>
                <span>View on GitHub</span>
              </a>
            </div>
          </motion.div>

          {/* RESTYLE: Flat 12px-radius card, 1px muted border, no glow, no floating animation */}
          <motion.aside
            initial={shouldReduceMotion ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            aria-label="Interactive cultural explanation examples"
            className="relative z-[1] flex flex-col justify-between rounded-[var(--radius-md)] border border-[var(--border-card)] bg-panel p-6 lg:min-h-[420px]"
          >
            <div>
              {/* RESTYLE: Sentence case label and plain muted "Sample output" text without icon/capsule */}
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-medium text-ink-soft">
                  Quick prompts
                </p>
                <span className="text-xs font-medium text-ink-muted">
                  Sample output
                </span>
              </div>

              {/* RESTYLE: Rectangular 8px-radius prompt chips with 1px border, no glow */}
              <div
                role="tablist"
                aria-label="Sample cultural references"
                className="mt-4 flex flex-wrap gap-2"
              >
                {PROMPT_KEYS.map((item) => {
                  const isActive = item === selectedPrompt;
                  return (
                    <button
                      key={item}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedPrompt(item)}
                      className={`min-h-[44px] cursor-pointer rounded-[var(--radius-sm)] border px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 sm:min-h-[36px] ${
                        isActive
                          ? "border-accent bg-surface-elevated text-foreground"
                          : "border-[var(--border-card)] bg-transparent text-ink-soft hover:border-[var(--border-card-hover)] hover:text-foreground"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>

              {/* RESTYLE: Sample output hierarchy (Reference brightest/largest, Origin/Impact dimmer, Analogy highlighted flat) */}
              <div
                role="tabpanel"
                aria-label={`Sample output for ${selectedPrompt}`}
                className="mt-5 rounded-[var(--radius-md)] border border-[var(--border-card)] bg-surface-elevated p-4"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedPrompt}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="space-y-3"
                  >
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.09em] text-accent">
                        Reference
                      </p>
                      <p className="mt-0.5 text-[15px] font-normal leading-relaxed text-foreground">
                        {activeSample.reference}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.09em] text-ink-muted">
                        Origin context
                      </p>
                      <p className="mt-0.5 text-sm font-normal leading-relaxed text-ink-muted">
                        {activeSample.originContext}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.09em] text-ink-muted">
                        Cultural impact
                      </p>
                      <p className="mt-0.5 text-sm font-normal leading-relaxed text-ink-muted">
                        {activeSample.culturalImpact}
                      </p>
                    </div>

                    <div className="rounded-[var(--radius-md)] border border-[color-mix(in_srgb,var(--accent)_35%,transparent)] bg-[color-mix(in_srgb,var(--accent)_7%,var(--surface-elevated))] px-3.5 py-2.5">
                      <p className="text-xs font-semibold uppercase tracking-[0.09em] text-accent">
                        Local analogy
                      </p>
                      <p className="mt-0.5 text-sm font-medium leading-relaxed text-foreground">
                        {activeSample.localAnalogy}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
              <span className="text-xs font-medium text-ink-soft">
                Want to decode something else?
              </span>
              <Link
                href={dashboardHref}
                className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--border-card)] bg-surface-elevated px-4 py-2 text-xs font-semibold text-accent transition-colors duration-150 hover:border-[var(--border-card-hover)]"
              >
                <span>Try your own</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </motion.aside>
        </section>

        {/* Subtle divider */}
        <div
          aria-hidden="true"
          className="mt-16 h-px w-full bg-[var(--border-subtle)] sm:mt-20"
        />

        {/* What is CultureLens? */}
        <section
          aria-labelledby="about-culturelens"
          className="mt-12 grid grid-cols-1 gap-8 md:mt-16 md:grid-cols-[1.1fr_0.9fr] md:items-center"
        >
          <div className="max-w-[55ch]">
            <h2
              id="about-culturelens"
              className="text-[clamp(28px,3.5vw,40px)] font-semibold leading-[1.15] tracking-[-0.02em] text-white"
            >
              What is CultureLens?
            </h2>

            <p className="mt-4 text-base leading-[1.65] text-ink-soft sm:text-[17px]">
              CultureLens is an AI-powered cultural analysis tool that explains
              references across songs, movies, memes, slang, internet culture,
              and global events. Instead of simply translating words, it adds
              the cultural context behind them and connects unfamiliar
              references to familiar local equivalents.
            </p>
          </div>

          {/* RESTYLE: Flat 12px-radius card, 8px buttons/tags, sentence-case labels */}
          <div className="rounded-[var(--radius-md)] border border-[var(--border-card)] bg-panel p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-ink-soft">
                Before → After
              </span>
              <button
                type="button"
                onClick={() =>
                  setMiniDemoIndex((prev) => (prev + 1) % MINI_DEMOS.length)
                }
                className="min-h-[44px] cursor-pointer rounded-[var(--radius-sm)] border border-[var(--border-card)] bg-surface-elevated px-3 py-1 text-xs font-medium text-ink-soft transition-colors duration-150 hover:border-[var(--border-card-hover)] hover:text-foreground sm:min-h-[32px]"
                aria-label="Switch mini-demo example phrase"
              >
                Next phrase
              </button>
            </div>

            <div className="mt-3 space-y-3">
              <div className="flex items-center justify-between gap-3 rounded-[var(--radius-md)] border border-[var(--border-card)] bg-surface-elevated px-4 py-3">
                <span className="font-display text-base font-semibold text-foreground">
                  {activeMiniDemo.phrase}
                </span>
                <span className="rounded-[var(--radius-sm)] bg-[var(--danger-bg)] px-2.5 py-0.5 text-xs font-medium text-[#ffb8cb]">
                  Confusing slang
                </span>
              </div>

              <div className="flex justify-center" aria-hidden="true">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-card)] bg-surface-elevated text-xs font-bold text-accent">
                  ↓
                </span>
              </div>

              <div className="rounded-[var(--radius-md)] border border-[color-mix(in_srgb,var(--accent)_35%,transparent)] bg-[color-mix(in_srgb,var(--accent)_7%,var(--surface-elevated))] px-4 py-3">
                <p className="text-xs font-medium text-accent">
                  Plain meaning &amp; local analogy
                </p>
                <p className="mt-1 text-sm font-medium leading-relaxed text-foreground">
                  {activeMiniDemo.meaning}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                  {activeMiniDemo.analogy}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* RESTYLE: Feature Grid — flat cards, 12px radius, no 01/02/03 numbers, no glow shadows */}
        <section
          ref={pillarsRef}
          aria-label="CultureLens capabilities"
          className="mt-16 grid grid-cols-1 gap-4 border-t border-[var(--border-subtle)] pt-10 md:mt-20 md:grid-cols-3"
        >
          {PILLARS.map((p, i) => {
            const href = user
              ? `/app?q=${encodeURIComponent(p.preset)}`
              : dashboardHref;

            return (
              <div
                key={p.tag}
                style={{
                  transitionDelay:
                    !shouldReduceMotion && isPillarsVisible ? `${i * 80}ms` : "0ms",
                }}
                className={`transition-[opacity,transform] duration-300 ease-out ${
                  isPillarsVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-3 opacity-0"
                }`}
              >
                <Link
                  href={href}
                  className="group flex h-full cursor-pointer flex-col justify-between rounded-[var(--radius-md)] border border-[var(--border-card)] bg-panel p-6 transition-[transform,border-color] duration-150 hover:-translate-y-0.5 hover:border-[var(--border-card-hover)] focus-visible:-translate-y-0.5 focus-visible:border-[var(--border-card-hover)]"
                >
                  <div>
                    <span className="text-xs font-medium text-accent">
                      {p.tag}
                    </span>

                    <h3 className="mt-2 font-display text-lg font-semibold text-white">
                      {p.title}
                    </h3>

                    <p className="mt-2 text-[15px] font-normal leading-[1.6] text-ink-soft">
                      {p.body}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-accent">
                    <span>Explore</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </div>
            );
          })}
        </section>
      </main>
    </div>
  );
}
