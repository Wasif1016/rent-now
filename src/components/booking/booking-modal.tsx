"use client";

import { useState, useEffect } from "react";
import {
  X, ChevronRight, ChevronLeft, MapPin, User,
  Phone, CheckCircle2, Calendar, Clock,
  MessageSquare, AlertCircle, ShieldCheck,
  CreditCard, Info, ExternalLink
} from "lucide-react";
import { cn } from "@/lib/utils";

// ── Types ──────────────────────────────────────────────────────────────────

export interface BookingVehicleProps {
  id: string;
  vendorId: string;
  title: string;
  slug: string;
  cityName: string;
  driverOption: "WITH_DRIVER" | "WITHOUT_DRIVER" | "BOTH" | null;
  priceWithinCity: number | null;
  priceOutOfCity: number | null;
  priceSelfDrive: number | null;
  vendorWhatsapp: string | null;
  vendorPhone: string | null;
}

interface BookingModalProps {
  vehicle: BookingVehicleProps;
  open: boolean;
  onClose: () => void;
}

// ── Constants ──────────────────────────────────────────────────────────────

const RENTAL_TYPES = [
  { key: "self_drive", label: "Self Drive", sub: "Drive yourself, no extra fee", priceKey: "priceSelfDrive" as const },
  { key: "with_driver", label: "With Driver", sub: "Professional driver included", priceKey: "priceWithinCity" as const },
  { key: "intercity", label: "Intercity Travel", sub: "Outstation / Long distance", priceKey: "priceOutOfCity" as const },
] as const;

type RentalType = typeof RENTAL_TYPES[number]["key"];

const STEP_LABELS = ["Select Dates", "Your Details", "Review", "Done"];

// ── Step indicator ─────────────────────────────────────────────────────────

function Steps({ current }: { current: number }) {
  return (
    <div className="flex items-center gap-1 mb-8">
      {STEP_LABELS.map((label, i) => {
        const done = i < current;
        const active = i === current;
        const isLast = i === STEP_LABELS.length - 1;
        return (
          <div key={i} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-start gap-1">
              <div className={cn(
                "w-full h-1 rounded-full bg-white/06 relative overflow-hidden",
                active || done ? "bg-lime/20" : ""
              )}>
                {(active || done) && (
                  <div
                    className={cn(
                      "absolute inset-0 bg-lime transition-all duration-700",
                      active ? "w-1/2" : "w-full"
                    )}
                  />
                )}
              </div>
              <span className={cn(
                "text-[10px] font-black uppercase tracking-widest mt-2",
                active ? "text-lime" : done ? "text-white" : "text-white/20"
              )}>
                {label}
              </span>
            </div>
            {!isLast && <div className="w-2" />}
          </div>
        );
      })}
    </div>
  );
}

// ── Option card ────────────────────────────────────────────────────────────

function RentalOption({
  label, sub, price, selected, disabled, onClick,
}: {
  label: string; sub: string; price: string | null;
  selected: boolean; disabled?: boolean; onClick: () => void;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "w-full text-left p-5 rounded-2xl border transition-all duration-300 relative overflow-hidden group",
        disabled ? "opacity-20 grayscale bg-white/02 border-white/06" :
          selected ? "bg-lime-dim/10 border-lime shadow-[0_0_20px_rgba(200,255,0,0.1)]" : "bg-ink3 border-white/06 hover:border-white/18"
      )}
    >
      <div className="flex items-center justify-between gap-4 relative z-10">
        <div>
          <div className={cn("text-[15px] font-black leading-none mb-1", selected ? "text-lime" : "text-white")}>
            {label}
          </div>
          <p className="text-[12px] text-white/30 font-medium">{sub}</p>
        </div>
        <div className="text-right">
          <div className={cn("text-[16px] font-black", selected ? "text-white" : "text-white/70")}>
            {price || "—"}
          </div>
          <div className="text-[10px] font-bold text-white/20 uppercase tracking-widest">per day</div>
        </div>
      </div>
      {selected && <div className="absolute top-0 right-0 w-8 h-8 bg-lime text-ink flex items-center justify-center rounded-bl-xl"><CheckCircle2 size={12} /></div>}
    </button>
  );
}

// ── Components ─────────────────────────────────────────────────────────────

