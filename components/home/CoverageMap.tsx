"use client";

import { useState } from "react";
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

  return (
    <div className="w-full">
      <ComposableMap
        projection="geoEqualEarth"
        projectionConfig={{ scale: 155 }}
        width={900}
        height={450}
        style={{
          width: "100%",
          height: "auto",
        }}
      >
        <Geographies geography={geoUrl}>
          {({ geographies }) =>
            geographies.map((geo) => {
              const countryName = geo.properties?.name ?? "Unknown country";

              const coverageType = coverageData[countryName];
              const isVisible =
                activeFilter === "all" || coverageType === activeFilter;

              const countryColor =
                coverageType === "direct"
                  ? "#E73476"
                  : coverageType === "partner"
                    ? "#7F2368"
                    : "#24294F";

              const isHovered = hoveredCountry === countryName;

              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  onClick={() => setSelectedCountry(countryName)}
                  onMouseEnter={() => setHoveredCountry(countryName)}
                  onMouseLeave={() => setHoveredCountry("")}
                  style={{
                    fill: isHovered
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
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button
          onClick={() => setActiveFilter("all")}
          className={`rounded-full border px-5 py-2 text-sm transition ${
            activeFilter === "all"
              ? "border-white bg-white text-brand-navy"
              : "border-white/20 text-white/70 hover:border-white"
          }`}
        >
          All coverage
        </button>

        <button
          onClick={() => setActiveFilter("direct")}
          className={`rounded-full border px-5 py-2 text-sm transition ${
            activeFilter === "direct"
              ? "border-brand-pink bg-brand-pink text-white"
              : "border-white/20 text-white/70 hover:border-brand-pink"
          }`}
        >
          Direct connections
        </button>

        <button
          onClick={() => setActiveFilter("partner")}
          className={`rounded-full border px-5 py-2 text-sm transition ${
            activeFilter === "partner"
              ? "border-brand-plum bg-brand-plum text-white"
              : "border-white/20 text-white/70 hover:border-brand-plum"
          }`}
        >
          Tier-1 partners
        </button>
      </div>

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
            Select a country on the map to explore its coverage information.
          </p>
        )}
      </div>
    </div>
  );
}
