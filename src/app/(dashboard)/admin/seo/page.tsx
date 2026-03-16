import { Save, RefreshCw, AlertCircle } from "lucide-react";

export default function SeoAdminPage() {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-[22px]">
                <div>
                    <h1 className="font-geist text-[24px] font-black tracking-tight text-white leading-tight">SEO & Meta Configuration</h1>
                    <p className="text-[14px] text-white/45 mt-1">Manage global search visibility, schemas, and sitemaps</p>
                </div>
                <button className="bg-lime text-ink px-[18px] py-[9px] rounded-full text-[13px] font-bold hover:bg-[#d4ff1a] transition-all flex items-center gap-1.5 shadow-[0_4px_14px_rgba(200,255,0,0.15)]">
                    <Save className="h-4 w-4" /> Save Global Settings
                </button>
            </div>

            <div className="bg-red-500/10 border border-red-500/25 rounded-[24px] p-5 mb-6 flex flex-col md:flex-row md:items-center gap-4 hidden">
                {/* Hidden warning intentionally left for UI demonstration if needed */}
                <AlertCircle className="text-red-500 h-6 w-6 shrink-0" />
                <div>
                    <h3 className="text-[14px] font-bold text-red-500">Indexing Issues Detected</h3>
                    <p className="text-[13px] text-white/70">Googlebot failed to crawl 3 city pages over the last 48 hours.</p>
                </div>
            </div>

            {/* Main Settings Form */}
            <div className="bg-ink3 border border-w06 rounded-[24px] overflow-hidden">

                {/* Global Meta */}
                <div className="p-6 md:p-8 border-b border-w06">
                    <h2 className="font-geist text-[18px] font-extrabold tracking-tight mb-5">Global Default Meta</h2>
                    <div className="space-y-4">
                        <div>
                            <label className="text-[12px] font-bold text-white/45 uppercase tracking-[0.08em] block mb-2">Default Title Template</label>
                            <input type="text" defaultValue="RentNowPK — Premium Car Rental in %CITY%" className="w-full bg-ink4 border border-white/10 text-white px-4 py-3 rounded-xl font-geist text-[14px] outline-none hover:border-white/20 focus:border-lime transition-colors" />
                        </div>
                        <div>
                            <label className="text-[12px] font-bold text-white/45 uppercase tracking-[0.08em] block mb-2">Default Meta Description</label>
                            <textarea rows={3} defaultValue="Book luxury and economy cars across Pakistan with RentNowPK. Instant confirmation, transparent pricing." className="w-full bg-ink4 border border-white/10 text-white px-4 py-3 rounded-xl font-geist text-[14px] outline-none hover:border-white/20 focus:border-lime transition-colors resize-none"></textarea>
                        </div>
                    </div>
                </div>

                {/* Structured Data Models */}
                <div className="p-6 md:p-8 border-b border-w06">
                    <div className="flex items-center justify-between mb-5">
                        <h2 className="font-geist text-[18px] font-extrabold tracking-tight">Schema.org Injection</h2>
                        <span className="bg-green-500/10 text-green-500 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-green-500" /> Active</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-ink4 border border-white/06 rounded-xl p-4 relative group hover:border-white/20 transition-all cursor-pointer">
                            <div className="flex items-center justify-between mb-2">
                                <span className="font-bold text-[14px] text-white">CarRentalBusiness</span>
                                <div className="w-8 h-4 bg-lime/20 rounded-full flex items-center p-0.5"><div className="w-3 h-3 bg-lime rounded-full translate-x-4"></div></div>
                            </div>
                            <p className="text-[12px] text-white/45">Injected on Home & City landing pages.</p>
                        </div>
                        <div className="bg-ink4 border border-white/06 rounded-xl p-4 relative group hover:border-white/20 transition-all cursor-pointer">
                            <div className="flex items-center justify-between mb-2">
                                <span className="font-bold text-[14px] text-white">Product (Vehicle)</span>
                                <div className="w-8 h-4 bg-lime/20 rounded-full flex items-center p-0.5"><div className="w-3 h-3 bg-lime rounded-full translate-x-4"></div></div>
                            </div>
                            <p className="text-[12px] text-white/45">Injected on single Vehicle Detail pages.</p>
                        </div>
                    </div>
                </div>

                {/* Sitemap & Robots */}
                <div className="p-6 md:p-8">
                    <h2 className="font-geist text-[18px] font-extrabold tracking-tight mb-5">Sitemap Generation</h2>
                    <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between bg-ink4 border border-white/06 rounded-xl p-5">
                        <div>
                            <p className="text-[14px] font-bold text-white mb-1">sitemap.xml</p>
                            <p className="text-[12px] text-white/45">Last generated: 14 hours ago (4,180 URLs mapped)</p>
                        </div>
                        <div className="flex gap-2 w-full md:w-auto mt-2 md:mt-0">
                            <button className="flex-1 bg-white/05 border border-white/10 px-4 py-2 rounded-lg text-[13px] font-bold text-white hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                                <RefreshCw className="w-3.5 h-3.5" /> Force Rebuild
                            </button>
                            <a href="/sitemap.xml" target="_blank" className="bg-transparent text-lime border border-lime/30 px-4 py-2 rounded-lg text-[13px] font-bold hover:bg-lime/10 transition-colors flex items-center">
                                View XML
                            </a>
                        </div>
                    </div>

                    <div className="mt-5 border-t border-w06 pt-5">
                        <label className="text-[12px] font-bold text-white/45 uppercase tracking-[0.08em] block mb-2">Robots.txt Overrides</label>
                        <textarea rows={4} defaultValue="User-agent: *&#10;Allow: /&#10;Disallow: /admin/&#10;Disallow: /api/&#10;Disallow: /auth/" className="w-full bg-ink4 border border-white/10 text-white/70 font-mono px-4 py-3 rounded-xl text-[13px] outline-none hover:border-white/20 focus:border-lime transition-colors resize-y leading-relaxed"></textarea>
                    </div>
                </div>

            </div>

        </div>
    )
}