export function BookingModal({ vehicle, open, onClose }: BookingModalProps) {
  const [step, setStep] = useState(0);
  const [rental, setRental] = useState<RentalType | null>(null);
  const [date, setDate] = useState("");
  const [duration, setDuration] = useState("1");
  const [userName, setUserName] = useState("");
  const [userPhone, setUserPhone] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setStep(0); setRental(null); setDate(""); setDuration("1");
      setUserName(""); setUserPhone(""); setErrors({}); setSubmitted(false);
    }
  }, [open]);

  if (!open) return null;

  const selectedRental = RENTAL_TYPES.find(r => r.key === rental);
  const basePrice = selectedRental ? vehicle[selectedRental.priceKey] || 0 : 0;
  const platformFee = Math.round(basePrice * 0.08);
  const totalDaily = basePrice + platformFee;
  const totalBooking = totalDaily * parseInt(duration || "1");

  const validate = () => {
    const e: typeof errors = {};
    if (step === 0) {
      if (!rental) e.rental = "Pick a rental type";
      if (!date) e.date = "Select a start date";
    }
    if (step === 1) {
      if (!userName.trim()) e.name = "Full name is required";
      if (!userPhone.trim() || userPhone.length < 10) e.phone = "Valid phone is required";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => validate() && setStep(s => s + 1);
  const back = () => setStep(s => s - 1);

  const handleSubmit = async () => {
    setSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setStep(3);
    }, 1500);
  };

  const waUrl = `https://wa.me/${(vehicle.vendorWhatsapp || "+923144174625").replace(/\D/g, "")}?text=${encodeURIComponent(
    `Hi, I want to book *${vehicle.title}* in ${vehicle.cityName}.\nType: ${rental}\nStart: ${date}\nDuration: ${duration} Days\nName: ${userName}`
  )}`;

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-ink/60 backdrop-blur-xl animate-in fade-in transition-all"
        onClick={onClose}
      />

      <div className="relative w-full max-w-xl bg-ink2 border border-white/06 rounded-[32px] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">

        {/* Header */}
        <div className="p-8 pb-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-lime flex items-center justify-center shadow-lg">
              <Calendar className="text-ink" size={24} />
            </div>
            <div>
              <h2 className="text-[20px] font-black tracking-tight">{submitted ? "Booking Confirmed!" : "Request Booking"}</h2>
              <p className="text-[12px] text-white/30 font-bold uppercase tracking-widest">{vehicle.title}</p>
            </div>
          </div>
          <button onClick={onClose} className="w-10 h-10 rounded-full bg-white/03 border border-white/06 flex items-center justify-center text-white/40 hover:text-white transition-all">
            <X size={20} />
          </button>
        </div>

        <div className="p-8">
          <Steps current={step} />

          {/* Step 0: Selection */}
          {step === 0 && (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
              <div className="space-y-3">
                <label className="text-[11px] font-black uppercase tracking-widest text-white/30 ml-1">Rental Type</label>
                <div className="grid grid-cols-1 gap-3">
                  {RENTAL_TYPES.map(type => (
                    <RentalOption
                      key={type.key}
                      label={type.label}
                      sub={type.sub}
                      price={vehicle[type.priceKey] ? `PKR ${vehicle[type.priceKey]?.toLocaleString()}` : null}
                      selected={rental === type.key}
                      disabled={!vehicle[type.priceKey]}
                      onClick={() => { setRental(type.key); setErrors({}); }}
                    />
                  ))}
                </div>
                {errors.rental && <p className="text-[12px] text-red-400 font-bold ml-1">{errors.rental}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-3">
                  <label className="text-[11px] font-black uppercase tracking-widest text-white/30 ml-1">Pick-up Date</label>
                  <input
                    type="date"
                    value={date}
                    onChange={e => setDate(e.target.value)}
                    className="w-full bg-ink3 border border-white/06 rounded-xl p-4 text-[14px] font-bold outline-none focus:border-lime transition-all"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[11px] font-black uppercase tracking-widest text-white/30 ml-1">Days</label>
                  <select
                    value={duration}
                    onChange={e => setDuration(e.target.value)}
                    className="w-full bg-ink3 border border-white/06 rounded-xl p-4 text-[14px] font-bold outline-none focus:border-lime appearance-none flex items-center justify-between"
                  >
                    {[1, 2, 3, 4, 5, 7, 10, 14, 30].map(d => <option key={d} value={d} className="bg-ink2">{d} Days</option>)}
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Step 1: Info */}
          {step === 1 && (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
              <div className="p-6 bg-info/05 border border-info/20 rounded-2xl flex gap-4">
                <ShieldCheck className="text-info shrink-0" />
                <p className="text-[13px] text-info/80 font-medium leading-relaxed">
                  Your details are safe. We only share them with the agency after your booking is confirmed.
                </p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[11px] font-black uppercase tracking-widest text-white/30 ml-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
                    <input
                      type="text"
                      value={userName}
                      placeholder="e.g. Hammad Shaikh"
                      onChange={e => setUserName(e.target.value)}
                      className="w-full bg-ink3 border border-white/06 rounded-xl pl-12 pr-4 py-4 text-[14px] font-bold outline-none focus:border-lime transition-all"
                    />
                  </div>
                  {errors.name && <p className="text-[12px] text-red-400 font-bold">{errors.name}</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-black uppercase tracking-widest text-white/30 ml-1">WhatsApp Number</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
                    <input
                      type="tel"
                      value={userPhone}
                      placeholder="+92 300 0000000"
                      onChange={e => setUserPhone(e.target.value)}
                      className="w-full bg-ink3 border border-white/06 rounded-xl pl-12 pr-4 py-4 text-[14px] font-bold outline-none focus:border-lime transition-all"
                    />
                  </div>
                  {errors.phone && <p className="text-[12px] text-red-400 font-bold">{errors.phone}</p>}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Review */}
          {step === 2 && (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
              <div className="bg-ink3 rounded-2xl border border-white/06 overflow-hidden">
                <div className="p-6 bg-white/03 border-b border-white/06">
                  <div className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] mb-2">Booking Summary</div>
                  <div className="flex justify-between items-end">
                    <h3 className="text-[20px] font-black">{vehicle.title}</h3>
                    <div className="text-lime font-black text-[22px]">PKR {totalBooking.toLocaleString()}</div>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex justify-between text-[14px]">
                    <span className="text-white/40 font-medium">Rental Duration</span>
                    <span className="text-white font-bold">{duration} Days ({date})</span>
                  </div>
                  <div className="flex justify-between text-[14px]">
                    <span className="text-white/40 font-medium">Daily Base Rate</span>
                    <span className="text-white font-bold">PKR {basePrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-[14px]">
                    <span className="text-white/40 font-medium flex items-center gap-1.5">Platform Fee (8%) <Info size={12} className="text-white/20" /></span>
                    <span className="text-white font-bold">PKR {platformFee.toLocaleString()}</span>
                  </div>
                  <div className="h-px bg-white/06 my-2" />
                  <div className="flex justify-between items-center">
                    <span className="text-[13px] font-black uppercase text-lime tracking-widest">Total Payable</span>
                    <span className="text-[20px] font-black">PKR {totalBooking.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-lime/03 border border-lime/10 rounded-xl flex items-center gap-3">
                <CreditCard size={18} className="text-lime" />
                <p className="text-[12px] text-white/40 font-medium">No advance payment required for verified customers.</p>
              </div>
            </div>
          )}

          {/* Step 3: Success */}
          {submitted && (
            <div className="text-center py-10 space-y-8 animate-in fade-in zoom-in duration-700">
              <div className="w-24 h-24 bg-lime rounded-full mx-auto flex items-center justify-center shadow-[0_0_50px_rgba(200,255,0,0.3)]">
                <CheckCircle2 size={48} className="text-ink" />
              </div>
              <div>
                <h2 className="text-3xl font-black mb-3">Booking Requested!</h2>
                <p className="text-white/40 max-w-sm mx-auto leading-relaxed">
                  A copy of your request has been sent to the agency. Keep an eye on your WhatsApp for confirmation.
                </p>
              </div>
              <div className="p-6 bg-ink3 border border-white/06 rounded-2xl flex items-center justify-between text-left group hover:border-lime transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-success-dim border border-success/20 flex items-center justify-center text-success">
                    <MessageSquare size={24} />
                  </div>
                  <div>
                    <div className="text-[16px] font-black">Order ID: RN-{Math.floor(Math.random() * 90000 + 10000)}</div>
                    <div className="text-[12px] text-white/30 font-bold uppercase tracking-widest">Awaiting Response</div>
                  </div>
                </div>
                <a href={waUrl} target="_blank" className="p-3 bg-white/03 border border-white/06 rounded-xl text-white hover:text-lime transition-all">
                  <ExternalLink size={20} />
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Footer Buttons */}
        {!submitted && (
          <div className="p-8 pt-4 border-t border-white/06 bg-ink2/50 flex gap-4">
            {step > 0 && (
              <button
                onClick={back}
                className="px-6 py-4 bg-white/06 border border-white/10 rounded-2xl text-[14px] font-bold text-white hover:bg-white/10 transition-all flex items-center gap-2"
              >
                <ChevronLeft size={18} /> Back
              </button>
            )}
            <button
              onClick={step === 2 ? handleSubmit : next}
              disabled={submitting}
              className="flex-1 px-6 py-4 bg-lime text-ink text-[14px] font-black rounded-2xl hover:bg-[#d4ff1a] transition-all flex items-center justify-center gap-3 shadow-[0_8px_24px_rgba(200,255,0,0.1)] active:scale-[0.98]"
            >
              {submitting ? (
                <div className="w-5 h-5 border-2 border-ink border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  {step === 2 ? "Confirm Booking" : "Continue"}
                  <ChevronRight size={18} />
                </>
              )}
            </button>
          </div>
        )}

        {submitted && (
          <div className="p-8 pt-4 border-t border-white/06 bg-ink2/50 flex flex-col gap-3">
            <a
              href={waUrl}
              target="_blank"
              className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-[#25D366] text-white text-[15px] font-black rounded-2xl hover:brightness-110 transition-all shadow-xl"
            >
              <MessageSquare size={20} /> Open WhatsApp to Confirm
            </a>
            <button
              onClick={onClose}
              className="w-full py-4 text-white/30 hover:text-white transition-all text-[14px] font-bold"
            >
              Return to Vehicle Detail
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
