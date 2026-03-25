import { SearchWidget } from "@/components/SearchWidget";

export function Hero() {
  return (
    <section className="relative flex min-h-[85vh] flex-col items-center justify-center overflow-hidden bg-sky-dark pt-16">
      {/* Background Gradient — simulates a premium sky / Istanbul panorama */}
      <div className="absolute inset-0">
        {/* Base deep gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a1628] via-[#0f2847] to-[#1a1020]" />
        {/* Red accent glow bottom-right */}
        <div className="absolute bottom-0 right-0 h-1/2 w-2/3 bg-gradient-to-tl from-sky-red/20 via-transparent to-transparent" />
        {/* Light horizon line */}
        <div className="absolute bottom-[30%] left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        {/* Subtle radial glow for depth */}
        <div className="absolute left-1/2 top-1/3 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-b from-sky-red/8 to-transparent blur-3xl" />
        {/* Decorative dots pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex w-full max-w-7xl flex-col items-center gap-10 px-4 py-20 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center">
          <p className="mb-4 inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white/70 backdrop-blur-sm">
            Premium Travel Experience
          </p>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Fly Beyond{" "}
            <span className="bg-gradient-to-r from-white via-red-200 to-sky-red bg-clip-text text-transparent">
              Limits
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">
            Experience world-class comfort across 300+ destinations. Book with
            Sky-Pass and turn every journey into an unforgettable adventure.
          </p>
        </div>

        {/* Search Widget */}
        <SearchWidget />
      </div>

      {/* Bottom fade into page content */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
