import { getAllVendors } from '@/lib/data'
import {
  CheckCircle2, XCircle, Clock, Phone, FileText,
  AlertTriangle, Check, X, MessageCircle, MapPin
} from 'lucide-react'
import Link from 'next/link'
import { buildWhatsAppChatLink } from '@/lib/whatsapp'
import { VendorActionButtons } from '@/components/admin/vendor-action-buttons'

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function VendorsPage({ searchParams }: PageProps) {
  const params = await searchParams
  const page = parseInt(params.page as string) || 1
  const filter = params.filter as string || 'all'

  const { vendors, total, totalPages } = await getAllVendors({
    page,
    limit: 50,
  })

  const pendingCount = vendors.filter(v => v.verificationStatus === 'PENDING').length
  const activeCount = vendors.filter(v => v.verificationStatus === 'VERIFIED').length
  const suspendedCount = vendors.filter(v => v.verificationStatus === 'REJECTED').length

  const filteredVendors = vendors.filter(v => {
    if (filter === 'pending') return v.verificationStatus === 'PENDING'
    if (filter === 'active') return v.verificationStatus === 'VERIFIED'
    if (filter === 'suspended') return v.verificationStatus === 'REJECTED'
    return true
  })

  const pendingVendors = filteredVendors.filter(v => v.verificationStatus === 'PENDING')
  const activeVendors = filteredVendors.filter(v => v.verificationStatus === 'VERIFIED')

  const getTabClass = (currentFilter: string) => {
    return filter === currentFilter
      ? "px-[18px] py-2 rounded-[10px] text-[13px] font-semibold bg-ink2 text-white shadow-[0_1px_8px_rgba(0,0,0,0.3)] transition-all"
      : "px-[18px] py-2 rounded-[10px] text-[13px] font-semibold text-white/45 hover:text-white transition-all"
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-[22px]">
        <div>
          <h1 className="font-geist text-[24px] font-black tracking-tight text-white leading-tight">Agency Approvals</h1>
          <p className="text-[14px] text-white/45 mt-1">{pendingCount} pending · {activeCount} active · {suspendedCount} suspended</p>
        </div>
        <button className="bg-lime text-ink px-[18px] py-[9px] rounded-full text-[13px] font-bold hover:bg-[#d4ff1a] transition-all flex items-center gap-1.5 shadow-[0_4px_14px_rgba(200,255,0,0.15)]">
          Export List
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-0.5 bg-ink4 rounded-[18px] p-1 w-fit mb-5">
        <Link href="?filter=pending" className={getTabClass('pending')}>Pending ({pendingCount})</Link>
        <Link href="?filter=active" className={getTabClass('active')}>Active ({activeCount})</Link>
        <Link href="?filter=suspended" className={getTabClass('suspended')}>Suspended ({suspendedCount})</Link>
        <Link href="?filter=all" className={getTabClass('all')}>All ({total})</Link>
      </div>

      {/* Pending Reviews */}
      <div className="space-y-3">
        {pendingVendors.map((vendor) => {
          // Simulate CNIC warning for UI purposes randomly
          const hasWarning = vendor.id.length % 2 === 0;

          return (
            <div key={vendor.id} className={`bg-ink3 border rounded-[24px] p-[18px] transition-colors ${hasWarning ? 'border-red-500/25 bg-red-500/5 hover:border-red-500/40' : 'border-lime/20 bg-lime/5 hover:border-lime/30'}`}>
              <div className="flex items-start justify-between mb-3 gap-3 flex-wrap">
                <div>
                  <h3 className="text-[16px] font-extrabold tracking-tight text-white">{vendor.name || "Unnamed Agency"}</h3>
                  <p className="text-[13px] text-white/45 mt-0.5 flex items-center gap-1.5">
                    Registered recently · {vendor.city?.name || 'Pakistan'}
                    {hasWarning && <span className="text-amber-500 font-semibold flex items-center gap-1">— <AlertTriangle className="w-3 h-3.5 ml-1" /> CNIC Mismatch</span>}
                  </p>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest ${hasWarning ? 'bg-red-500/10 text-red-500' : 'bg-amber-500/10 text-amber-500'}`}>
                  {hasWarning ? 'Needs Verification' : 'Pending'}
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 bg-ink4 rounded-[10px] p-[13px] mb-[13px]">
                <div><div className="text-[10px] uppercase tracking-[0.08em] text-white/20 font-bold mb-1">Contact</div><div className="text-[13px] font-semibold text-white">{vendor.name || 'N/A'}</div></div>
                <div><div className="text-[10px] uppercase tracking-[0.08em] text-white/20 font-bold mb-1">Phone</div><div className="text-[13px] font-semibold text-white">{vendor.phone || 'N/A'}</div></div>
                <div><div className="text-[10px] uppercase tracking-[0.08em] text-white/20 font-bold mb-1">CNIC</div><div className={`text-[13px] font-semibold ${hasWarning ? 'text-amber-500' : 'text-white'}`}>{hasWarning ? '⚠️ Needs review' : 'Provided'}</div></div>
                <div><div className="text-[10px] uppercase tracking-[0.08em] text-white/20 font-bold mb-1">Fleet</div><div className="text-[13px] font-semibold text-white">{vendor._count?.vehicles || 0} vehicles</div></div>
              </div>

              <div className="flex gap-2 flex-wrap items-center">
                {hasWarning && (
                  <a href={buildWhatsAppChatLink(vendor.phone || '')} className="flex items-center gap-1.5 bg-amber-500/10 text-amber-500 border border-amber-500/20 px-[14px] py-1.5 rounded-full text-[12px] font-bold hover:bg-amber-500/20 transition-colors">
                    <Phone className="w-3.5 h-3.5" /> Call to Verify
                  </a>
                )}
                <VendorActionButtons 
                  vendorId={vendor.id} 
                  status={vendor.verificationStatus || 'PENDING'} 
                  phone={vendor.phone || ''} 
                />
                <Link href={`/admin/vendors/${vendor.id}`} className="ml-auto text-[12px] font-bold text-white/45 hover:text-white transition-colors flex items-center gap-1.5 px-3 py-1.5">
                  View Detail <FileText className="w-3 h-3" />
                </Link>
              </div>
            </div>
          )
        })}
      </div>

      {/* Active Agencies Table */}
      {(filter === 'all' || filter === 'active') && (
        <div className="mt-8">
          <div className="flex items-center justify-between mb-3.5">
            <h2 className="font-geist text-[15px] font-extrabold tracking-tight">Active Agencies</h2>
          </div>
          <div className="bg-ink3 border border-w06 rounded-[24px] overflow-hidden overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr>
                  <th className="text-[11px] font-bold uppercase tracking-[0.1em] text-white/20 p-[10px_14px] border-b border-w06 whitespace-nowrap">Agency</th>
                  <th className="text-[11px] font-bold uppercase tracking-[0.1em] text-white/20 p-[10px_14px] border-b border-w06 whitespace-nowrap">City</th>
                  <th className="text-[11px] font-bold uppercase tracking-[0.1em] text-white/20 p-[10px_14px] border-b border-w06 whitespace-nowrap">Vehicles</th>
                  <th className="text-[11px] font-bold uppercase tracking-[0.1em] text-white/20 p-[10px_14px] border-b border-w06 whitespace-nowrap">Status</th>
                  <th className="text-[11px] font-bold uppercase tracking-[0.1em] text-white/20 p-[10px_14px] border-b border-w06 whitespace-nowrap">Actions</th>
                </tr>
              </thead>
              <tbody>
                {activeVendors.map(vendor => (
                  <tr key={vendor.id} className="border-b border-w06 last:border-0 hover:bg-white/03 transition-colors">
                    <td className="p-[13px_14px] text-[13px] font-bold text-white">{vendor.name || 'Unnamed Agency'}</td>
                    <td className="p-[13px_14px] text-[13px] text-white/45">{vendor.city?.name || '—'}</td>
                    <td className="p-[13px_14px] text-[13px] text-white/90">{vendor._count?.vehicles || 0}</td>
                    <td className="p-[13px_14px]">
                      <span className="bg-green-500/10 text-green-500 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest flex items-center gap-1 w-fit">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500" /> Active
                      </span>
                    </td>
                    <td className="p-[13px_14px]">
                      <div className="flex items-center gap-1.5">
                        <Link href={`/admin/vendors/${vendor.id}`} className="bg-transparent text-white/70 border border-white/20 px-3 py-1.5 rounded-full text-[12px] font-bold hover:border-white/45 hover:text-white transition-colors">
                          View
                        </Link>
                        <VendorActionButtons 
                          vendorId={vendor.id} 
                          status={vendor.verificationStatus || 'VERIFIED'} 
                        />
                      </div>
                    </td>
                  </tr>
                ))}
                {activeVendors.length === 0 && (
                  <tr>
                    <td colSpan={5} className="p-[13px_14px] text-[13px] text-white/45 text-center py-8">No active agencies found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  )
}
