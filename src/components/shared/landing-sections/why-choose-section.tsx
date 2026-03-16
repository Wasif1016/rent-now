import { Check, Car, ShieldCheck } from "lucide-react";

interface WhyChooseSectionProps {
  title: string;
  subtitle?: string;
  trustCard: { title?: string; items: string[]; footerText?: string };
  vehiclesCard: {
    title: string; description: string;
    items: Array<{ icon?: React.ComponentType<{ className?: string }>; label: string } | string>;
    footerText?: string;
  };
}

export function WhyChooseSection({ title, subtitle, trustCard, vehiclesCard }: WhyChooseSectionProps) {
  return (
    <section className="relative bg-ink py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center mb-12 lg:mb-14 max-w-3xl mx-auto">
          <h2 className="text-3xl lg:text-4xl xl:text-[2.6rem] font-black tracking-tight text-white leading-tight mb-4">{title}</h2>
          {subtitle && <p className="text-base lg:text-lg text-white/50 leading-relaxed">{subtitle}</p>}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {/* Trust card */}
          <div className="group bg-ink3 border border-white/06 rounded-2xl p-7 lg:p-8 flex flex-col gap-5 hover:border-lime/20 hover:shadow-[0_4px_32px_rgba(200,255,0,0.06)] transition-all duration-300">
            <div className="w-11 h-11 rounded-xl bg-lime/10 border border-lime/20 flex items-center justify-center shrink-0">
              <ShieldCheck className="h-5 w-5 text-lime" />
            </div>
            {trustCard.title && <h3 className="text-lg font-black text-white">{trustCard.title}</h3>}
            <ul className="flex flex-col gap-3">
              {trustCard.items.map((item, i) => (
                <li key={i} className="flex gap-3 text-sm text-white/60 leading-relaxed">
                  <Check className="h-4 w-4 text-lime shrink-0 mt-0.5" /><span>{item}</span>
                </li>
              ))}
            </ul>
            {trustCard.footerText && (
              <p className="text-sm text-white/40 mt-1 leading-relaxed pt-4 border-t border-white/06">{trustCard.footerText}</p>
            )}
          </div>

          {/* Vehicles card */}
          <div className="group bg-ink3 border border-white/06 rounded-2xl p-7 lg:p-8 flex flex-col gap-5 hover:border-lime/20 hover:shadow-[0_4px_32px_rgba(200,255,0,0.06)] transition-all duration-300">
            <div className="w-11 h-11 rounded-xl bg-lime/10 border border-lime/20 flex items-center justify-center shrink-0">
              <Car className="h-5 w-5 text-lime" />
            </div>
            <div>
              <h3 className="text-lg font-black text-white mb-2">{vehiclesCard.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{vehiclesCard.description}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {vehiclesCard.items.map((item, i) => {
                const isObj = typeof item === "object";
                const Icon = isObj && item.icon ? item.icon : Check;
                const label = isObj ? item.label : item;
                return (
                  <div key={i} className="flex items-center gap-2.5 bg-white/04 border border-white/06 rounded-lg px-3 py-2.5 text-white/60 text-sm">
                    <Icon className="h-4 w-4 text-lime shrink-0" /><span>{label}</span>
                  </div>
                );
              })}
            </div>
            {vehiclesCard.footerText && (
              <p className="text-xs text-white/35 leading-relaxed pt-3 border-t border-white/06">{vehiclesCard.footerText}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
