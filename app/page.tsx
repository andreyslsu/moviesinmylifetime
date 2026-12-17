import Hero from "@/components/Hero";
import PosterCard from "@/components/PosterCard";
import PosterTile from "@/components/PosterTile";
import SectionHeader from "@/components/SectionHeader";
import Stars from "@/components/Stars";
import Link from "next/link";

// Placeholder data until the database is connected
const watched = [
  { title: "Interstellar", year: 2014, slug: "interstellar-2014", rating: 4.5, rewatch: false },
  { title: "Spirited Away", year: 2001, slug: "spirited-away-2001", rating: 5, rewatch: true },
  { title: "Whiplash", year: 2014, slug: "whiplash-2014", rating: 4, rewatch: false },
  { title: "La La Land", year: 2016, slug: "la-la-land-2016", rating: 4, rewatch: false },
  { title: "Parasite", year: 2019, slug: "parasite-2019", rating: 3.5, rewatch: true },
  { title: "Dune", year: 2021, slug: "dune-2021", rating: 4.5, rewatch: false },
];

const lists = [
  { title: "Movies Sembreak", count: 50, slug: "movies-sembreak" },
  { title: "Watched (2026)", count: 95, slug: "watched-2026" },
  { title: "Watched (2025)", count: 105, slug: "watched-2025" },
];

export default function Home() {
  return (
    <main>
      <Hero />

      <div className="mx-auto max-w-6xl px-5 py-14">
        {/* Just watched: tight poster grid, Letterboxd style */}
        <SectionHeader title="Just watched" href="/diary" />
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {watched.map((m) => (
            <PosterCard
              key={m.slug}
              title={m.title}
              year={m.year}
              href={`/films/${m.slug}`}
              rating={m.rating}
              rewatch={m.rewatch}
            />
          ))}
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_18rem]">
          {/* Main column: reviews */}
          <section>
            <SectionHeader title="Recent reviews" href="/reviews" />
            <ul className="divide-y divide-border">
              {watched.slice(0, 3).map((m) => (
                <li key={m.slug} className="flex gap-4 py-5">
                  <Link href={`/films/${m.slug}`} className="w-16 shrink-0 sm:w-20">
                    <PosterTile title={m.title} />
                  </Link>
                  <div className="min-w-0">
                    <h3 className="font-display text-2xl leading-tight">
                      {m.title}{" "}
                      <span className="text-base text-muted">{m.year}</span>
                    </h3>
                    <Stars rating={m.rating} className="text-sm" />
                    <p className="mt-2 text-sm text-muted">
                      Your review excerpt will appear here once you write one.
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* Sidebar: lists and favorites */}
          <aside className="space-y-12">
            <section>
              <SectionHeader title="Lists" href="/lists" />
              <ul className="divide-y divide-border">
                {lists.map((l) => (
                  <li key={l.slug}>
                    <Link href={`/lists/${l.slug}`} className="group flex items-center gap-4 py-3">
                      <div className="flex w-28 shrink-0 -space-x-9">
                        {[0, 1, 2, 3].map((i) => (
                          <PosterTile key={i} title="" className="w-14 shrink-0 shadow-lg" />
                        ))}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm group-hover:text-accent">{l.title}</p>
                        <p className="label mt-1">{l.count} films</p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <SectionHeader title="Favorite films" href="/films" />
              <div className="grid grid-cols-4 gap-1.5">
                {watched.slice(0, 4).map((m) => (
                  <PosterCard
                    key={m.slug}
                    title={m.title}
                    year={m.year}
                    href={`/films/${m.slug}`}
                  />
                ))}
              </div>
            </section>
          </aside>
        </div>
      </div>

      {/* Stats strip: real numbers come from the database later */}
      <section className="mx-auto max-w-6xl px-5 pb-24">
        <div className="grid grid-cols-3 border-y border-border py-10 text-center">
          {["Films", "Viewings", "Rewatches"].map((k) => (
            <div key={k}>
              <p className="font-display text-4xl font-light md:text-6xl">---</p>
              <p className="label mt-3">{k}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}