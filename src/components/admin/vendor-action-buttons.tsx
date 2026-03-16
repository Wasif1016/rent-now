"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, X, Phone, Loader2, AlertTriangle } from "lucide-react";
import { useAuth } from "@/contexts/auth-context";

interface VendorActionButtonsProps {
  vendorId: string;
  status: string;
  phone?: string;
}

export function VendorActionButtons({
  vendorId,
  status,
  phone,
}: VendorActionButtonsProps) {
  const router = useRouter();
  const { session } = useAuth();
  const [loading, setLoading] = useState<string | null>(null);

  const handleAction = async (action: "APPROVE" | "REJECT" | "SUSPEND") => {
    if (!session?.access_token) return;
    setLoading(action);

    try {
      let updateData: any = {};
      if (action === "APPROVE") {
        updateData = { verificationStatus: "VERIFIED", isActive: true };
      } else if (action === "REJECT") {
        updateData = { verificationStatus: "REJECTED", isActive: false };
      } else if (action === "SUSPEND") {
        updateData = { verificationStatus: "REJECTED", isActive: false };
      }

      const res = await fetch(`/api/admin/vendors/${vendorId}`, {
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
    <div className="flex gap-2 flex-wrap items-center">
      {status === 'PENDING' && (
        <>
          <button 
            onClick={() => handleAction("APPROVE")}
            disabled={!!loading}
            className="flex items-center gap-1.5 bg-green-500/10 text-green-500 border border-green-500/20 px-[14px] py-1.5 rounded-full text-[12px] font-bold hover:bg-green-500/20 transition-colors disabled:opacity-50"
          >
            {loading === "APPROVE" ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5" />}
            Approve Agency
          </button>
          <button 
            onClick={() => handleAction("REJECT")}
            disabled={!!loading}
            className="flex items-center gap-1.5 bg-red-500/10 text-red-500 border border-red-500/20 px-[14px] py-1.5 rounded-full text-[12px] font-bold hover:bg-red-500/20 transition-colors disabled:opacity-50"
          >
            {loading === "REJECT" ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <X className="w-3.5 h-3.5" />}
            Reject
          </button>
        </>
      )}

      {status === 'VERIFIED' && (
        <button 
          onClick={() => handleAction("SUSPEND")}
          disabled={!!loading}
          className="flex items-center gap-1.5 bg-red-500/10 text-red-500 border border-red-500/20 px-[14px] py-1.5 rounded-full text-[12px] font-bold hover:bg-red-500/20 transition-colors disabled:opacity-50"
        >
          {loading === "SUSPEND" ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <X className="w-3.5 h-3.5" />}
          Suspend Agency
        </button>
      )}
    </div>
  );
}
