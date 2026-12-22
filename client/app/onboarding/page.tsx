"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Globe2, Sparkles } from "lucide-react";
import { findCountryByName } from "@/lib/client/countries";
import { useAppState } from "@/components/providers/app-provider";
import { CountrySelector } from "@/components/ui/country-selector";
import { CountryMap } from "@/components/ui/country-map";

type Draft = {
  name: string;
  selectedCountry: string;
};

const DRAFT_KEY = "culturelens.onboarding.v1";

const POPULAR_COUNTRIES = [
  "India",
  "United States",
  "Japan",
  "United Kingdom",
  "Germany",
  "Brazil",
];

function getStoredDraft(): Draft {
  if (typeof window === "undefined") {
    return { name: "", selectedCountry: "" };
  }

  try {
    const raw = window.localStorage.getItem(DRAFT_KEY);
    if (!raw) {
      return { name: "", selectedCountry: "" };
    }

    const parsed = JSON.parse(raw) as Partial<Draft>;
    return {
      name: parsed.name ?? "",
      selectedCountry: parsed.selectedCountry ?? "",
    };
  } catch {
    window.localStorage.removeItem(DRAFT_KEY);
    return { name: "", selectedCountry: "" };
  }
}

export default function OnboardingPage() {
  const router = useRouter();
  const shouldReduceMotion = useReducedMotion();
  const { setUserProfile, completeOnboarding } = useAppState();
  const initialDraft = getStoredDraft();

  const [name, setName] = useState(initialDraft.name);
  const [selectedCountry, setSelectedCountry] = useState(
    initialDraft.selectedCountry
  );
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function submitMandatoryDetails(payload: { name: string; country: string }) {
    setUserProfile({
      name: payload.name,
      country: payload.country,
      preferredLanguage: "en",
    });

    completeOnboarding();
    window.localStorage.removeItem(DRAFT_KEY);
    router.push("/app");
  }

  useEffect(() => {
    const payload: Draft = { name, selectedCountry };
    window.localStorage.setItem(DRAFT_KEY, JSON.stringify(payload));
  }, [name, selectedCountry]);

  const selectedCountryOption = useMemo(() => {
    if (!selectedCountry.trim()) return null;
    return findCountryByName(selectedCountry.trim()) ?? null;
  }, [selectedCountry]);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);

    const cleanName = name.trim();
    const cleanCountry = selectedCountry.trim();

    if (cleanName.length < 2) {
      setError("Please enter at least 2 characters for your name.");
      return;
    }

    if (!cleanCountry) {
      setError("Please choose your country from the list or map.");
      return;
    }

    if (!findCountryByName(cleanCountry)) {
      setError("Please select a valid country option.");
      return;
    }

    setIsSubmitting(true);
    submitMandatoryDetails({
      name: cleanName,
      country: cleanCountry,
    });
    setIsSubmitting(false);
  }

  async function onSkip() {
    if (isSubmitting) return;
    setError(null);
    setIsSubmitting(true);

    submitMandatoryDetails({
      name: name.trim() || "Explorer",
      country: "United States",
    });
  }

  const cleanPreviewName = name.trim();

  return (
    <div className="relative px-4 py-8 sm:px-8 sm:py-10">
      <div className="relative mx-auto w-full max-w-6xl">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="rounded-[var(--radius-md)] border border-[var(--border-card)] bg-panel p-5 sm:p-8"
        >
          {/* Header */}
          <div className="mb-6 flex flex-col gap-3 border-b border-[var(--border-subtle)] pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.11em] text-accent">
                Profile setup
              </p>
              <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {cleanPreviewName
                  ? `Welcome, ${cleanPreviewName}`
                  : "Welcome to CultureLens"}
              </h1>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink-soft sm:text-[15px]">
                Set your name and home country so cultural analogies hit closer
                to home.
              </p>
            </div>

            {selectedCountryOption ? (
              <div className="inline-flex w-fit items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border-cyan)] bg-surface-elevated px-3 py-1.5 text-xs font-medium text-foreground">
                <Globe2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>
                  {selectedCountryOption.name} · {selectedCountryOption.region}
                </span>
              </div>
            ) : null}
          </div>

          <form onSubmit={onSubmit} className="flex flex-col gap-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.92fr_1.08fr]">
              {/* Left Column: Name + Country Search + Popular Chips */}
              <section className="flex flex-col justify-between gap-5 rounded-[var(--radius-md)] border border-[var(--border-card)] bg-surface-elevated/45 p-5">
                <div className="space-y-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-1.5 block text-xs font-medium text-ink-soft"
                    >
                      Your name
                    </label>
                    <input
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Nikhil"
                      className="surface-input min-h-[44px] w-full rounded-[var(--radius-sm)] px-3.5 py-2.5 text-sm outline-none ring-1 placeholder:text-ink-soft/75 focus:ring-accent"
                      maxLength={60}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="country"
                      className="mb-1.5 block text-xs font-medium text-ink-soft"
                    >
                      Your country
                    </label>
                    <CountrySelector
                      id="country"
                      value={selectedCountry}
                      onChange={setSelectedCountry}
                      showListByDefault={false}
                      dropdownMode="overlay"
                      listMaxHeightClass="max-h-48"
                    />

                    {/* Popular quick-picks */}
                    <div className="mt-3">
                      <p className="mb-2 text-xs font-medium text-ink-muted">
                        Quick select
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {POPULAR_COUNTRIES.map((country) => {
                          const isSelected =
                            selectedCountryOption?.name === country;
                          return (
                            <button
                              key={country}
                              type="button"
                              onClick={() => setSelectedCountry(country)}
                              className={`min-h-[34px] cursor-pointer rounded-[var(--radius-sm)] border px-3 py-1 text-xs font-medium transition-colors duration-150 ${
                                isSelected
                                  ? "border-accent bg-surface-elevated text-foreground"
                                  : "border-[var(--border-card)] bg-transparent text-ink-soft hover:border-[var(--border-card-hover)] hover:text-foreground"
                              }`}
                            >
                              {country}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-[var(--radius-md)] border border-[color-mix(in_srgb,var(--accent)_28%,transparent)] bg-[color-mix(in_srgb,var(--accent)_6%,var(--surface-elevated))] p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-accent">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Smart language detection active</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                    No need to configure a language manually — type in any
                    supported language on the dashboard and we&apos;ll adapt the
                    output automatically.
                  </p>
                </div>
              </section>

              {/* Right Column: Interactive Map */}
              <section className="flex flex-col justify-between gap-4 rounded-[var(--radius-md)] border border-[var(--border-card)] bg-surface-elevated/45 p-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-medium text-ink-soft">
                    Interactive world map
                  </p>
                  <span className="text-xs font-medium text-ink-muted">
                    Click a country to select
                  </span>
                </div>

                <CountryMap
                  selectedCountry={selectedCountryOption?.name ?? ""}
                  onSelectCountry={setSelectedCountry}
                  svgHeightClassName="h-[220px] sm:h-[260px] lg:h-[300px]"
                />

                <div className="flex items-center justify-between rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-surface-elevated px-3.5 py-2.5 text-xs">
                  <span className="text-ink-muted">Cultural analogy lens</span>
                  <span className="font-medium text-foreground">
                    {selectedCountryOption
                      ? `${selectedCountryOption.name} (${selectedCountryOption.region})`
                      : "No country selected yet"}
                  </span>
                </div>
              </section>
            </div>

            {error ? (
              <p className="status-error rounded-[var(--radius-sm)] px-3.5 py-2.5 text-sm">
                {error}
              </p>
            ) : null}

            {/* Footer Action Bar */}
            <div className="flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-ink-soft">
                You can update your name or country anytime from your profile.
              </p>

              <div className="grid w-full gap-2.5 sm:w-auto sm:min-w-[320px] sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => void onSkip()}
                  disabled={isSubmitting}
                  className="btn-secondary min-h-[44px] w-full cursor-pointer px-5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-70"
                >
                  Skip for now
                </button>
                <button
                  disabled={isSubmitting}
                  type="submit"
                  className="btn-primary group min-h-[44px] w-full cursor-pointer gap-2 px-5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <span>{isSubmitting ? "Saving…" : "Continue"}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
