import Link from "next/link";

const dust = [
  { left: "52%", top: "24%", delay: "0s" },
  { left: "63%", top: "38%", delay: "-2s" },
  { left: "71%", top: "18%", delay: "-4s" },
  { left: "58%", top: "55%", delay: "-6s" },
  { left: "80%", top: "46%", delay: "-1s" },
  { left: "46%", top: "62%", delay: "-5s" },
];

export default function Hero() {
  return (
    <section className="hero flex min-h-[560px] items-center xl:aspect-[2.39/1] xl:min-h-0">
      {/* Scene A: desert (Dusk, Sand, Spice) */}
      <div className="scene-dunes absolute inset-0" aria-hidden="true">
        <div className="hero-sun" />

        <svg
          className="hero-layer"
          style={{ animationDuration: "70s" }}
          viewBox="0 0 1440 600"
          preserveAspectRatio="xMidYMax slice"
        >
          <path
            style={{ fill: "var(--dune-1)" }}
            d="M0 380 C200 330 380 350 560 320 C760 285 900 340 1100 330 C1250 322 1360 300 1440 310 L1440 600 L0 600 Z"
          />
        </svg>

        <svg
          className="hero-layer"
          style={{ animationDuration: "55s", animationDirection: "alternate-reverse" }}
          viewBox="0 0 1440 600"
          preserveAspectRatio="xMidYMax slice"
        >
          <path
            style={{ fill: "var(--dune-2)" }}
            d="M0 450 C180 400 330 470 520 430 C720 385 860 470 1060 440 C1240 415 1340 430 1440 410 L1440 600 L0 600 Z"
          />
          <g style={{ fill: "var(--dune-3)" }} transform="translate(1010 446)">
            <rect x="-1.3" y="-15" width="2.6" height="15" />
            <circle cy="-17.5" r="2" />
          </g>
        </svg>

        <svg
          className="hero-layer"
          style={{ animationDuration: "40s" }}
          viewBox="0 0 1440 600"
          preserveAspectRatio="xMidYMax slice"
        >
          <path
            style={{ fill: "var(--dune-3)" }}
            d="M0 540 C220 500 420 560 640 520 C860 485 1040 555 1240 520 C1330 505 1400 510 1440 500 L1440 600 L0 600 Z"
          />
        </svg>
      </div>

      {/* Scene B: dark cinema (Reel) */}
      <div className="scene-projector absolute inset-0" aria-hidden="true">
        <div className="projector-blur">
          <div className="projector-beam" />
        </div>
        <div className="projector-glow" />

        {dust.map((d, i) => (
          <span
            key={i}
            className="dust"
            style={{ left: d.left, top: d.top, animationDelay: d.delay }}
          />
        ))}

        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1440 600"
          preserveAspectRatio="xMidYMax slice"
        >
          <defs>
            <pattern id="seats-back" width="150" height="110" patternUnits="userSpaceOnUse">
              <path
                style={{ fill: "var(--dune-2)" }}
                d="M22 110 V48 Q22 16 75 16 Q128 16 128 48 V110 Z"
              />
            </pattern>
            <pattern id="seats-front" width="230" height="160" patternUnits="userSpaceOnUse">
              <path
                style={{ fill: "var(--dune-3)" }}
                d="M30 160 V70 Q30 20 115 20 Q200 20 200 70 V160 Z"
              />
            </pattern>
          </defs>
          <rect x="0" y="430" width="1440" height="170" fill="url(#seats-back)" />
          <rect x="0" y="470" width="1440" height="130" fill="url(#seats-front)" />
        </svg>
      </div>

      {/* Text, left-aligned */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 py-20">
        <div className="max-w-xl text-left">
          <p className="mb-6 text-[0.68rem] uppercase tracking-[0.4em] opacity-70">
            A personal film journal
          </p>
          <h1 className="hero-title">
            Movies in
            <br />
            my lifetime
          </h1>
          <p className="mt-6 font-display text-xl italic opacity-90 md:text-2xl">
            Not every movie needs to be a masterpiece. Sometimes, it just needs
            to entertain.
          </p>
          <p className="mt-6 max-w-md text-sm leading-relaxed opacity-75">
            I log every film I watch, rewatches included, and rate each viewing
            by one thing only: how much I enjoyed it. No awards, no rules. This
            is where I keep them.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-6">
            <Link
              href="/films"
              className="border border-current px-7 py-3 text-[0.68rem] uppercase tracking-[0.3em] transition-opacity hover:opacity-70"
            >
              Enter the archive
            </Link>
            <Link
              href="/diary"
              className="text-[0.68rem] uppercase tracking-[0.3em] opacity-70 transition-opacity hover:opacity-100"
            >
              Open the diary
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}