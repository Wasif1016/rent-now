"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, X, AlertTriangle, Loader2 } from "lucide-react";
import { useAuth } from "@/contexts/auth-context";
import { RejectionModal } from "./rejection-modal";

interface VehicleActionButtonsProps {
  vehicleId: string;
  status: string;
  hasPhotos: boolean;
}

export function VehicleActionButtons({
  vehicleId,
  status,
  hasPhotos,
}: VehicleActionButtonsProps) {
  const router = useRouter();
  const { session } = useAuth();
  const [loading, setLoading] = useState<string | null>(null);
  const [rejectionModalOpen, setRejectionModalOpen] = useState(false);

  const handleAction = async (action: "APPROVE" | "REJECT" | "UNPUBLISH" | "REQUEST_PHOTOS", rejectionReason?: string) => {
    if (!session?.access_token) return;
    setLoading(action);

    try {
      let updateData: any = {};
      if (action === "APPROVE") {
        updateData = { status: "PUBLISHED", isAvailable: true };
      } else if (action === "REJECT") {
        updateData = { status: "REJECTED", isAvailable: false, rejectionReason };
      } else if (action === "UNPUBLISH") {
        updateData = { status: "DRAFT", isAvailable: false };
      }

      const res = await fetch(`/api/admin/vehicles/${vehicleId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify(updateData),
      });

      if (res.ok) {
        router.refresh();
      } else {
        const error = await res.json();
        alert(error.error || "Action failed");
      }
    } catch (err) {
      console.error(err);
      alert("An error occurred");
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-end gap-1.5">
      <RejectionModal 
        isOpen={rejectionModalOpen}
        onClose={() => setRejectionModalOpen(false)}
        onConfirm={(reason) => handleAction("REJECT", reason)}
        title="Reject Vehicle"
      />
      {!hasPhotos && status === 'DRAFT' ? (
        <button 
          onClick={() => handleAction("REQUEST_PHOTOS")}
          disabled={!!loading}
          className="flex items-center gap-1.5 bg-amber-500/10 text-amber-500 border border-amber-500/20 px-3 py-1.5 rounded-full text-[12px] font-bold hover:bg-amber-500/20 transition-colors whitespace-nowrap disabled:opacity-50"
        >
          {loading === "REQUEST_PHOTOS" ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <AlertTriangle className="w-3.5 h-3.5" />}
          Request Photos
        </button>
      ) : status === 'DRAFT' ? (
        <button 
          onClick={() => handleAction("APPROVE")}
          disabled={!!loading}
          className="flex items-center gap-1.5 bg-green-500/10 text-green-500 border border-green-500/20 px-3 py-1.5 rounded-full text-[12px] font-bold hover:bg-green-500/20 transition-colors whitespace-nowrap disabled:opacity-50"
        >
          {loading === "APPROVE" ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5" />}
          Approve
        </button>
      ) : null}

      {(status === 'DRAFT' || status === 'PUBLISHED') && (
        <button 
          onClick={() => setRejectionModalOpen(true)}
          disabled={!!loading}
          className="flex items-center gap-1.5 bg-red-500/10 text-red-500 border border-red-500/20 px-3 py-1.5 rounded-full text-[12px] font-bold hover:bg-red-500/20 transition-colors whitespace-nowrap disabled:opacity-50"
        >
          {loading === "REJECT" ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <X className="w-3.5 h-3.5" />}
          Reject
        </button>
      )}

      {status === 'PUBLISHED' && (
        <button 
          onClick={() => handleAction("UNPUBLISH")}
          disabled={!!loading}
          className="flex items-center gap-1.5 bg-red-500/10 text-red-500 border border-red-500/20 px-3 py-1.5 rounded-full text-[12px] font-bold hover:bg-red-500/20 transition-colors whitespace-nowrap disabled:opacity-50"
        >
          {loading === "UNPUBLISH" ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : "Unpublish"}
        </button>
      )}
    </div>
  );
}
