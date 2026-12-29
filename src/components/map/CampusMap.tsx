
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";

import L, { divIcon } from "leaflet";
import "leaflet/dist/leaflet.css";
import { HeatLayer } from "leaflet.heat";

import { CAMPUS_AREAS } from "@/lib/campus-areas";
import { CAMPUS_COORDINATES } from "@/lib/campus-coordinates";

type Concern = {
  id: string;
  areaId: string;
  category: string;
  reportCount: number;
  timeBucket: string;
  upvoteCount: number;
};

type HeatArea = {
  id: string;
  reportCount: number;
};

const NSUT_CENTER: [number, number] = [28.609, 77.038];

const CATEGORIES = [
  "all",
  "poor_lighting",
  "harassment",
  "theft_snatching",
  "unsafe_public_space",
  "other",
];

const TIME_BUCKETS = [
  "all",
  "morning",
  "afternoon",
  "evening",
  "night",
];

function getCampusPinIcon(isSelected: boolean) {
  const color = isSelected ? "#EF2929" : "#2563EB";

  return divIcon({
    className: "campus-pin-icon",
    html: `
      <svg
        width="42"
        height="54"
        viewBox="0 0 42 54"
        xmlns="http://www.w3.org/2000/svg"
        style="overflow:visible;filter:drop-shadow(0 3px 3px rgba(0,0,0,.4))"
      >
        <path
          d="M21 2 C9.5 2 2 10 2 21 C2 34 21 52 21 52 C21 52 40 34 40 21 C40 10 32.5 2 21 2Z"
          fill="${color}"
          stroke="${isSelected ? "#FFFFFF" : "#DBEAFE"}"
          stroke-width="${isSelected ? 2.5 : 1.5}"
        />
        <circle cx="21" cy="20" r="8" fill="white"/>
      </svg>
    `,
    iconSize: [42, 54],
    iconAnchor: [21, 52],
    popupAnchor: [0, -48],
  });
}

function MapSelectionController({
  selectedAreaId,
}: {
  selectedAreaId: string | null;
}) {
  const map = useMap();

  useEffect(() => {
    if (!selectedAreaId) return;

    const coordinate = CAMPUS_COORDINATES[selectedAreaId];

    if (!coordinate) return;

    map.flyTo(
      [coordinate.lat, coordinate.lng],
      18,
      { duration: 0.8 }
    );
  }, [selectedAreaId, map]);

  return null;
}

function CampusHeatLayer({ areas }: { areas: HeatArea[] }) {
  const map = useMap();

  useEffect(() => {
    const points: [number, number, number][] = areas.flatMap(
      (area) => {
        const coordinate = CAMPUS_COORDINATES[area.id];

        if (!coordinate || area.reportCount <= 0) {
          return [];
        }

        return [
          [
            coordinate.lat,
            coordinate.lng,
            Math.min(area.reportCount / 20, 1),
          ],
        ];
      }
    );

    if (points.length === 0) return;

    const heatLayer = new HeatLayer(points, {
      radius: 55,
      blur: 40,
      maxZoom: 18,
      minOpacity: 0.55,
      gradient: {
        0.2: "#2563EB",
        0.4: "#22C55E",
        0.6: "#FACC15",
        0.8: "#F97316",
        1: "#DC2626",
      },
    }) as unknown as L.Layer;

    map.addLayer(heatLayer);

    return () => {
      if (map.hasLayer(heatLayer)) {
        map.removeLayer(heatLayer);
      }
    };
  }, [areas, map]);

  return null;
}

