"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/auth-context";
import { VehicleForm } from "@/components/vendor/vehicle-form";

export default function NewVehiclePage() {
  const { session, loading: authLoading } = useAuth();
  const [data, setData] = useState<{ cities: any[], models: any[] } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [cRes, mRes] = await Promise.allSettled([
          fetch("/api/cities"),
          fetch("/api/predefined-vehicles")
        ]);
        
        let cities = [];
        let models = [];

        if (cRes.status === 'fulfilled' && cRes.value.ok) {
          cities = await cRes.value.json();
        }
        
        if (mRes.status === 'fulfilled' && mRes.value.ok) {
          models = await mRes.value.json();
        }

        setData({ cities, models });
      } catch (err) {
        console.error("Failed to load vehicle form data:", err);
        setData({ cities: [], models: [] });
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading || authLoading) {
    return <div className="p-8 animate-pulse bg-white/06 rounded-[18px] h-96" />;
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500 pb-20">
      <div className="flex flex-col gap-1.5">
        <h1 className="text-[28px] font-black tracking-tight text-white leading-tight">Add New Vehicle</h1>
        <p className="text-[14px] text-white/45 font-medium">
          Your listing goes live after a quick review (usually within 2 hours).
        </p>
      </div>

      <VehicleForm
        cities={data?.cities || []}
        vehicleModels={data?.models || []}
      />
    </div>
  );
}
