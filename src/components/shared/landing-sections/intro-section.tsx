interface IntroSectionProps {
  heading: string;
  paragraphs: string[];
  variant?: "centered" | "left-aligned";
  showGradient?: boolean;
}

export function IntroSection({ heading, paragraphs, variant = "centered", showGradient = false }: IntroSectionProps) {
  return (
    <section className="relative bg-ink2 py-16 lg:py-24 border-b border-white/06 overflow-hidden">
      {showGradient && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-lime/5 rounded-full blur-[100px] pointer-events-none" />
      )}
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        {variant === "centered" ? (
          <div className="flex flex-col items-center text-center gap-5 max-w-3xl mx-auto">
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-black tracking-tight text-white leading-tight">
              {heading}
            </h2>
            {paragraphs.map((para, i) => (
              <p key={i} className="text-base md:text-lg text-white/55 leading-relaxed">{para}</p>
            ))}
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[3fr,2fr] items-center">
            <div className="space-y-5 flex flex-col items-center text-center lg:items-start lg:text-left">
              <h2 className="text-3xl lg:text-5xl font-black tracking-tight text-white leading-tight">
                {heading}
              </h2>
              {paragraphs.map((para, i) => (
                <p key={i} className="text-base md:text-lg text-white/55 leading-relaxed max-w-xl">{para}</p>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
