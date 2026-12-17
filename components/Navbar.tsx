import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "/films", label: "Films" },
  { href: "/diary", label: "Diary" },
  { href: "/reviews", label: "Reviews" },
  { href: "/watchlist", label: "Watchlist" },
  { href: "/lists", label: "Lists" },
  { href: "/stats", label: "Stats" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 h-14 border-b border-border/60 bg-background/70 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-6 px-5">
        <Link href="/" className="text-[0.7rem] font-light uppercase tracking-[0.4em]">
          MIML
        </Link>

        <nav className="hidden gap-7 lg:flex" aria-label="Main">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-[0.64rem] uppercase tracking-[0.3em] text-muted transition-colors hover:text-foreground"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>

          {/* Mobile menu: native <details>, no JavaScript needed */}
          <details className="relative lg:hidden">
            <summary className="cursor-pointer list-none text-[0.64rem] uppercase tracking-[0.3em]">
              Menu
            </summary>
            <div className="absolute right-0 mt-4 w-48 border border-border bg-surface p-4">
              <nav className="flex flex-col gap-3" aria-label="Mobile">
                {links.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="text-[0.64rem] uppercase tracking-[0.3em] text-muted hover:text-foreground"
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-4 border-t border-border pt-4 sm:hidden">
                <ThemeToggle />
              </div>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}