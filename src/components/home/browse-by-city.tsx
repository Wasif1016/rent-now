import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getPopularCities } from "@/lib/data";

// City image map — only cities with real photos; others fall back to default
const CITY_IMAGES: Record<string, string> = {
  Lahore: "/cities/lahore.jpg",
  Karachi: "/cities/karachi.jpg",
  Islamabad: "/cities/islamabad.jpg",
  Peshawar: "/cities/peshawar.jpg",
};
const DEFAULT_IMG = "/cities/islamabad.jpg";

const PRIORITY_CITIES = [
  "Lahore", "Karachi", "Islamabad", "Peshawar",
  "Faisalabad", "Multan", "Quetta", "Sialkot",
];

export async function BrowseByCity() {
  const cities = await getPopularCities(8);

  const sorted = [...cities].sort((a, b) => {
    const ai = PRIORITY_CITIES.indexOf(a.name);
    const bi = PRIORITY_CITIES.indexOf(b.name);
    if (ai !== -1 && bi !== -1) return ai - bi;
    if (ai !== -1) return -1;
    if (bi !== -1) return 1;
    return (b._count?.vehicles ?? 0) - (a._count?.vehicles ?? 0);
  });

  const display = sorted.slice(0, 8);

  return (
    <section className="section-coverage bg-ink py-24 lg:py-32">
      <div className="container max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-8">
          <div className="max-w-[480px]">
            <p className="eyebrow text-lime text-[11px] font-bold tracking-[0.14em] uppercase mb-3">Nationwide Coverage</p>
            <h2 className="text-white text-[clamp(28px,3.5vw,44px)] font-black tracking-[-0.04em] leading-[1.1]">
              Find a vehicle in <span className="text-lime">your city.</span>
            </h2>
          </div>
          <Link
            href="/cities"
            className="text-[14px] font-semibold text-w45 hover:text-white transition-colors pb-1 border-b border-w10 hover:border-white mb-1"
          >
            View all 300+ cities →
          </Link>
        </div>

        <div className="city-grid grid grid-cols-2 md:grid-cols-4 gap-3 lg:gap-4">
          {display.map((city) => {
            const img = CITY_IMAGES[city.name] ?? DEFAULT_IMG;
            const count = city._count?.vehicles ?? 0;

            return (
              <Link
                key={city.id}
                href={`/rent-a-car/${city.slug}`}
                className="city-card group relative aspect-[14/17] overflow-hidden rounded-[24px] border border-w06 hover:border-white/20 transition-all duration-300"
              >
                <Image
                  src={img}
                  alt={`Rent a car in ${city.name}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />

                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <h3 className="city-name text-white text-[19px] font-black tracking-[-0.03em] mb-1 group-hover:text-lime transition-colors">
                    {city.name}
                  </h3>
                  <div className="city-count text-w45 text-[11px] font-bold tracking-[0.05em] uppercase">
                    {count}+ Vehicles
                  </div>
                </div>

                <div className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white opacity-0 group-hover:opacity-100 -translate-y-2 group-hover:translate-y-0 transition-all flex items-center justify-center">
                  <ArrowRight className="h-4 w-4 text-ink" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
