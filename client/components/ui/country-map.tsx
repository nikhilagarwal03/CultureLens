"use client";

import { useEffect, useMemo, useState } from "react";
import { geoNaturalEarth1, geoPath } from "d3-geo";
import { COUNTRIES, findCountryByName } from "@/lib/client/countries";

type FeatureProperties = {
  name?: string;
};

type WorldFeature = GeoJSON.Feature<GeoJSON.Geometry, FeatureProperties>;

type WorldGeoJson = {
  type: "FeatureCollection";
  features: WorldFeature[];
};

type Props = {
  selectedCountry: string;
  onSelectCountry?: (countryName: string) => void;
  className?: string;
  svgHeightClassName?: string;
};

const WORLD_GEOJSON_URL =
  "https://raw.githubusercontent.com/holtzy/D3-graph-gallery/master/DATA/world.geojson";
const MAP_WIDTH = 860;
const MAP_HEIGHT = 420;

const COUNTRY_NAME_ALIASES: Record<string, string[]> = {
  "united states": ["united states of america", "usa"],
  "south korea": ["korea", "republic of korea"],
  "united kingdom": ["uk", "great britain", "england"],
  turkey: ["turkiye"],
};

function normalizeCountryName(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function resolveSupportedCountry(rawGeoName: string): string | null {
  const normalized = normalizeCountryName(rawGeoName);
  if (!normalized) return null;

  const direct = findCountryByName(rawGeoName);
  if (direct) return direct.name;

  for (const country of COUNTRIES) {
    if (normalizeCountryName(country.name) === normalized) {
      return country.name;
    }
  }

  for (const [canonical, aliases] of Object.entries(COUNTRY_NAME_ALIASES)) {
    if (aliases.includes(normalized)) {
      const matched = findCountryByName(canonical);
      if (matched) return matched.name;
    }
  }

  return null;
}

export function CountryMap({
  selectedCountry,
  onSelectCountry,
  className,
  svgHeightClassName = "h-[220px]",
}: Props) {
  const [geoJson, setGeoJson] = useState<WorldGeoJson | null>(null);
  const [loadingError, setLoadingError] = useState<string | null>(null);
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadMap() {
      setLoadingError(null);
      try {
        const response = await fetch(WORLD_GEOJSON_URL, {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error("Map data request failed.");
        }
        const data = (await response.json()) as WorldGeoJson;
        setGeoJson(data);
      } catch {
        if (!controller.signal.aborted) {
          setLoadingError("Map preview unavailable right now.");
        }
      }
    }

    void loadMap();
    return () => controller.abort();
  }, []);

  const selectedNames = useMemo(() => {
    const cleaned = normalizeCountryName(selectedCountry);
    if (!cleaned) return new Set<string>();
    const aliases = COUNTRY_NAME_ALIASES[cleaned] ?? [];
    return new Set<string>([cleaned, ...aliases.map(normalizeCountryName)]);
  }, [selectedCountry]);

  const mapPaths = useMemo(() => {
    if (!geoJson) return [];

    const projection = geoNaturalEarth1().fitSize(
      [MAP_WIDTH, MAP_HEIGHT],
      geoJson as never
    );
    const pathGenerator = geoPath(projection);

    return geoJson.features.map((feature, index) => {
      const path = pathGenerator(feature);
      if (!path) return null;
      const rawName = feature.properties?.name ?? "";
      const normalized = normalizeCountryName(rawName);
      const isSelected = selectedNames.has(normalized);
      const supportedName = resolveSupportedCountry(rawName);

      return {
        key: `${rawName}-${index}`,
        path,
        isSelected,
        supportedName,
      };
    });
  }, [geoJson, selectedNames]);

  const isInteractive = Boolean(onSelectCountry);

  return (
    <div
      className={`relative overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-card)] bg-surface-elevated ${
        className ?? ""
      }`}
    >
      {isInteractive && hoveredCountry ? (
        <div className="pointer-events-none absolute top-3 left-3 z-10 rounded-[var(--radius-sm)] border border-[var(--border-cyan)] bg-panel px-2.5 py-1 text-xs font-medium text-foreground">
          {hoveredCountry}
        </div>
      ) : null}

      <div className="relative p-3">
        {loadingError ? (
          <p className="py-16 text-center text-sm text-ink-soft">
            {loadingError}
          </p>
        ) : mapPaths.length === 0 ? (
          <p className="py-16 text-center text-sm text-ink-soft">
            Loading world map…
          </p>
        ) : (
          <svg
            viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
            className={`${svgHeightClassName} w-full`}
            role="img"
            aria-label="Interactive world map"
          >
            {mapPaths.map((item) => {
              if (!item) return null;
              const isHovered =
                isInteractive &&
                item.supportedName !== null &&
                hoveredCountry === item.supportedName;

              const fill = item.isSelected
                ? "var(--accent)"
                : isHovered
                  ? "color-mix(in srgb, var(--accent) 45%, var(--surface-muted))"
                  : item.supportedName
                    ? "color-mix(in srgb, var(--surface-muted) 72%, var(--foreground) 28%)"
                    : "color-mix(in srgb, var(--surface-muted) 88%, var(--foreground) 12%)";

              return (
                <path
                  key={item.key}
                  d={item.path}
                  fill={fill}
                  opacity={item.isSelected ? 1 : item.supportedName ? 0.95 : 0.65}
                  stroke="color-mix(in srgb, var(--background) 80%, transparent)"
                  strokeWidth={0.7}
                  className={
                    isInteractive && item.supportedName
                      ? "cursor-pointer transition-colors duration-150"
                      : undefined
                  }
                  onMouseEnter={
                    isInteractive && item.supportedName
                      ? () => setHoveredCountry(item.supportedName)
                      : undefined
                  }
                  onMouseLeave={
                    isInteractive && item.supportedName
                      ? () => setHoveredCountry(null)
                      : undefined
                  }
                  onClick={
                    isInteractive && item.supportedName
                      ? () => onSelectCountry?.(item.supportedName!)
                      : undefined
                  }
                />
              );
            })}
          </svg>
        )}
      </div>
    </div>
  );
}
