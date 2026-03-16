"use client";

import { useState, useEffect, FormEvent, ChangeEvent, useMemo } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  Plus, Car, Pencil, Calendar, Eye,
  Trash2, MapPin, AlertCircle, CheckCircle2,
  Camera, Upload, Clock, Info, RefreshCw,
  ChevronLeft
} from "lucide-react";
import { useAuth } from "@/contexts/auth-context";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

// ── Types ─────────────────────────────────────────────────────
interface City {
  id: string;
  name: string;
  slug: string;
}

interface VehicleModel {
  id: string;
  name: string;
  slug: string;
  brand: { name: string };
}

interface VehicleFormProps {
  cities: City[];
  vehicleModels: VehicleModel[];
  vehicleId?: string;
  initialData?: any;
}

const BRANDS = ["Toyota", "Honda", "Suzuki", "Kia", "Hyundai", "Changan", "MG", "Mercedes-Benz", "BMW", "Audi", "Lexus", "Land Rover", "Other"];
const YEARS = ["2025", "2024", "2023", "2022", "2021", "2020", "2019", "2018", "2015 or older"];
const TYPES = ["Sedan", "SUV", "Crossover", "Hatchback", "Van", "Minibus", "Coaster / Bus", "Pickup / Truck", "Luxury", "MPV", "Other"];
const SEATS = ["4", "5", "7", "8", "10", "14", "18", "22", "30+"];
const FEATURES = [
  { id: "ac", label: "AC", icon: "❄️" },
  { id: "gps", label: "GPS", icon: "📍" },
  { id: "music", label: "Music System", icon: "🎵" },
  { id: "camera", label: "Backup Camera", icon: "📷" },
  { id: "usb", label: "USB Charging", icon: "🔌" },
  { id: "4x4", label: "4x4 / AWD", icon: "🌐" },
  { id: "sunroof", label: "Sunroof", icon: "📡" },
  { id: "insured", label: "Insured", icon: "🛡️" },
  { id: "sensors", label: "Parking Sensors", icon: "🅿️" },
  { id: "boot", label: "Large Boot", icon: "🎒" }
];

