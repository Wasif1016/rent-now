import { Check, Car } from "lucide-react";

interface BookingStep {
  icon: React.ComponentType<{ className?: string }>;
  text: string; number?: number;
}
interface UseCasesAndBookingSectionProps {
  useCases: { title: string; description: string; items: string[]; footerText?: string };
  booking: { title: string; subtitle?: string; description?: string; steps: BookingStep[]; footerText?: string };
  variant?: "icons" | "numbers";
}

export function UseCasesAndBookingSection({ useCases, booking, variant = "icons" }: UseCasesAndBookingSectionProps) {
  return (
    <section className="relative bg-ink2 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid gap-4 lg:grid-cols-2">

          {/* Use Cases */}
          <div className="bg-ink3 border border-white/06 rounded-2xl p-7 lg:p-8 flex flex-col gap-5 hover:border-lime/15 transition-colors">
            <h3 className="text-xl font-black text-white">{useCases.title}</h3>
            <p className="text-sm text-white/50 leading-relaxed">{useCases.description}</p>
            <ul className="flex flex-col gap-2.5">
              {useCases.items.map((item, i) => (
                <li key={i} className="flex gap-3 text-sm text-white/60 leading-relaxed">
                  <Check className="h-4 w-4 text-lime shrink-0 mt-0.5" />{item}
                </li>
              ))}
            </ul>
            {useCases.footerText && (
              <p className="text-sm text-white/40 leading-relaxed pt-4 border-t border-white/06">{useCases.footerText}</p>
            )}
          </div>

          {/* Booking Steps — lime-tinted */}
          <div className="relative bg-ink3 border border-lime/15 rounded-2xl p-7 lg:p-8 flex flex-col gap-5 overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-lime/6 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 flex flex-col gap-5 flex-1">
              {booking.subtitle && (
                <p className="text-[10px] font-bold text-lime uppercase tracking-[0.18em]">{booking.subtitle}</p>
              )}
              <h2 className="text-xl md:text-2xl font-black text-white leading-snug">{booking.title}</h2>
              {booking.description && (
                <p className="text-sm text-white/50 leading-relaxed">{booking.description}</p>
              )}
              <ol className="flex flex-col gap-3 mt-1">
                {booking.steps.map((step, i) => {
                  const Icon = step.icon;
                  const num = step.number ?? i + 1;
                  return (
                    <li key={i} className="flex gap-3 items-start">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-lime/15 border border-lime/25 text-lime text-xs font-black shrink-0 mt-0.5">
                        {variant === "numbers" ? num : <Icon className="h-3.5 w-3.5" />}
                      </span>
                      <span className="flex-1 text-sm text-white/70 leading-relaxed self-center">{step.text}</span>
                    </li>
                  );
                })}
              </ol>
              {booking.footerText && (
                <p className="text-sm text-white/40 leading-relaxed pt-4 border-t border-lime/10 mt-auto">{booking.footerText}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
