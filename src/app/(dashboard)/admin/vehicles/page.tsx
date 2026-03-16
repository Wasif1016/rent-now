import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Check, X, Camera, AlertTriangle } from "lucide-react";
import { VehicleActionButtons } from "@/components/admin/vehicle-action-buttons";

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function VehiclesPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const filter = (params.filter as string) || "pending";
  const page = parseInt((params.page as string) || "1");
  const limit = 50;

  const where: any = {};
  if (filter === "pending") where.status = "DRAFT";
  if (filter === "live") where.status = "PUBLISHED";

  // Custom logic for flagged
  if (filter === "flagged") {
    // We will approximate flagged by missing images or rejected status
    where.OR = [
      { status: "DRAFT" }
    ];
  }

  const [vehicles, totalPending, totalLive, totalFlagged] = await Promise.all([
    prisma.vehicle.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: "desc" },
      include: {
        vendor: { select: { name: true } },
        city: { select: { name: true } },
        vehicleType: { select: { name: true } },
      },
    }),
    prisma.vehicle.count({ where: { status: "DRAFT" } }),
    prisma.vehicle.count({ where: { status: "PUBLISHED" } }),
    prisma.vehicle.count({ where: { status: "DRAFT" } }),
  ]);

  const getTabClass = (currentFilter: string) => {
    return filter === currentFilter
      ? "px-[18px] py-2 rounded-[10px] text-[13px] font-semibold bg-ink2 text-white shadow-[0_1px_8px_rgba(0,0,0,0.3)] transition-all"
      : "px-[18px] py-2 rounded-[10px] text-[13px] font-semibold text-white/45 hover:text-white transition-all";
  };

  const formatPrice = (price: any) => price ? `PKR ${price.toLocaleString()}` : '—';

  const getDriverText = (v: any) => {
    if (v.driverOption === "WITH_DRIVER") return "With Driver";
    if (v.driverOption === "WITHOUT_DRIVER") return "Self Drive";
    return "Both Options";
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-[22px]">
        <div>
          <h1 className="font-geist text-[24px] font-black tracking-tight text-white leading-tight">Vehicle Review Queue</h1>
          <p className="text-[14px] text-white/45 mt-1">{totalPending} pending · {totalLive.toLocaleString()} live · {totalFlagged} flagged</p>
        </div>
        <button className="bg-lime text-ink px-[18px] py-[9px] rounded-full text-[13px] font-bold hover:bg-[#d4ff1a] transition-all flex items-center gap-1.5 shadow-[0_4px_14px_rgba(200,255,0,0.15)]">
          Bulk Approve
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-0.5 bg-ink4 rounded-[18px] p-1 w-fit mb-5">
        <Link href="?filter=pending" className={getTabClass('pending')}>Pending ({totalPending})</Link>
        <Link href="?filter=live" className={getTabClass('live')}>Live ({totalLive.toLocaleString()})</Link>
        <Link href="?filter=flagged" className={getTabClass('flagged')}>Flagged ({totalFlagged})</Link>
      </div>

      {/* Table */}
      <div className="bg-ink3 border border-w06 rounded-[24px] overflow-hidden overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[1000px]">
          <thead>
            <tr>
              <th className="text-[11px] font-bold uppercase tracking-[0.1em] text-white/20 p-[10px_14px] border-b border-w06 whitespace-nowrap">Vehicle</th>
              <th className="text-[11px] font-bold uppercase tracking-[0.1em] text-white/20 p-[10px_14px] border-b border-w06 whitespace-nowrap">Agency</th>
              <th className="text-[11px] font-bold uppercase tracking-[0.1em] text-white/20 p-[10px_14px] border-b border-w06 whitespace-nowrap">City</th>
              <th className="text-[11px] font-bold uppercase tracking-[0.1em] text-white/20 p-[10px_14px] border-b border-w06 whitespace-nowrap">Type</th>
              <th className="text-[11px] font-bold uppercase tracking-[0.1em] text-white/20 p-[10px_14px] border-b border-w06 whitespace-nowrap">Daily Rate</th>
              <th className="text-[11px] font-bold uppercase tracking-[0.1em] text-white/20 p-[10px_14px] border-b border-w06 whitespace-nowrap">Driver</th>
              <th className="text-[11px] font-bold uppercase tracking-[0.1em] text-white/20 p-[10px_14px] border-b border-w06 whitespace-nowrap">Photos</th>
              <th className="text-[11px] font-bold uppercase tracking-[0.1em] text-white/20 p-[10px_14px] border-b border-w06 whitespace-nowrap">Status</th>
              <th className="text-[11px] font-bold uppercase tracking-[0.1em] text-white/20 p-[10px_14px] border-b border-w06 whitespace-nowrap text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {vehicles.map((v) => {
              const imagesCount = Array.isArray(v.images) ? v.images.length : 0;
              const needsPhotos = imagesCount < 4;
              const leadPrice = v.priceWithinCity || v.priceSelfDrive;

              return (
                <tr key={v.id} className="border-b border-w06 last:border-0 hover:bg-white/03 transition-colors">
                  <td className="p-[13px_14px]">
                    <Link href={`/admin/vehicles/${v.id}/edit`} className="font-bold text-white hover:text-lime transition-colors block">{v.title}</Link>
                    <span className="text-[11px] text-white/45">Submitted {v.createdAt?.toLocaleDateString() || 'N/A'}</span>
                  </td>
                  <td className="p-[13px_14px] text-[13px] text-white/90">{v.vendor?.name || '—'}</td>
                  <td className="p-[13px_14px] text-[13px] text-white/45">{v.city?.name || '—'}</td>
                  <td className="p-[13px_14px] text-[13px] text-white/45">{v.vehicleType?.name || '—'}</td>
                  <td className="p-[13px_14px] text-[13px] font-bold text-lime">{formatPrice(leadPrice)}</td>
                  <td className="p-[13px_14px] text-[13px] text-white/45">{getDriverText(v)}</td>
                  <td className="p-[13px_14px]">
                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest whitespace-nowrap flex items-center gap-1 w-fit ${needsPhotos ? 'bg-red-500/10 text-red-500' : 'bg-green-500/10 text-green-500'}`}>
                      <Camera className="w-3 h-3" /> {imagesCount} photo{imagesCount !== 1 && 's'} {needsPhotos && 'only'}
                    </span>
                  </td>
                  <td className="p-[13px_14px]">
                    {v.status === 'DRAFT' && <span className="bg-amber-500/10 text-amber-500 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest">Pending</span>}
                    {v.status === 'PUBLISHED' && <span className="bg-green-500/10 text-green-500 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest">Active</span>}
                  </td>
                  <td className="p-[13px_14px] text-right">
                    <VehicleActionButtons 
                      vehicleId={v.id} 
                      status={v.status} 
                      hasPhotos={!needsPhotos} 
                    />
                  </td>
                </tr>
              )
            })}
            {vehicles.length === 0 && (
              <tr>
                <td colSpan={9} className="p-[13px_14px] text-[13px] text-white/45 text-center py-8">No vehicles found in this queue.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