export function VehicleForm({
  cities,
  vehicleModels,
  vehicleId,
  initialData,
}: VehicleFormProps) {
  const router = useRouter();
  const { user, session } = useAuth();
  const supabase = useMemo(() => createClient(), []);

  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [towns, setTowns] = useState<any[]>([]);
  const [loadingTowns, setLoadingTowns] = useState(false);

  const [formData, setFormData] = useState({
    brand: initialData?.vehicleModel?.vehicleBrand?.name || initialData?.title?.split(" ")[0] || "",
    model: initialData?.vehicleModel?.name || initialData?.title?.split(" ").slice(1).join(" ") || "",
    year: initialData?.year?.toString() || "2022",
    type: initialData?.vehicleType?.name || "",
    seats: initialData?.seats?.toString() || "5",
    transmission: initialData?.transmission || "AUTOMATIC",
    description: initialData?.description || "",
    driverOption: initialData?.driverOption || "WITH_DRIVER",
    priceDaily: initialData?.priceDaily?.toString() || "",
    priceMonthly: initialData?.priceMonthly?.toString() || "",
    features: initialData?.features || [],
    images: initialData?.images || [],
    cityId: initialData?.cityId || "",
    townId: initialData?.townId || "",
  });

  useEffect(() => {
    if (formData.cityId) {
      setLoadingTowns(true);
      fetch(`/api/towns?cityId=${formData.cityId}`)
        .then(res => res.json())
        .then(data => {
          setTowns(data);
          setLoadingTowns(false);
        })
        .catch(() => setLoadingTowns(false));
    }
  }, [formData.cityId]);

  const handleUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length || !user) return;

    setUploading(true);
    try {
      const newUrls: string[] = [];
      for (const file of files) {
        const ext = file.name.split(".").pop();
        const path = `vendor-${user.id}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
        const { error } = await supabase.storage.from("vehicle-images").upload(path, file);
        if (!error) {
          const { data } = supabase.storage.from("vehicle-images").getPublicUrl(path);
          newUrls.push(data.publicUrl);
        }
      }
      setFormData(prev => ({ ...prev, images: [...prev.images, ...newUrls] }));
    } finally {
      setUploading(false);
    }
  };

  const toggleFeature = (id: string) => {
    setFormData(prev => {
      const exists = prev.features.includes(id);
      return {
        ...prev,
        features: exists ? prev.features.filter((f: string) => f !== id) : [...prev.features, id]
      };
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    try {
      const payload = {
        title: `${formData.brand} ${formData.model}`.trim(),
        year: parseInt(formData.year),
        transmission: formData.transmission,
        seats: parseInt(formData.seats),
        description: formData.description,
        driverOption: formData.driverOption,
        priceDaily: formData.priceDaily ? parseInt(formData.priceDaily) : null,
        priceMonthly: formData.priceMonthly ? parseInt(formData.priceMonthly) : null,
        features: formData.features,
        images: formData.images,
        cityId: formData.cityId,
        townId: formData.townId || null,
        status: "PUBLISHED"
      };

      const url = vehicleId ? `/api/vendor/vehicles/${vehicleId}` : "/api/vendor/vehicles";
      const method = vehicleId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session?.access_token}`,
        },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        router.push("/vendor/vehicles?message=Success");
        router.refresh();
      } else {
        const data = await res.json();
        setErrors({ general: data.error || "Failed to save vehicle" });
      }
    } catch (err) {
      setErrors({ general: "An error occurred" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500 max-w-[900px]">

      {/* Fuel Policy Banner */}
      <div className="bg-[#1e2012] border border-lime/10 rounded-[18px] p-6 flex flex-col md:flex-row gap-4 items-start md:items-center">
        <div className="w-12 h-12 bg-lime/10 rounded-full flex items-center justify-center text-xl shrink-0">⛽</div>
        <div className="flex-1">
          <h4 className="text-[15px] font-black text-white">Fuel Policy — No Action Needed</h4>
          <p className="text-[13px] text-white/45 leading-relaxed mt-0.5">
            All vehicle prices on RentNowPK are <strong>base car rental only</strong>. Fuel is always paid separately by the customer. Just enter your car rental rate below.
          </p>
        </div>
      </div>

      {errors.general && (
        <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl text-red-500 text-[13px] font-bold flex items-center gap-2">
          <AlertCircle className="h-4 w-4" />
          {errors.general}
        </div>
      )}

      {/* Section: Vehicle Details */}
      <div className="bg-[#17190e] border border-white/06 rounded-[18px] overflow-hidden">
        <div className="p-5 border-b border-white/06 bg-white/[0.01]">
          <h3 className="text-[15px] font-extrabold tracking-tight">Vehicle Details</h3>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-white/30 uppercase tracking-[0.1em] ml-1">Brand / Make *</label>
            <select
              value={formData.brand}
              onChange={e => setFormData(f => ({ ...f, brand: e.target.value }))}
              className="w-full h-[50px] bg-[#1e2012] border border-white/08 rounded-xl px-4 text-[14px] text-white focus:border-lime/40 outline-none"
              required
            >
              <option value="">Select Brand</option>
              {BRANDS.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-white/30 uppercase tracking-[0.1em] ml-1">Model *</label>
            <div className="relative group">
              <input
                list="vehicle-models"
                value={formData.model}
                onChange={e => setFormData(f => ({ ...f, model: e.target.value }))}
                placeholder="e.g. Corolla, Civic, Sportage"
                className="w-full h-[50px] bg-[#1e2012] border border-white/08 rounded-xl px-4 text-[14px] text-white focus:border-lime/40 outline-none transition-all"
                required
              />
              <datalist id="vehicle-models">
                {Array.isArray(vehicleModels) && vehicleModels
                  .filter(m => !formData.brand || m?.brand?.name?.toLowerCase() === formData.brand.toLowerCase())
                  .map(m => <option key={m.id} value={m.name} />)
                }
              </datalist>
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-white/30 uppercase tracking-[0.1em] ml-1">Year *</label>
            <select
              value={formData.year}
              onChange={e => setFormData(f => ({ ...f, year: e.target.value }))}
              className="w-full h-[50px] bg-[#1e2012] border border-white/08 rounded-xl px-4 text-[14px] text-white focus:border-lime/40 outline-none"
            >
              {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-white/30 uppercase tracking-[0.1em] ml-1">Vehicle Type *</label>
            <select
              value={formData.type}
              onChange={e => setFormData(f => ({ ...f, type: e.target.value }))}
              className="w-full h-[50px] bg-[#1e2012] border border-white/08 rounded-xl px-4 text-[14px] text-white focus:border-lime/40 outline-none"
            >
              <option value="">Select Type</option>
              {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-white/30 uppercase tracking-[0.1em] ml-1">Number of Seats *</label>
            <select
              value={formData.seats}
              onChange={e => setFormData(f => ({ ...f, seats: e.target.value }))}
              className="w-full h-[50px] bg-[#1e2012] border border-white/08 rounded-xl px-4 text-[14px] text-white focus:border-lime/40 outline-none"
            >
              {SEATS.map(s => <option key={s} value={s}>{s} Seats</option>)}
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-white/30 uppercase tracking-[0.1em] ml-1">Transmission *</label>
            <div className="flex bg-[#1e2012] border border-white/08 rounded-xl p-1 gap-1">
              <button
                type="button"
                onClick={() => setFormData(f => ({ ...f, transmission: "AUTOMATIC" }))}
                className={cn("flex-1 py-1.5 rounded-lg text-[12px] font-bold transition-all", formData.transmission === "AUTOMATIC" ? "bg-lime text-ink" : "text-white/45")}
              >
                Automatic
              </button>
              <button
                type="button"
                onClick={() => setFormData(f => ({ ...f, transmission: "MANUAL" }))}
                className={cn("flex-1 py-1.5 rounded-lg text-[12px] font-bold transition-all", formData.transmission === "MANUAL" ? "bg-lime text-ink" : "text-white/45")}
              >
                Manual
              </button>
            </div>
          </div>

          <div className="space-y-1.5 md:col-span-2">
            <label className="text-[11px] font-bold text-white/30 uppercase tracking-[0.1em] ml-1">City & Area *</label>
            <div className="grid grid-cols-2 gap-3">
              <select
                value={formData.cityId}
                onChange={e => setFormData(f => ({ ...f, cityId: e.target.value, townId: "" }))}
                className="bg-[#1e2012] border border-white/08 rounded-xl px-4 h-[50px] text-[14px] text-white focus:border-lime/40 outline-none transition-all"
                required
              >
                <option value="">Select City</option>
                {Array.isArray(cities) && cities.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              <select
                value={formData.townId}
                onChange={e => setFormData(f => ({ ...f, townId: e.target.value }))}
                className="bg-[#1e2012] border border-white/08 rounded-xl px-4 h-[50px] text-[14px] text-white focus:border-lime/40 outline-none disabled:opacity-30 transition-all"
                disabled={!formData.cityId || loadingTowns}
              >
                <option value="">All Towns (Optional)</option>
                {Array.isArray(towns) && towns.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
            </div>
          </div>

          <div className="md:col-span-2 space-y-1.5">
            <label className="text-[11px] font-bold text-white/30 uppercase tracking-[0.1em] ml-1">Description / Notes</label>
            <textarea
              value={formData.description}
              onChange={e => setFormData(f => ({ ...f, description: e.target.value }))}
              rows={4}
              placeholder="Describe this vehicle — condition, areas covered, extra features…"
              className="w-full bg-[#1e2012] border border-white/08 rounded-xl px-4 py-3 text-[14px] text-white focus:border-lime/40 outline-none resize-none"
            />
          </div>
        </div>
      </div>

      {/* Section: Driver Option */}
      <div className="bg-[#17190e] border border-white/06 rounded-[18px] overflow-hidden">
        <div className="p-5 border-b border-white/06 bg-white/[0.01]">
          <h3 className="text-[15px] font-extrabold tracking-tight">Driver Option</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              { id: "WITH_DRIVER", label: "With Driver", icon: "👨‍✈️" },
              { id: "WITHOUT_DRIVER", label: "Self Drive", icon: "🚗" },
              { id: "BOTH", label: "Both Options", icon: "⚡" }
            ].map(opt => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFormData(f => ({ ...f, driverOption: opt.id }))}
                className={cn(
                  "p-4 rounded-xl border transition-all text-left",
                  formData.driverOption === opt.id ? "bg-lime border-lime text-ink shadow-[0_4px_20px_rgba(200,255,0,0.1)]" : "bg-[#1e2012] border-white/08 text-white/45 hover:border-white/20"
                )}
              >
                <div className="text-xl mb-2">{opt.icon}</div>
                <div className="text-[14px] font-black uppercase tracking-tight">{opt.label}</div>
              </button>
            ))}
          </div>
          <div className="mt-4 p-4 bg-lime/05 border border-lime/10 rounded-xl flex gap-3 text-[13px] text-lime/80 leading-relaxed font-medium">
            <Info className="h-4 w-4 shrink-0 mt-0.5" />
            <div>
              <strong>✓ Your listed price includes driver fee.</strong> Enter the all-in daily rate — no separate driver fee field needed.
            </div>
          </div>
        </div>
      </div>

      {/* Section: Pricing */}
      <div className="bg-[#17190e] border border-white/06 rounded-[18px] overflow-hidden">
        <div className="p-5 border-b border-white/06 bg-white/[0.01]">
          <h3 className="text-[15px] font-extrabold tracking-tight">Pricing</h3>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-white/30 uppercase tracking-[0.1em] ml-1">Daily Rate (PKR) *</label>
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[12px] font-bold text-white/25">PKR</div>
              <input
                type="number"
                value={formData.priceDaily}
                onChange={e => setFormData(f => ({ ...f, priceDaily: e.target.value }))}
                placeholder="e.g. 5000"
                className="w-full h-[50px] bg-[#1e2012] border border-white/08 rounded-xl pl-14 pr-4 text-[14px] text-white focus:border-lime/40 outline-none"
                required
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-white/30 uppercase tracking-[0.1em] ml-1">Monthly Rate (PKR) <span className="opacity-40 font-normal">optional</span></label>
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[12px] font-bold text-white/25">PKR</div>
              <input
                type="number"
                value={formData.priceMonthly}
                onChange={e => setFormData(f => ({ ...f, priceMonthly: e.target.value }))}
                placeholder="e.g. 100,000"
                className="w-full h-[50px] bg-[#1e2012] border border-white/08 rounded-xl pl-14 pr-4 text-[14px] text-white focus:border-lime/40 outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Section: Features */}
      <div className="bg-[#17190e] border border-white/06 rounded-[18px] overflow-hidden">
        <div className="p-5 border-b border-white/06 bg-white/[0.01]">
          <h3 className="text-[15px] font-extrabold tracking-tight">Features</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {FEATURES.map(f => {
              const on = formData.features.includes(f.id);
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => toggleFeature(f.id)}
                  className={cn(
                    "flex items-center gap-3 p-3 rounded-xl border text-[13px] font-bold transition-all",
                    on ? "bg-lime/10 border-lime text-lime" : "bg-[#1e2012] border-white/06 text-white/45 hover:border-white/20"
                  )}
                >
                  <div className={cn("w-5 h-5 rounded-[4px] border flex items-center justify-center text-[10px]", on ? "bg-lime border-lime text-ink" : "bg-black/20 border-white/10")}>
                    {on && "✓"}
                  </div>
                  <span className="truncate">{f.icon} {f.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Section: Photos */}
      <div className="bg-[#17190e] border border-white/06 rounded-[18px] overflow-hidden">
        <div className="p-5 border-b border-white/06 bg-white/[0.01]">
          <h3 className="text-[15px] font-extrabold tracking-tight">Vehicle Photos</h3>
        </div>
        <div className="p-6 space-y-6">
          <label className={cn(
            "h-[200px] border-2 border-dashed rounded-[18px] flex flex-col items-center justify-center cursor-pointer transition-all",
            uploading ? "opacity-50 pointer-events-none" : "border-white/10 bg-white/[0.01] hover:bg-white/[0.03] hover:border-lime/30"
          )}>
            <div className="w-14 h-14 rounded-full bg-white/04 flex items-center justify-center text-2xl mb-4">📸</div>
            <div className="text-[15px] font-extrabold text-white">Upload photos</div>
            <div className="text-[12px] text-white/25 mt-1 text-center">
              Min 5 required · Front, rear, sides, interior, dashboard<br />JPG / PNG · up to 10MB each
            </div>
            <input type="file" multiple accept="image/*" onChange={handleUpload} className="hidden" />
          </label>

          {formData.images.length > 0 && (
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
              {formData.images.map((img: string, idx: number) => (
                <div key={idx} className="aspect-square bg-[#1e2012] rounded-xl border border-white/08 relative group overflow-hidden">
                  <Image src={img} alt="Vehicle" fill className="object-cover" />
                  <button
                    type="button"
                    onClick={() => setFormData(f => ({ ...f, images: f.images.filter((_: any, i: number) => i !== idx) }))}
                    className="absolute inset-0 bg-red-500/80 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
                  >
                    <Trash2 className="h-5 w-5 text-white" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Form Actions */}
      <div className="flex flex-col md:flex-row gap-4 pt-4 border-t border-white/06">
        <button
          type="submit"
          disabled={loading}
          className="px-8 py-4 rounded-xl bg-lime text-ink font-black text-[16px] flex-1 hover:bg-[#d4ff1a] transition-all shadow-[0_8px_30px_rgba(200,255,0,0.2)] disabled:opacity-50"
        >
          {loading ? "Processing..." : (vehicleId ? "Save Changes →" : "Submit for Review →")}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="px-8 py-4 rounded-xl border border-white/10 text-white/45 font-bold hover:text-white transition-all"
        >
          Discard
        </button>
      </div>
    </form>
  );
}
