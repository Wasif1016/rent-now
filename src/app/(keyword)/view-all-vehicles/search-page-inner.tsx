"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { VehicleCard } from "@/components/search/vehicle-card-redesigned";
import { EmptyState } from "@/components/search/empty-state";
import {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
} from "@/components/ui/combobox";
import { Search, X, SlidersHorizontal, Car, Users } from "lucide-react";
import { ALLOWED_BRANDS } from "@/constants/allowed-brands";

// ── Types ─────────────────────────────────────────────────────────────────────

interface Vehicle {
  id: string;
  title: string;
  slug: string;
  seats?: number | null;
  seatingCapacity?: number | null;
  images: string[] | null;
  city: { name: string; slug: string };
  town?: { name: string; slug: string } | null;
  vehicleType?: { id: string; name: string; slug: string } | null;
  vehicleModel?: { name: string; vehicleBrand: { name: string } } | null;
  vendor: {
    name: string;
    verificationStatus?: string | null;
    phone?: string | null;
    whatsappPhone?: string | null;
  };
  priceWithinCity?: number | null;
  priceOutOfCity?: number | null;
  priceSelfDrive?: number | null;
  featured?: boolean;
}

interface SearchPageInnerProps {
  initialVehicles: Vehicle[];
  cities: Array<{ id: string; name: string; slug: string }>;
  initialTowns: Array<{ id: string; name: string; slug: string; cityId: string }>;
  vehicleTypes: Array<{ id: string; name: string; slug: string }>;
}

// ── Constants ─────────────────────────────────────────────────────────────────

const ALLOWED_VEHICLE_TYPES = ["sedan", "suv", "hatchback", "van", "bus", "motorcycle"];

// ── Component ─────────────────────────────────────────────────────────────────

