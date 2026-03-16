"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/auth-context";
import { useParams, useRouter } from "next/navigation";
import { VehicleForm } from "@/components/vendor/vehicle-form";
import { ArrowLeft, RefreshCw } from "lucide-react";
import Link from "next/link";

export default function EditVehiclePage() {
  const { id } = useParams();
  const { session, loading: authLoading } = useAuth();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<{ cities: any[], vehicle: any } | null>(null);

  useEffect(() => {
    const load = async () => {
      if (!session || !id) return;
      try {
        const [cRes, vRes] = await Promise.all([
          fetch("/api/cities"),
          fetch(`/api/vendor/vehicles/${id}`, {
            headers: { Authorization: `Bearer ${session.access_token}` }
          })
        ]);
        const cities = await cRes.json();
        const vehicleData = await vRes.json();
        setData({ cities, vehicle: vehicleData.vehicle });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (!authLoading) load();
  }, [id, session, authLoading]);

  if (loading || authLoading) {
    return <div className="p-8 animate-pulse bg-white/06 rounded-[18px] h-96" />;
  }

  if (!data?.vehicle) {
    return (
      <div className="p-20 text-center">
        <h2 className="text-2xl font-black text-white">Vehicle not found</h2>
        <Link href="/vendor/vehicles" className="text-lime mt-4 inline-block font-bold">Back to fleet</Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500 pb-20">
      <div className="flex flex-col gap-1.5">
        <Link
          href="/vendor/vehicles"
          className="text-[13px] font-bold text-white/25 hover:text-white flex items-center gap-2 mb-2 transition-colors w-fit"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to My Vehicles
        </Link>
        <h1 className="text-[28px] font-black tracking-tight text-white leading-tight">Edit Vehicle</h1>
        <p className="text-[14px] text-white/45 font-medium">
          {data.vehicle.title} • {data.vehicle.city?.name || "Location N/A"}
        </p>
      </div>

      <VehicleForm
        cities={data.cities}
        vehicleModels={[]}
        vehicleId={id as string}
        initialData={data.vehicle}
      />
    </div>
  );
}