export default function CampusMap() {
  const [concerns, setConcerns] = useState<Concern[]>([]);
  const [category, setCategory] = useState("all");
  const [timeBucket, setTimeBucket] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedAreaId, setSelectedAreaId] = useState<string | null>(
    null
  );

  // Upvote interaction states
  const [upvotingIds, setUpvotingIds] = useState<string[]>([]);
  const [supportedIds, setSupportedIds] = useState<string[]>([]);
  const [upvoteMessages, setUpvoteMessages] = useState<
    Record<string, string>
  >({});

  // Submit an anonymous upvote
  async function handleUpvote(concernId: string) {
    if (
      upvotingIds.includes(concernId) ||
      supportedIds.includes(concernId)
    ) {
      return;
    }

    setUpvotingIds((previous) => [...previous, concernId]);

    setUpvoteMessages((previous) => ({
      ...previous,
      [concernId]: "",
    }));

    try {
      const response = await fetch(
        `/api/concerns/${concernId}/upvote`,
        {
          method: "POST",
          credentials: "same-origin",
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        const message =
          result.message || "Unable to record your support.";

        if (
          message.toLowerCase().includes("already supported")
        ) {
          setSupportedIds((previous) =>
            previous.includes(concernId)
              ? previous
              : [...previous, concernId]
          );
        }

        setUpvoteMessages((previous) => ({
          ...previous,
          [concernId]: message,
        }));

        return;
      }

      // Update the displayed count without reloading the page.
      setConcerns((previous) =>
        previous.map((concern) =>
          concern.id === concernId
            ? {
                ...concern,
                upvoteCount: result.upvoteCount,
              }
            : concern
        )
      );

      setSupportedIds((previous) => [
        ...previous,
        concernId,
      ]);

      setUpvoteMessages((previous) => ({
        ...previous,
        [concernId]: "Thank you for supporting this concern!",
      }));
    } catch (err) {
      console.error("Upvote request failed:", err);

      setUpvoteMessages((previous) => ({
        ...previous,
        [concernId]: "Network error. Please try again.",
      }));
    } finally {
      setUpvotingIds((previous) =>
        previous.filter((id) => id !== concernId)
      );
    }
  }

  // Fetch published concerns.
  useEffect(() => {
    const controller = new AbortController();

    async function loadConcerns() {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams();

        if (category !== "all") {
          params.set("category", category);
        }

        if (timeBucket !== "all") {
          params.set("timeBucket", timeBucket);
        }

        const response = await fetch(
          `/api/heatmap?${params.toString()}`,
          { signal: controller.signal }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Unable to load heatmap data."
          );
        }

        setConcerns(
          Array.isArray(result.concerns)
            ? result.concerns
            : []
        );
      } catch (err) {
        if (
          err instanceof Error &&
          err.name === "AbortError"
        ) {
          return;
        }

        console.error("Heatmap data request failed:", err);
        setError("Could not load published campus concerns.");
        setConcerns([]);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadConcerns();

    return () => controller.abort();
  }, [category, timeBucket]);

  // Summarise reports for all campus locations.
  const areaSummaries = useMemo(() => {
    return CAMPUS_AREAS.map((area) => {
      const areaConcerns = concerns.filter(
        (concern) => concern.areaId === area.id
      );

      return {
        ...area,
        concerns: areaConcerns,
        reportCount: areaConcerns.reduce(
          (total, concern) => total + concern.reportCount,
          0
        ),
      };
    });
  }, [concerns]);

  const activeAreas = areaSummaries.filter(
    (area) => area.concerns.length > 0
  );

  const filteredAreas = areaSummaries.filter((area) =>
    area.name
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase())
  );

  const selectedArea = areaSummaries.find(
    (area) => area.id === selectedAreaId
  );

  const mappedCount = CAMPUS_AREAS.filter(
    (area) => CAMPUS_COORDINATES[area.id]
  ).length;

  return (
    <section className="space-y-6">

      {/* Filters */}
      <div className="grid gap-4 sm:grid-cols-2">

        <label className="space-y-2 text-sm text-[#D6DED5]">
          <span>Concern category</span>

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="w-full rounded-xl border border-[#A0B49B]/30 bg-[#263B50] px-4 py-3 text-white"
          >
            {CATEGORIES.map((item) => (
              <option key={item} value={item}>
                {item === "all"
                  ? "All categories"
                  : item.replaceAll("_", " ")}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2 text-sm text-[#D6DED5]">
          <span>Time of day</span>

          <select
            value={timeBucket}
            onChange={(event) => setTimeBucket(event.target.value)}
            className="w-full rounded-xl border border-[#A0B49B]/30 bg-[#263B50] px-4 py-3 text-white"
          >
            {TIME_BUCKETS.map((item) => (
              <option key={item} value={item}>
                {item === "all"
                  ? "All times"
                  : item.charAt(0).toUpperCase() + item.slice(1)}
              </option>
            ))}
          </select>
        </label>

      </div>

      {/* Map and locations */}
      <div className="grid gap-4 lg:grid-cols-[1fr_340px]">

        <div className="overflow-hidden rounded-2xl border border-[#A0B49B]/30">

          <div className="bg-[#263B50] px-4 py-3">
            <h2 className="font-semibold text-[#F1F5F2]">
              NSUT Campus Map
            </h2>

            <p className="text-xs text-[#D6DED5]/60">
              {mappedCount} of 46 locations have coordinate entries.
            </p>
          </div>

          <MapContainer
            center={NSUT_CENTER}
            zoom={17}
            scrollWheelZoom={true}
            className="h-[450px] w-full"
          >

            <MapSelectionController
              selectedAreaId={selectedAreaId}
            />

            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <CampusHeatLayer areas={areaSummaries} />

            {areaSummaries.map((area) => {
              const coordinate = CAMPUS_COORDINATES[area.id];

              if (!coordinate) return null;

              const isSelected = selectedAreaId === area.id;

              return (
                <Marker
                  key={area.id}
                  position={[coordinate.lat, coordinate.lng]}
                  icon={getCampusPinIcon(isSelected)}
                  zIndexOffset={isSelected ? 1000 : 0}
                  eventHandlers={{
                    click: () => setSelectedAreaId(area.id),
                  }}
                >
                  <Popup>
                    <div className="min-w-[160px] space-y-1">
                      <strong>{area.name}</strong>

                      <p>
                        {area.concerns.length > 0
                          ? `${area.reportCount} published reports`
                          : "No published concerns"}
                      </p>

                      <p>
                        {coordinate.verified
                          ? "Coordinate verified"
                          : "Provisional coordinate"}
                      </p>
                    </div>
                  </Popup>
                </Marker>
              );
            })}

          </MapContainer>

          {/* Heatmap legend */}
          <div className="flex flex-wrap gap-x-5 gap-y-3 bg-[#263B50] p-4 text-xs text-[#D6DED5]">

            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#EF2929]" />
              Selected location
            </div>

            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#2563EB]" />
              Other locations
            </div>

            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#2563EB]" />
              Low intensity
            </div>

            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#22C55E]" />
              Moderate intensity
            </div>

            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#FACC15]" />
              Medium-high intensity
            </div>

            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#F97316]" />
              High intensity
            </div>

            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#DC2626]" />
              Highest intensity
            </div>

          </div>
        </div>

        {/* All campus locations */}
        <aside className="rounded-2xl border border-[#A0B49B]/30 bg-[#263B50]/70 p-4">

          <h2 className="text-lg font-semibold text-[#F1F5F2]">
            Campus locations
          </h2>

          <p className="mt-1 text-xs text-[#D6DED5]/60">
            Search and select from all 46 campus areas.
          </p>

          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search campus location..."
            className="mt-4 w-full rounded-xl border border-[#A0B49B]/30 bg-[#101C32] px-4 py-3 text-sm text-white placeholder:text-[#D6DED5]/40 focus:border-[#A0B49B] focus:outline-none"
          />

          <div className="mt-3 max-h-[300px] space-y-2 overflow-y-auto pr-1">

            {filteredAreas.length === 0 ? (
              <p className="py-4 text-center text-sm text-[#D6DED5]/60">
                No locations found.
              </p>
            ) : (
              filteredAreas.map((area) => {
                const hasConcerns = area.concerns.length > 0;
                const hasCoordinates = Boolean(
                  CAMPUS_COORDINATES[area.id]
                );
                const isSelected = selectedAreaId === area.id;

                return (
                  <button
                    key={area.id}
                    type="button"
                    onClick={() => setSelectedAreaId(area.id)}
                    className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-3 text-left text-sm transition ${
                      isSelected
                        ? "border-[#A0B49B] bg-[#526F70]/40 text-white"
                        : "border-[#A0B49B]/10 bg-[#101C32]/60 text-[#D6DED5] hover:border-[#A0B49B]/50"
                    }`}
                  >
                    <span>{area.name}</span>

                    <span className="flex shrink-0 items-center gap-2">

                      {!hasCoordinates && (
                        <span className="text-[10px] text-[#D6DED5]/50">
                          No pin
                        </span>
                      )}

                      <span
                        className={`h-2.5 w-2.5 rounded-full ${
                          hasConcerns
                            ? "bg-red-400"
                            : "bg-[#A0B49B]/40"
                        }`}
                      />

                    </span>
                  </button>
                );
              })
            )}

          </div>

          <p className="mt-3 text-xs text-[#D6DED5]/50">
            {filteredAreas.length} of 46 locations
          </p>

        </aside>
      </div>

      {/* Selected location details */}
      {selectedArea && (
        <div className="rounded-2xl border border-[#A0B49B]/30 bg-[#263B50]/70 p-5">

          <div className="flex items-start justify-between gap-3">

            <div>
              <p className="text-xs uppercase tracking-wider text-[#A0B49B]">
                Selected campus location
              </p>

              <h2 className="mt-1 text-xl font-semibold text-[#F1F5F2]">
                {selectedArea.name}
              </h2>

              <p className="mt-1 text-xs text-[#D6DED5]/50">
                {selectedArea.category.replaceAll("_", " ")}
              </p>

              <p className="mt-1 text-xs text-[#D6DED5]/60">
                {CAMPUS_COORDINATES[selectedArea.id]
                  ? CAMPUS_COORDINATES[selectedArea.id].verified
                    ? "Coordinate verified"
                    : "Coordinate pending verification"
                  : "Map position not available yet"}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSelectedAreaId(null)}
              className="rounded-lg px-3 py-1 text-sm text-[#D6DED5]/70 hover:bg-[#101C32]"
            >
              Close
            </button>

          </div>

          {loading ? (
            <p className="mt-4 text-sm text-[#D6DED5]/70">
              Loading concerns...
            </p>
          ) : selectedArea.concerns.length === 0 ? (
            <p className="mt-4 text-sm text-[#D6DED5]/70">
              No published concerns for this location matching the selected filters.
            </p>
          ) : (
            <>
              <p className="mt-4 text-sm font-medium text-[#A0B49B]">
                {selectedArea.reportCount} published reports
              </p>

              <div className="mt-3 space-y-3">
                {selectedArea.concerns.map((concern) => {
                  const isUpvoting = upvotingIds.includes(concern.id);
                  const isSupported = supportedIds.includes(concern.id);

                  return (
                    <div
                      key={concern.id}
                      className="rounded-xl border border-[#A0B49B]/10 bg-[#101C32]/70 p-3"
                    >
                      <p className="text-sm font-medium text-[#F1F5F2]">
                        {concern.category.replaceAll("_", " ")}
                      </p>

                      <p className="mt-1 text-xs text-[#D6DED5]/60">
                        {concern.timeBucket} · {concern.reportCount} reports
                      </p>

                      {/* Community upvote count */}
                      <div className="mt-2 flex items-center gap-2 text-xs text-[#A0B49B]">
                        <span>▲</span>
                        <span>
                          {concern.upvoteCount} community{" "}
                          {concern.upvoteCount === 1
                            ? "upvote"
                            : "upvotes"}
                        </span>
                      </div>

                      {/* Working upvote button */}
                      <button
                        type="button"
                        onClick={() => handleUpvote(concern.id)}
                        disabled={isUpvoting || isSupported}
                        className={`mt-3 inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition ${
                          isSupported
                            ? "cursor-not-allowed border-[#A0B49B]/30 bg-[#526F70]/30 text-[#A0B49B]"
                            : "border-[#A0B49B]/40 bg-[#263B50] text-[#F1F5F2] hover:border-[#A0B49B] hover:bg-[#526F70]/40 disabled:cursor-wait disabled:opacity-60"
                        }`}
                      >
                        <span>▲</span>

                        {isUpvoting
                          ? "Supporting..."
                          : isSupported
                            ? "Supported"
                            : "Support this concern"}
                      </button>

                      {upvoteMessages[concern.id] && (
                        <p
                          className="mt-2 text-xs text-[#A0B49B]"
                          role="status"
                        >
                          {upvoteMessages[concern.id]}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          )}

        </div>
      )}

      {/* Published concerns overview */}
      <div className="rounded-2xl border border-[#A0B49B]/20 bg-[#263B50]/60 p-5">

        <div className="flex flex-wrap items-center justify-between gap-3">

          <h2 className="text-lg font-semibold text-[#F1F5F2]">
            Published campus concerns
          </h2>

          <span className="text-sm text-[#A0B49B]">
            {activeAreas.length} areas with published concerns
          </span>

        </div>

        {loading ? (
          <p className="mt-4 text-sm text-[#D6DED5]/70">
            Loading campus data...
          </p>
        ) : error ? (
          <p className="mt-4 text-sm text-red-300">
            {error}
          </p>
        ) : activeAreas.length === 0 ? (
          <p className="mt-4 text-sm text-[#D6DED5]/70">
            No published concerns match these filters.
          </p>
        ) : (
          <div className="mt-4 grid gap-3 sm:grid-cols-2">

            {activeAreas.map((area) => (
              <button
                key={area.id}
                type="button"
                onClick={() => setSelectedAreaId(area.id)}
                className="rounded-xl border border-[#A0B49B]/20 bg-[#101C32]/70 p-4 text-left transition hover:border-[#A0B49B]/60"
              >
                <h3 className="font-medium text-[#F1F5F2]">
                  {area.name}
                </h3>

                <p className="mt-1 text-sm text-[#A0B49B]">
                  {area.reportCount} published reports
                </p>

                {area.concerns.map((concern) => (
                  <p
                    key={concern.id}
                    className="mt-2 text-xs leading-5 text-[#D6DED5]/70"
                  >
                    {concern.category.replaceAll("_", " ")} ·{" "}
                    {concern.timeBucket} · {concern.reportCount} reports
                    {" · "}
                    {concern.upvoteCount}{" "}
                    {concern.upvoteCount === 1 ? "upvote" : "upvotes"}
                  </p>
                ))}
              </button>
            ))}

          </div>
        )}

      </div>

      <p className="text-xs leading-6 text-[#D6DED5]/50">
        Only aggregated concerns meeting the five-report publication
        threshold are displayed. Individual reports and precise incident
        locations are never shown. Some map coordinates are provisional
        and must be verified before being treated as accurate.
      </p>

    </section>
  );
}
