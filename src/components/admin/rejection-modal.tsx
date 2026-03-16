"use client";

import { useState } from "react";
import { X, AlertTriangle, Loader2 } from "lucide-react";

interface RejectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => Promise<void>;
  title: string;
}

const REJECTION_REASONS = [
  "Incomplete vehicle information",
  "Poor quality or insufficient photos",
  "Pricing seems unrealistic for this vehicle type",
  "Vehicle description contains prohibited content",
  "Incorrect city or location mapping",
  "Missing mandatory features or details",
  "Other (please specify)"
];

export function RejectionModal({
  isOpen,
  onClose,
  onConfirm,
  title,
}: RejectionModalProps) {
  const [reason, setReason] = useState("");
  const [customReason, setCustomReason] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const finalReason = reason === "Other (please specify)" ? customReason : reason;
    if (!finalReason) return;

    setLoading(true);
    try {
      await onConfirm(finalReason);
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
            <AlertTriangle className="w-5 h-5 text-red-500" />
            Reject Vehicle
          </h3>
          <button onClick={onClose} className="text-white/45 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="space-y-1">
            <p className="text-[14px] text-white/70 font-medium">Why is this vehicle being rejected?</p>
            <p className="text-[12px] text-white/30">The vendor will see this reason in their dashboard.</p>
          </div>

          <div className="space-y-3">
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full h-[50px] bg-ink4 border border-white/10 rounded-xl px-4 text-[14px] text-white outline-none focus:border-red-500/50 transition-all cursor-pointer"
              required
            >
              <option value="" disabled>Select a reason...</option>
              {REJECTION_REASONS.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>

            {reason === "Other (please specify)" && (
              <textarea
                value={customReason}
                onChange={(e) => setCustomReason(e.target.value)}
                placeholder="Please describe the issue..."
                className="w-full bg-ink4 border border-white/10 rounded-xl px-4 py-3 text-[14px] text-white outline-none focus:border-red-500/50 transition-all resize-none min-h-[100px]"
                required
              />
            )}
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
              disabled={loading || !reason || (reason === "Other (please specify)" && !customReason)}
              className="flex-1 h-[46px] rounded-full bg-red-500 text-white text-[14px] font-bold hover:bg-red-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              Confirm Rejection
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
