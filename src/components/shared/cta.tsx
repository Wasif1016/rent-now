import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CTA({
  vehicleBrand, vehicleModel, city, modelSlug, citySlug,
}: {
  vehicleBrand?: string; vehicleModel?: string;
  city?: string; modelSlug?: string; citySlug?: string;
}) {
  const vehicleText = [vehicleBrand, vehicleModel].filter(Boolean).join(" ");
  let heading: React.ReactNode;
  if (vehicleText && city) heading = <>{vehicleText} in {city}?</>;
  else if (vehicleText) heading = <>Ready to book<br />{vehicleText}?</>;
  else if (city) heading = <>Book your ride in<br /><span className="text-lime">{city}</span></>;
  else heading = <>Browse Vehicles<br /><span className="text-lime">Across Pakistan</span></>;

  const description = city
    ? `Compare verified rental vendors in ${city} and confirm your booking in minutes.`
    : "Compare verified rental vendors across Pakistan and confirm your booking in minutes.";

  const qp: string[] = [];
  if (modelSlug) qp.push(`model=${encodeURIComponent(modelSlug)}`);
  if (citySlug)  qp.push(`city=${encodeURIComponent(citySlug)}`);
  const href = `/view-all-vehicles${qp.length ? `?${qp.join("&")}` : ""}`;

  return (
    <section className="relative bg-ink2 py-20 lg:py-28 overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[300px] bg-lime/8 rounded-full blur-[120px]" />
      </div>
      <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight mb-5">
          {heading}
        </h2>
        <p className="text-base text-white/55 mb-10 max-w-xl mx-auto leading-relaxed">{description}</p>
        <Link href={href}
          className="inline-flex items-center gap-2 bg-lime text-ink font-black px-8 py-4 rounded-full text-sm hover:bg-lime/90 active:scale-95 transition-all shadow-[0_0_32px_rgba(200,255,0,0.3)] hover:shadow-[0_0_48px_rgba(200,255,0,0.4)]">
          View Available Vehicles <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
