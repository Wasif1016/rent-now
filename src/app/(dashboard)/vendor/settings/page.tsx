"use client";

import { useEffect, useState, useMemo } from "react";
import { useAuth } from "@/contexts/auth-context";
import {
  CheckCircle2, AlertCircle, Building2, Phone,
  MapPin, Camera, Save, Bell, Shield, Trash2,
  ChevronRight, Upload, Loader2
} from "lucide-react";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";

export default function VendorSettingsPage() {
  const { session, loading: authLoading } = useAuth();
  const supabase = useMemo(() => createClient(), []);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    whatsappPhone: "",
    email: "",
    address: "",
    cityId: "",
    description: "",
    logo: "",
  });

  const [cities, setCities] = useState<any[]>([]);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [toggles, setToggles] = useState({
    bookings: true,
    confirmations: true,
    marketing: false,
  });

  useEffect(() => {
    const fetch_ = async () => {
      if (!session) { setLoading(false); return; }
      try {
        const [profRes, citiesRes] = await Promise.all([
          fetch("/api/vendor/profile", {
            headers: session.access_token ? { Authorization: `Bearer ${session.access_token}` } : {},
          }),
          fetch("/api/cities"),
        ]);

        if (profRes.ok) {
          const data = await profRes.json();
          setForm({
            name: data.name || "",
            phone: data.phone || "",
            whatsappPhone: data.whatsappPhone || "",
            email: data.email || "",
            address: data.address || "",
            cityId: data.cityId || "",
            description: data.description || "",
            logo: data.logo || "",
          });
        }
        if (citiesRes.ok) {
          setCities(await citiesRes.json());
        }
      } finally {
        setLoading(false);
      }
    };
    fetch_();
  }, [session]);

  const handleSave = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setSaving(true);
    setError(null);
    setSuccess(false);
    try {
      const res = await fetch("/api/vendor/profile", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session?.access_token}`,
        },
        body: JSON.stringify({
          companyName: form.name,
          companyAddress: form.address,
          phoneNumber: form.phone,
          whatsappNumber: form.whatsappPhone,
          email: form.email,
          logoUrl: form.logo,
          description: form.description,
          cityId: form.cityId,
        }),
      });
      if (res.ok) {
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
      } else {
        const d = await res.json();
        setError(d.error || "Save failed");
      }
    } catch {
      setError("Save failed. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleUpdatePassword = async () => {
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    setSaving(true);
    try {
      const { error } = await supabase.auth.updateUser({
        password: passwordForm.newPassword
      });
      if (error) throw error;
      setSuccess(true);
      setPasswordForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
      setTimeout(() => setSuccess(false), 3000);
    } catch (err: any) {
      setError(err.message || "Failed to update password");
    } finally {
      setSaving(false);
    }
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingLogo(true);
    setError(null);

    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${session?.user?.id}-${Math.random()}.${fileExt}`;
      const filePath = `vendor-logos/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('vehicle-images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('vehicle-images')
        .getPublicUrl(filePath);

      setForm(prev => ({ ...prev, logo: publicUrl }));
    } catch (err: any) {
      setError(err.message || "Logo upload failed");
    } finally {
      setUploadingLogo(false);
    }
  };

  const toggleSw = (key: keyof typeof toggles) => {
    setToggles(prev => ({ ...prev, [key]: !prev[key] }));
  };

  if (loading) return (
    <div className="p-8 animate-pulse space-y-6">
      <div className="h-20 bg-white/06 rounded-[18px]" />
      <div className="h-64 bg-white/06 rounded-[18px]" />
      <div className="h-64 bg-white/06 rounded-[18px]" />
    </div>
  );

  return (
    <div className="max-w-[800px] space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500 pb-20">

      {/* Header */}
      <div>
        <h1 className="text-[28px] font-black tracking-tight text-white leading-tight">Settings</h1>
        <p className="text-[14px] text-white/45 mt-1 font-medium">
          Manage your agency profile and preferences.
        </p>
      </div>

      {success && (
        <div className="flex gap-2.5 items-center bg-green-500/10 border border-green-500/20 rounded-xl p-4">
          <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
          <p className="text-[13px] text-green-500 font-bold">Settings saved successfully!</p>
        </div>
      )}

      {error && (
        <div className="flex gap-2.5 items-center bg-red-400/10 border border-red-400/20 rounded-xl p-4">
          <AlertCircle className="h-4 w-4 text-red-500 shrink-0" />
          <p className="text-[13px] text-red-500 font-bold">{error}</p>
        </div>
      )}

      {/* Agency Profile Section */}
      <div className="bg-[#17190e] border border-white/06 rounded-[18px] overflow-hidden">
        <div className="p-5 border-b border-white/06 bg-white/[0.01]">
          <h3 className="text-[15px] font-extrabold tracking-tight">Agency Profile</h3>
        </div>
        <div className="p-6 space-y-6">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-2xl bg-[#1e2012] border border-white/10 flex items-center justify-center relative group overflow-hidden">
              {form.logo ? (
                <img src={form.logo} alt="Logo" className="w-full h-full object-cover" />
              ) : (
                <Building2 className="h-8 w-8 text-white/10" />
              )}
              {uploadingLogo && (
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                  <Loader2 className="h-5 w-5 text-white animate-spin" />
                </div>
              )}
              <label className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                <Camera className="h-5 w-5 text-white" />
                <input type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} disabled={uploadingLogo} />
              </label>
            </div>
            <div className="flex-1">
              <h4 className="text-[14px] font-bold text-white">Agency Logo</h4>
              <p className="text-[12px] text-white/45 mt-0.5">Click the icon to upload your agency logo. Recommended: 200x200px PNG or JPG.</p>
              <button
                type="button"
                onClick={() => (document.querySelector('input[type="file"]') as HTMLInputElement)?.click()}
                className="mt-3 flex items-center gap-2 text-[12px] font-bold text-lime hover:underline"
              >
                <Upload className="h-3.5 w-3.5" />
                Upload New Image
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-white/30 uppercase tracking-[0.1em] ml-1">Agency Name</label>
              <input
                value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                className="w-full bg-[#1e2012] border border-white/08 rounded-xl px-4 py-3 text-[14px] text-white focus:border-lime/40 outline-none transition-all"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-white/30 uppercase tracking-[0.1em] ml-1">Location / City</label>
              <select
                value={form.cityId}
                onChange={e => setForm(f => ({ ...f, cityId: e.target.value }))}
                className="w-full h-[50px] bg-[#1e2012] border border-white/08 rounded-xl px-4 text-[14px] text-white focus:border-lime/40 outline-none transition-all"
              >
                <option value="">Select City</option>
                {cities.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-white/30 uppercase tracking-[0.1em] ml-1">Phone Number</label>
              <input
                value={form.phone}
                onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                className="w-full bg-[#1e2012] border border-white/08 rounded-xl px-4 py-3 text-[14px] text-white focus:border-lime/40 outline-none transition-all"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-white/30 uppercase tracking-[0.1em] ml-1">WhatsApp Number</label>
              <input
                value={form.whatsappPhone}
                onChange={e => setForm(f => ({ ...f, whatsappPhone: e.target.value }))}
                className="w-full bg-[#1e2012] border border-white/08 rounded-xl px-4 py-3 text-[14px] text-white focus:border-lime/40 outline-none transition-all"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-white/30 uppercase tracking-[0.1em] ml-1">Email Address</label>
              <input
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                className="w-full bg-[#1e2012] border border-white/08 rounded-xl px-4 py-3 text-[14px] text-white focus:border-lime/40 outline-none transition-all"
                placeholder="agency@example.com"
              />
            </div>
            <div className="md:col-span-2 space-y-1.5">
              <label className="text-[11px] font-bold text-white/30 uppercase tracking-[0.1em] ml-1">Agency Address</label>
              <input
                value={form.address}
                onChange={e => setForm(f => ({ ...f, address: e.target.value }))}
                className="w-full bg-[#1e2012] border border-white/08 rounded-xl px-4 py-3 text-[14px] text-white focus:border-lime/40 outline-none transition-all"
                placeholder="123 Street, Area, City"
              />
            </div>
            <div className="md:col-span-2 space-y-1.5">
              <label className="text-[11px] font-bold text-white/30 uppercase tracking-[0.1em] ml-1">Agency Description</label>
              <textarea
                value={form.description}
                onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                rows={4}
                className="w-full bg-[#1e2012] border border-white/08 rounded-xl px-4 py-3 text-[14px] text-white focus:border-lime/40 outline-none transition-all resize-none"
              />
            </div>
          </div>
          <button
            onClick={() => handleSave()}
            disabled={saving}
            className="px-6 py-3 rounded-full bg-lime text-ink text-[14px] font-bold hover:bg-[#d4ff1a] transition-all flex items-center gap-2"
          >
            <Save className="h-4 w-4" />
            {saving ? "Saving..." : "Save Profile Changes"}
          </button>
        </div>
      </div>

      {/* Notifications Section */}
      <div className="bg-[#17190e] border border-white/06 rounded-[18px] overflow-hidden">
        <div className="p-5 border-b border-white/06 bg-white/[0.01]">
          <h3 className="text-[15px] font-extrabold tracking-tight">Email & App Notifications</h3>
        </div>
        <div className="divide-y divide-white/04">
          {[
            { id: "bookings", label: "New Booking Requests", sub: "Get notified when a customer requests your vehicle", on: toggles.bookings },
            { id: "confirmations", label: "Booking Confirmations", sub: "Notifications when a booking is confirmed or cancelled", on: toggles.confirmations },
            { id: "marketing", label: "Marketing Updates", sub: "Platform updates and promotional opportunities", on: toggles.marketing },
          ].map((item) => (
            <div key={item.id} className="p-6 flex items-center justify-between group">
              <div>
                <div className="text-[14px] font-bold text-white group-hover:text-lime transition-colors">{item.label}</div>
                <div className="text-[12px] text-white/45 mt-0.5">{item.sub}</div>
              </div>
              <button
                onClick={() => toggleSw(item.id as any)}
                className={cn(
                  "w-[44px] h-[24px] rounded-full relative transition-all duration-300",
                  item.on ? "bg-lime" : "bg-[#1e2012] border border-white/10"
                )}
              >
                <div className={cn(
                  "absolute top-1 w-4 h-4 rounded-full transition-all duration-300",
                  item.on ? "right-1 bg-ink" : "left-1 bg-white/20"
                )} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Security Section */}
      <div className="bg-[#17190e] border border-white/06 rounded-[18px] overflow-hidden">
        <div className="p-5 border-b border-white/06 bg-white/[0.01]">
          <h3 className="text-[15px] font-extrabold tracking-tight">Security</h3>
        </div>
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-white/30 uppercase tracking-[0.1em] ml-1">Current Password</label>
              <input
                type="password"
                value={passwordForm.currentPassword}
                onChange={e => setPasswordForm(p => ({ ...p, currentPassword: e.target.value }))}
                placeholder="••••••••"
                className="w-full bg-[#1e2012] border border-white/08 rounded-xl px-4 py-3 text-[14px] text-white focus:border-lime/40 outline-none transition-all"
              />
            </div>
            <div className="hidden md:block" />
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-white/30 uppercase tracking-[0.1em] ml-1">New Password</label>
              <input
                type="password"
                value={passwordForm.newPassword}
                onChange={e => setPasswordForm(p => ({ ...p, newPassword: e.target.value }))}
                placeholder="Min 8 characters"
                className="w-full bg-[#1e2012] border border-white/08 rounded-xl px-4 py-3 text-[14px] text-white focus:border-lime/40 outline-none transition-all"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-white/30 uppercase tracking-[0.1em] ml-1">Confirm New Password</label>
              <input
                type="password"
                value={passwordForm.confirmPassword}
                onChange={e => setPasswordForm(p => ({ ...p, confirmPassword: e.target.value }))}
                placeholder="Repeat new password"
                className="w-full bg-[#1e2012] border border-white/08 rounded-xl px-4 py-3 text-[14px] text-white focus:border-lime/40 outline-none transition-all"
              />
            </div>
          </div>
          <button
            onClick={handleUpdatePassword}
            disabled={saving}
            className="px-6 py-3 rounded-full border border-white/10 text-[14px] font-bold text-white/70 hover:border-white/20 transition-all flex items-center gap-2"
          >
            <Shield className="h-4 w-4" />
            {saving ? "Updating..." : "Update Password"}
          </button>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-[#17190e] border border-red-500/10 rounded-[18px] overflow-hidden">
        <div className="p-5 border-b border-red-500/10 bg-red-500/[0.02]">
          <h3 className="text-[15px] font-extrabold tracking-tight text-red-500">Danger Zone</h3>
        </div>
        <div className="divide-y divide-red-500/05">
          <div className="p-6 flex items-center justify-between">
            <div>
              <div className="text-[14px] font-bold text-white">Pause All Listings</div>
              <div className="text-[12px] text-white/45 mt-0.5">Temporarily hide all your vehicles from the platform</div>
            </div>
            <button className="px-5 py-2.5 rounded-full border border-white/10 text-[12px] font-bold text-white/70 hover:border-red-500/30 hover:text-red-500 transition-all">
              Pause All
            </button>
          </div>
          <div className="p-6 flex items-center justify-between">
            <div>
              <div className="text-[14px] font-bold text-white">Delete Agency Account</div>
              <div className="text-[12px] text-white/45 mt-0.5">Permanently remove your agency and all data</div>
            </div>
            <button className="px-5 py-2.5 rounded-full bg-red-500/10 text-red-500 border border-red-500/20 text-[12px] font-bold hover:bg-red-500/20 transition-all flex items-center gap-2">
              <Trash2 className="h-4 w-4" />
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