export function SearchPageInner({
  initialVehicles,
  cities,
  initialTowns,
  vehicleTypes,
}: SearchPageInnerProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Filter only allowed brands
  const filterAllowed = useCallback(
    (vehs: Vehicle[]) =>
      vehs.filter((v) => {
        const brand = v.vehicleModel?.vehicleBrand.name;
        return (
          brand &&
          ALLOWED_BRANDS.some((b) => b.toLowerCase() === brand.toLowerCase())
        );
      }),
    []
  );

  const allowedInitial = filterAllowed(initialVehicles);

  // ── Filter state ──────────────────────────────────────────────────────────
  const [vehicles, setVehicles] = useState<Vehicle[]>(allowedInitial);
  const [filteredVehicles, setFilteredVehicles] = useState<Vehicle[]>(allowedInitial);
  const [towns, setTowns] = useState(initialTowns);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState(searchParams.get("city") || "all");
  const [selectedTown, setSelectedTown] = useState(searchParams.get("town") || "all");
  const [selectedVehicleType, setSelectedVehicleType] = useState(searchParams.get("vehicleType") || "all");
  const [selectedBrand, setSelectedBrand] = useState(searchParams.get("brand") || "all");
  const [selectedSeats, setSelectedSeats] = useState(searchParams.get("seats") || "all");

  // Combobox search text
  const [citySearch, setCitySearch] = useState("");
  const [townSearch, setTownSearch] = useState("");
  const [vehicleTypeSearch, setVehicleTypeSearch] = useState("");
  const [brandSearch, setBrandSearch] = useState("");

  // Mobile filter drawer
  const [filtersOpen, setFiltersOpen] = useState(false);

  // ── Derived filter options ────────────────────────────────────────────────
  const filteredCities = cities.filter((c) => c.name.toLowerCase().includes(citySearch.toLowerCase()));
  const filteredTowns = towns.filter((t) => t.name.toLowerCase().includes(townSearch.toLowerCase()));
  const filteredVehicleTypes = vehicleTypes
    .filter((t) => ALLOWED_VEHICLE_TYPES.includes(t.slug.toLowerCase()))
    .filter((t) => t.name.toLowerCase().includes(vehicleTypeSearch.toLowerCase()));

  const availableBrands = Array.from(
    new Set(
      vehicles
        .map((v) => v.vehicleModel?.vehicleBrand.name)
        .filter((n): n is string => !!n)
    )
  )
    .sort()
    .map((name) => ({ name, slug: name.toLowerCase().replace(/\s+/g, "-") }));
  const filteredBrands = availableBrands.filter((b) =>
    b.name.toLowerCase().includes(brandSearch.toLowerCase())
  );

  const availableSeats = Array.from(
    new Set(
      vehicles
        .map((v) => v.seats ?? v.seatingCapacity)
        .filter((s): s is number => typeof s === "number" && s > 0)
    )
  ).sort((a, b) => a - b);

  // ── Display labels ────────────────────────────────────────────────────────
  const cityLabel = selectedCity === "all" ? "All Cities" : cities.find((c) => c.slug === selectedCity)?.name ?? "City";
  const townLabel = selectedTown === "all" ? "All Areas" : towns.find((t) => t.slug === selectedTown)?.name ?? "Area";
  const typeLabel = selectedVehicleType === "all" ? "All Types" : vehicleTypes.find((t) => t.slug === selectedVehicleType)?.name ?? "Type";
  const brandLabel = selectedBrand === "all" ? "All Brands" : availableBrands.find((b) => b.slug === selectedBrand)?.name ?? "Brand";

  // ── Active filter count ────────────────────────────────────────────────────
  const activeCount = [
    selectedCity !== "all",
    selectedTown !== "all",
    selectedVehicleType !== "all",
    selectedBrand !== "all",
    selectedSeats !== "all",
    !!searchQuery,
  ].filter(Boolean).length;

  // ── Sync initial vehicles ─────────────────────────────────────────────────
  useEffect(() => {
    const allowed = filterAllowed(initialVehicles);
    setVehicles(allowed);
    setFilteredVehicles(allowed);
  }, [initialVehicles, filterAllowed]);

  // ── Sync URL → state ──────────────────────────────────────────────────────
  useEffect(() => {
    setSelectedCity(searchParams.get("city") || "all");
    setSelectedTown(searchParams.get("town") || "all");
    setSelectedVehicleType(searchParams.get("vehicleType") || "all");
    setSelectedBrand(searchParams.get("brand") || "all");
    setSelectedSeats(searchParams.get("seats") || "all");
  }, [searchParams]);

  // ── Load towns when city changes ──────────────────────────────────────────
  useEffect(() => {
    if (selectedCity === "all") {
      setTowns([]);
      return;
    }
    const city = cities.find((c) => c.slug === selectedCity);
    if (!city) { setTowns([]); return; }
    fetch(`/api/towns?cityId=${city.id}`)
      .then((r) => r.json())
      .then((data) =>
        setTowns(
          data.map((t: any) => ({ id: t.id, name: t.name, slug: t.slug, cityId: t.cityId }))
        )
      )
      .catch(() => setTowns([]));
  }, [selectedCity, cities]);

  // ── Filter vehicles ───────────────────────────────────────────────────────
  useEffect(() => {
    let f = [...vehicles];
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      f = f.filter(
        (v) =>
          v.title.toLowerCase().includes(q) ||
          v.vehicleModel?.name.toLowerCase().includes(q) ||
          v.vehicleModel?.vehicleBrand.name.toLowerCase().includes(q) ||
          v.city.name.toLowerCase().includes(q) ||
          v.town?.name.toLowerCase().includes(q)
      );
    }
    if (selectedCity !== "all") f = f.filter((v) => v.city.slug === selectedCity);
    if (selectedTown !== "all") f = f.filter((v) => v.town?.slug === selectedTown);
    if (selectedVehicleType !== "all") f = f.filter((v) => v.vehicleType?.slug === selectedVehicleType);
    if (selectedBrand !== "all") {
      f = f.filter((v) => {
        const bn = v.vehicleModel?.vehicleBrand.name;
        return bn && bn.toLowerCase().replace(/\s+/g, "-") === selectedBrand;
      });
    }
    if (selectedSeats !== "all") {
      const n = parseInt(selectedSeats);
      if (!isNaN(n)) f = f.filter((v) => v.seats === n || v.seatingCapacity === n);
    }
    setFilteredVehicles(f);
  }, [vehicles, searchQuery, selectedCity, selectedTown, selectedVehicleType, selectedBrand, selectedSeats]);

  // ── Sync state → URL ──────────────────────────────────────────────────────
  useEffect(() => {
    const p = new URLSearchParams();
    if (selectedCity !== "all") p.set("city", selectedCity);
    if (selectedTown !== "all") p.set("town", selectedTown);
    if (selectedVehicleType !== "all") p.set("vehicleType", selectedVehicleType);
    if (selectedBrand !== "all") p.set("brand", selectedBrand);
    if (selectedSeats !== "all") p.set("seats", selectedSeats);
    router.replace(`/view-all-vehicles${p.toString() ? `?${p}` : ""}`, { scroll: false });
  }, [selectedCity, selectedTown, selectedVehicleType, selectedBrand, selectedSeats, router]);

  const resetFilters = () => {
    setSelectedCity("all");
    setSelectedTown("all");
    setSelectedVehicleType("all");
    setSelectedBrand("all");
    setSelectedSeats("all");
    setSearchQuery("");
  };

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="search-page min-h-screen bg-ink">

      {/* ── Page Header ────────────────────────────────────────── */}
      <div className="search-header bg-ink2 border-b border-w06 pt-28 pb-12">
        <div className="container max-w-[1200px] mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-lime text-[11px] font-bold tracking-[0.14em] uppercase mb-3">Vehicle Marketplace</p>
              <h1 className="text-white text-[clamp(28px,3.5vw,44px)] font-black tracking-[-0.04em] leading-[1.1]">
                Browse <span className="text-lime">Vehicles.</span>
              </h1>
            </div>
            <div className="search-stats text-w20 text-[13px] font-semibold mb-1">
              Showing {filteredVehicles.length} verified listings across Pakistan
            </div>
          </div>
        </div>
      </div>

      {/* ── Sticky Filters ──────────────────────────────────────── */}
      <div className="sticky top-[72px] z-40 bg-ink/80 backdrop-blur-xl border-b border-w06 py-4">
        <div className="container max-w-[1200px] mx-auto px-6 md:px-12">
          <div className="flex flex-wrap items-center gap-3">

            {/* Search Bar */}
            <div className="filter-search relative flex-grow max-w-[320px]">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-w20" />
              <input
                type="text"
                placeholder="Search models, brands..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-11 bg-w03 border border-w06 rounded-xl pl-11 pr-4 text-[14px] text-white placeholder:text-w20 focus:border-w20 focus:bg-w06 transition-all outline-none"
              />
            </div>

            {/* Desktop Filters */}
            <div className="hidden lg:flex items-center gap-2">
              <FilterCombobox
                label={cityLabel}
                search={citySearch}
                onSearchChange={setCitySearch}
                onSelect={(v) => { setSelectedCity(v as string); setCitySearch(""); setSelectedTown("all"); }}
                active={selectedCity !== "all"}
              >
                <ComboboxItem value="all">All Cities</ComboboxItem>
                {filteredCities.map((c) => (
                  <ComboboxItem key={c.id} value={c.slug}>{c.name}</ComboboxItem>
                ))}
              </FilterCombobox>

              <FilterCombobox
                label={typeLabel}
                search={vehicleTypeSearch}
                onSearchChange={setVehicleTypeSearch}
                onSelect={(v) => { setSelectedVehicleType(v); setVehicleTypeSearch(""); }}
                active={selectedVehicleType !== "all"}
              >
                <ComboboxItem value="all">All Types</ComboboxItem>
                {filteredVehicleTypes.map((t) => (
                  <ComboboxItem key={t.id} value={t.slug}>{t.name}</ComboboxItem>
                ))}
              </FilterCombobox>

              <FilterCombobox
                label={brandLabel}
                search={brandSearch}
                onSearchChange={setBrandSearch}
                onSelect={(v) => { setSelectedBrand(v); setBrandSearch(""); }}
                active={selectedBrand !== "all"}
              >
                <ComboboxItem value="all">All Brands</ComboboxItem>
                {filteredBrands.map((b) => (
                  <ComboboxItem key={b.slug} value={b.slug}>{b.name}</ComboboxItem>
                ))}
              </FilterCombobox>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 ml-auto">
              {activeCount > 0 && (
                <button
                  onClick={resetFilters}
                  className="h-11 px-5 text-[13px] font-bold text-w45 hover:text-white transition-colors"
                >
                  Clear ({activeCount})
                </button>
              )}
              <button
                onClick={() => setFiltersOpen(!filtersOpen)}
                className="lg:hidden h-11 px-5 bg-w06 border border-w10 rounded-xl text-white text-[13px] font-bold flex items-center gap-2"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* ── Main Grid ───────────────────────────────────────────── */}
      <main className="search-results py-16">
        <div className="container max-w-[1200px] mx-auto px-6 md:px-12">
          {filteredVehicles.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredVehicles.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>
          ) : (
            <EmptyState />
          )}
        </div>
      </main>

    </div>
  );
}

// ── Sub-components ────────────────────────────────────────────────────────────

function FilterCombobox({
  label,
  search,
  onSearchChange,
  onSelect,
  active,
  children,
}: {
  label: string;
  search: string;
  onSearchChange: (v: string) => void;
  onSelect: (v: string) => void;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Combobox onValueChange={(v: string | null) => v && onSelect(v)}>
      <ComboboxInput
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder={label}
        className={`h-9 w-36 rounded-lg border text-xs transition-colors
          ${active
            ? "bg-lime/10 border-lime/30 text-lime"
            : "bg-white/06 border-white/08 text-white/70 hover:border-white/15"
          }`}
      />
      <ComboboxContent className="bg-ink2 border-white/10 rounded-xl shadow-2xl w-48">
        <ComboboxList className="text-white/80 text-sm">
          {children}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}

function MobileFilterRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between bg-white/04 border border-white/06 rounded-lg px-3 py-2.5">
      <span className="text-xs font-semibold text-white/40 w-14 shrink-0">{label}</span>
      {children}
    </div>
  );
}
