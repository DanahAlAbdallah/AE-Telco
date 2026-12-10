"use client";

import { useMemo, useState } from "react";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";

const coverageData: Record<string, "direct" | "partner"> = {
  "United Kingdom": "direct",
  France: "direct",
  Germany: "direct",
  Lebanon: "direct",
  Egypt: "partner",
  "United Arab Emirates": "partner",
  Japan: "partner",
  Brazil: "partner",
};

const geoUrl = "/data/world-countries.json";

export default function CoverageMap() {
  const [selectedCountry, setSelectedCountry] = useState("");
  const [hoveredCountry, setHoveredCountry] = useState("");
  const [activeFilter, setActiveFilter] = useState<
    "all" | "direct" | "partner"
  >("all");
  const [searchQuery, setSearchQuery] = useState("");

  // SEARCH THROUGH COUNTRIES WITH CONFIGURED SAMPLE COVERAGE
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];

    return Object.keys(coverageData).filter((country) =>
      country.toLowerCase().includes(searchQuery.trim().toLowerCase()),
    );
  }, [searchQuery]);

  const selectedCoverage = coverageData[selectedCountry];

  const selectedCoverageLabel =
    selectedCoverage === "direct"
      ? "Direct connection"
      : selectedCoverage === "partner"
        ? "Tier-1 partner coverage"
        : "No sample coverage listed";

  const selectedCoverageColor =
    selectedCoverage === "direct"
      ? "#E73476"
      : selectedCoverage === "partner"
        ? "#7F2368"
        : "#77798E";

  const selectCountry = (country: string) => {
    setSelectedCountry(country);
    setSearchQuery(country);
  };

  return (
    <div className="w-full">
      {/* COUNTRY SEARCH */}
      <div className="relative z-20 mx-auto mb-6 max-w-xl">
        <label
          htmlFor="country-search"
          className="mb-2 block text-sm font-medium text-white/70"
        >
          Search for a country
        </label>

        <div className="relative">
          <input
            id="country-search"
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setSelectedCountry("");
            }}
            placeholder="Type a country name..."
            className="w-full rounded-xl border border-white/15 bg-white/5 px-5 py-4 pr-12 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-brand-pink"
          />

          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCountry("");
              }}
              aria-label="Clear country search"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 transition hover:text-brand-pink"
            >
              ✕
            </button>
          )}
        </div>

        {/* SEARCH RESULTS */}
        {searchQuery.trim() && !selectedCountry && (
          <div className="absolute left-0 right-0 top-full mt-2 overflow-hidden rounded-xl border border-white/10 bg-brand-navy shadow-xl">
            {searchResults.length > 0 ? (
              searchResults.map((country) => (
                <button
                  key={country}
                  type="button"
                  onClick={() => selectCountry(country)}
                  className="flex w-full items-center justify-between px-5 py-3 text-left text-sm text-white/80 transition hover:bg-white/10 hover:text-brand-pink"
                >
                  {country}
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      coverageData[country] === "direct"
                        ? "bg-brand-pink"
                        : "bg-brand-plum"
                    }`}
                  />
                </button>
              ))
            ) : (
              <p className="px-5 py-4 text-sm text-white/50">
                No matching country in the current sample coverage.
              </p>
            )}
          </div>
        )}
      </div>

      {/* MAP */}
      <ComposableMap
        projection="geoEqualEarth"
        projectionConfig={{ scale: 155 }}
        width={900}
        height={450}
        style={{ width: "100%", height: "auto" }}
      >
        <Geographies geography={geoUrl}>
          {({ geographies }) =>
            geographies.map((geo) => {
              const countryName = geo.properties?.name ?? "Unknown country";
              const coverageType = coverageData[countryName];

              const isVisible =
                activeFilter === "all" || coverageType === activeFilter;

              const isHovered = hoveredCountry === countryName;
              const isSelected = selectedCountry === countryName;

              const countryColor =
                coverageType === "direct"
                  ? "#E73476"
                  : coverageType === "partner"
                    ? "#7F2368"
                    : "#24294F";

              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  onClick={() => selectCountry(countryName)}
                  onMouseEnter={() => setHoveredCountry(countryName)}
                  onMouseLeave={() => setHoveredCountry("")}
                  style={{
                    fill: isSelected
                      ? "#FFFFFF"
                      : isHovered
                        ? "#FFFFFF"
                        : isVisible
                          ? countryColor
                          : "#24294F",
                    stroke: "#596080",
                    strokeWidth: isHovered ? 1 : 0.5,
                    outline: "none",
                    cursor: "pointer",
                  }}
                />
              );
            })
          }
        </Geographies>
      </ComposableMap>

      {/* FILTERS */}
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {(["all", "direct", "partner"] as const).map((filter) => {
          const labels = {
            all: "All coverage",
            direct: "Direct connections",
            partner: "Tier-1 partners",
          };

          const activeStyles = {
            all: "border-white bg-white text-brand-navy",
            direct: "border-brand-pink bg-brand-pink text-white",
            partner: "border-brand-plum bg-brand-plum text-white",
          };

          return (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full border px-5 py-2 text-sm transition ${
                activeFilter === filter
                  ? activeStyles[filter]
                  : "border-white/20 text-white/70 hover:border-white"
              }`}
            >
              {labels[filter]}
            </button>
          );
        })}
      </div>

      {/* SELECTED COUNTRY INFORMATION */}
      <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.05] p-5">
        {selectedCountry ? (
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-widest text-white/40">
                Selected country
              </p>

              <h3 className="mt-2 font-heading text-xl font-semibold text-white">
                {selectedCountry}
              </h3>

              <p className="mt-1 text-sm text-white/60">
                {selectedCoverageLabel}
              </p>
            </div>

            <span
              className="h-4 w-4 shrink-0 rounded-full"
              style={{ backgroundColor: selectedCoverageColor }}
            />
          </div>
        ) : (
          <p className="text-center text-sm text-white/60">
            Search for a country or select one on the map to explore its
            coverage information.
          </p>
        )}
      </div>
    </div>
  );
}
