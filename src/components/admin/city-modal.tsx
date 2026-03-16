"use client";

import { useState, useEffect } from "react";
import { X, Loader2, MapPin } from "lucide-react";

interface CityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (data: any) => Promise<void>;
  initialData?: any;
}

export function CityModal({
  isOpen,
  onClose,
  onConfirm,
  initialData,
}: CityModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    province: "",
    countryId: "",
    isActive: true,
  });
  const [loading, setLoading] = useState(false);
  const [countries, setCountries] = useState<any[]>([]);

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || "",
        slug: initialData.slug || "",
        province: initialData.province || "",
        countryId: initialData.countryId || "",
        isActive: initialData.isActive !== undefined ? initialData.isActive : true,
      });
    } else {
      setFormData({
        name: "",
        slug: "",
        province: "",
        countryId: "",
        isActive: true,
      });
    }
  }, [initialData, isOpen]);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const res = await fetch("/api/countries");
        if (res.ok) {
          const data = await res.json();
          setCountries(data);
          if (data.length > 0 && !formData.countryId) {
            setFormData(prev => ({ ...prev, countryId: data[0].id }));
          }
        }
      } catch (err) {
        console.error("Failed to fetch countries", err);
      }
    };
    if (isOpen) fetchCountries();
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onConfirm(formData);
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-ink3 border border-white/10 rounded-[28px] w-full max-w-[500px] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="px-6 py-5 border-b border-white/06 flex items-center justify-between bg-white/[0.02]">
          <h3 className="text-[17px] font-black tracking-tight text-white flex items-center gap-2">
            <MapPin className="w-5 h-5 text-lime" />
            {initialData ? "Edit City" : "Add New City"}
          </h3>
          <button onClick={onClose} className="text-white/45 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[12px] font-bold text-white/45 uppercase tracking-wider ml-1">City Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => {
                  const val = e.target.value;
                  setFormData(prev => ({ 
                    ...prev, 
                    name: val,
                    slug: val.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '')
                  }));
                }}
                placeholder="e.g. Lahore"
                className="w-full h-[50px] bg-ink4 border border-white/10 rounded-xl px-4 text-[14px] text-white outline-none focus:border-lime/50 transition-all"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[12px] font-bold text-white/45 uppercase tracking-wider ml-1">Slug (URL)</label>
              <input
                type="text"
                value={formData.slug}
                onChange={(e) => setFormData(prev => ({ ...prev, slug: e.target.value }))}
                placeholder="e.g. lahore"
                className="w-full h-[50px] bg-ink4 border border-white/10 rounded-xl px-4 text-[14px] text-white outline-none focus:border-lime/50 transition-all"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[12px] font-bold text-white/45 uppercase tracking-wider ml-1">Province (Optional)</label>
              <input
                type="text"
                value={formData.province}
                onChange={(e) => setFormData(prev => ({ ...prev, province: e.target.value }))}
                placeholder="e.g. Punjab"
                className="w-full h-[50px] bg-ink4 border border-white/10 rounded-xl px-4 text-[14px] text-white outline-none focus:border-lime/50 transition-all"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[12px] font-bold text-white/45 uppercase tracking-wider ml-1">Country</label>
              <select
                value={formData.countryId}
                onChange={(e) => setFormData(prev => ({ ...prev, countryId: e.target.value }))}
                className="w-full h-[50px] bg-ink4 border border-white/10 rounded-xl px-4 text-[14px] text-white outline-none focus:border-lime/50 transition-all cursor-pointer"
                required
              >
                <option value="" disabled>Select Country</option>
                {countries.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-3 ml-1 pt-1">
              <input
                type="checkbox"
                id="isActive"
                checked={formData.isActive}
                onChange={(e) => setFormData(prev => ({ ...prev, isActive: e.target.checked }))}
                className="w-4 h-4 rounded border-white/10 bg-ink4 text-lime focus:ring-lime"
              />
              <label htmlFor="isActive" className="text-[14px] text-white/70 font-medium cursor-pointer">Set as Active (Live)</label>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-[46px] rounded-full border border-white/10 text-[14px] font-bold text-white hover:bg-white/05 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || !formData.name || !formData.slug || !formData.countryId}
              className="flex-1 h-[46px] rounded-full bg-lime text-ink text-[14px] font-bold hover:bg-[#d4ff1a] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-[0_4px_14px_rgba(200,255,0,0.15)]"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              {initialData ? "Save Changes" : "Create City"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
