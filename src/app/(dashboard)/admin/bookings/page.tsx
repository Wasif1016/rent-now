import { getBookings } from '@/lib/data'
import { Check, X, Eye, FileText } from 'lucide-react'
import Link from 'next/link'
import { format } from 'date-fns'

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

type AdminBooking = Awaited<ReturnType<typeof getBookings>>['bookings'][number]

export default async function BookingsPage({ searchParams }: PageProps) {
  const params = await searchParams
  const page = parseInt(params.page as string) || 1
  const filter = (params.filter as string) || 'all'

  // We fetch all to get correct counts for tabs, in a real production app we'd use aggregations
  const { bookings: allBookings } = await getBookings({ page: 1, limit: 1000 })

  const totalBookings = allBookings.length
  const activeBookings = allBookings.filter((b: AdminBooking) => b.status === 'CONFIRMED').length
  const completedBookings = allBookings.filter((b: AdminBooking) => b.status === 'COMPLETED').length
  const cancelledBookings = allBookings.filter((b: AdminBooking) => b.status === 'CANCELLED' || b.status === 'REJECTED').length

  const filteredBookings = allBookings.filter((b: AdminBooking) => {
    if (filter === 'active') return b.status === 'CONFIRMED'
    if (filter === 'completed') return b.status === 'COMPLETED'
    if (filter === 'cancelled') return b.status === 'CANCELLED' || b.status === 'REJECTED'
    if (filter === 'pending') return b.status === 'PENDING'
    return true
  }).slice((page - 1) * 50, page * 50)

  const getTabClass = (currentFilter: string) => {
    return filter === currentFilter
      ? "px-[18px] py-2 rounded-[10px] text-[13px] font-semibold bg-ink2 text-white shadow-[0_1px_8px_rgba(0,0,0,0.3)] transition-all"
      : "px-[18px] py-2 rounded-[10px] text-[13px] font-semibold text-white/45 hover:text-white transition-all"
  }

  const formatPrice = (price: number | null | undefined) => price ? `PKR ${price.toLocaleString()}` : '—'

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-[22px]">
        <div>
          <h1 className="font-geist text-[24px] font-black tracking-tight text-white leading-tight">All Platform Bookings</h1>
          <p className="text-[14px] text-white/45 mt-1">Reviewing 30 days of data</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-ink3 border border-white/10 text-white px-[18px] py-[9px] rounded-full text-[13px] font-bold hover:bg-white/10 transition-all flex items-center gap-1.5">
            Download CSV
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-0.5 bg-ink4 rounded-[18px] p-1 w-fit mb-5">
        <Link href="?filter=all" className={getTabClass('all')}>All ({totalBookings})</Link>
        <Link href="?filter=active" className={getTabClass('active')}>Active ({activeBookings})</Link>
        <Link href="?filter=completed" className={getTabClass('completed')}>Completed ({completedBookings})</Link>
        <Link href="?filter=cancelled" className={getTabClass('cancelled')}>Cancelled ({cancelledBookings})</Link>
      </div>

      {/* Table */}
      <div className="bg-ink3 border border-w06 rounded-[24px] overflow-hidden overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[1000px]">
          <thead>
            <tr>
              <th className="text-[11px] font-bold uppercase tracking-[0.1em] text-white/20 p-[10px_14px] border-b border-w06 whitespace-nowrap">Booking ID</th>
              <th className="text-[11px] font-bold uppercase tracking-[0.1em] text-white/20 p-[10px_14px] border-b border-w06 whitespace-nowrap">Vehicle & Dates</th>
              <th className="text-[11px] font-bold uppercase tracking-[0.1em] text-white/20 p-[10px_14px] border-b border-w06 whitespace-nowrap">Customer</th>
              <th className="text-[11px] font-bold uppercase tracking-[0.1em] text-white/20 p-[10px_14px] border-b border-w06 whitespace-nowrap">Agency</th>
              <th className="text-[11px] font-bold uppercase tracking-[0.1em] text-white/20 p-[10px_14px] border-b border-w06 whitespace-nowrap">Gross Total</th>
              <th className="text-[11px] font-bold uppercase tracking-[0.1em] text-white/20 p-[10px_14px] border-b border-w06 whitespace-nowrap">Platform Cut (8%)</th>
              <th className="text-[11px] font-bold uppercase tracking-[0.1em] text-white/20 p-[10px_14px] border-b border-w06 whitespace-nowrap">Status</th>
              <th className="text-[11px] font-bold uppercase tracking-[0.1em] text-white/20 p-[10px_14px] border-b border-w06 whitespace-nowrap text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredBookings.map((b: AdminBooking) => {
              const platformCut = b.totalAmount ? b.totalAmount * 0.08 : 0;
              const agencyPayout = b.totalAmount ? b.totalAmount - platformCut : 0;

              return (
                <tr key={b.id} className="border-b border-w06 last:border-0 hover:bg-white/03 transition-colors">
                  <td className="p-[13px_14px]">
                    <div className="font-bold text-white text-[13px]">#{b.id.substring(0, 8).toUpperCase()}</div>
                    <span className="text-[11px] text-white/45">{format(new Date(b.createdAt), 'MMM d, h:mm a')}</span>
                  </td>
                  <td className="p-[13px_14px]">
                    <div className="font-bold text-white text-[13px]">{b.vehicle.title}</div>
                    <div className="text-[11px] text-white/45">
                      {format(new Date(b.startDate), 'MMM d')} – {format(new Date(b.endDate), 'MMM d, yyyy')}
                    </div>
                  </td>
                  <td className="p-[13px_14px]">
                    <div className="font-semibold text-white text-[13px]">{b.userName}</div>
                    <div className="text-[11px] text-white/45 truncate max-w-[120px]">{b.userPhone}</div>
                  </td>
                  <td className="p-[13px_14px]">
                    <div className="font-semibold text-white text-[13px]">{b.vendor.name}</div>
                  </td>
                  <td className="p-[13px_14px]">
                    <div className="font-bold text-white text-[13px]">{formatPrice(b.totalAmount)}</div>
                  </td>
                  <td className="p-[13px_14px]">
                    <div className="font-bold text-lime text-[13px]">{formatPrice(platformCut)}</div>
                    <div className="text-[11px] text-white/45">Payout: {formatPrice(agencyPayout)}</div>
                  </td>
                  <td className="p-[13px_14px]">
                    {b.status === 'PENDING' && <span className="bg-amber-500/10 text-amber-500 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest">Pending</span>}
                    {b.status === 'CONFIRMED' && <span className="bg-green-500/10 text-green-500 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest flex items-center gap-1 w-fit"><span className="w-1.5 h-1.5 rounded-full bg-green-500" /> Active</span>}
                    {(b.status === 'REJECTED' || b.status === 'CANCELLED') && <span className="bg-red-500/10 text-red-500 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest">Cancelled</span>}
                    {b.status === 'COMPLETED' && <span className="bg-blue-500/10 text-blue-500 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest">Completed</span>}
                  </td>
                  <td className="p-[13px_14px] text-right xl:min-w-[120px]">
                    <Link href={`/admin/bookings/${b.id}`} className="inline-flex items-center gap-1.5 bg-transparent text-white/70 border border-white/20 px-3 py-1.5 rounded-full text-[12px] font-bold hover:border-white/45 hover:text-white transition-colors whitespace-nowrap">
                      <FileText className="w-3 h-3" /> Invoice
                    </Link>
                  </td>
                </tr>
              )
            })}
            {filteredBookings.length === 0 && (
              <tr>
                <td colSpan={8} className="p-[13px_14px] text-[13px] text-white/45 text-center py-8">No bookings found in this filter.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  )
}
