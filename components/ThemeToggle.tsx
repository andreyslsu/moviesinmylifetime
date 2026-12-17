"use client";

import { useSyncExternalStore } from "react";

const THEMES = ["reel", "dark", "light", "cinematic"] as const;
type Theme = (typeof THEMES)[number];

const LABELS: Record<Theme, string> = {
    reel: "Reel",
    dark: "Dusk",
    light: "Sand",
    cinematic: "Spice",
};

// Components that want to re-render when the theme changes
const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
    listeners.add(callback);
    return () => {
    listeners.delete(callback);
    };
}

// Read the current theme from the <html> element (set before paint by layout.tsx)
function getSnapshot(): Theme {
    const current = document.documentElement.dataset.theme as Theme | undefined;
    return current && THEMES.includes(current) ? current : "dark";
}

// What the server renders (it can't see the browser's saved theme)
function getServerSnapshot(): Theme {
    return "dark";
}

function applyTheme(next: Theme) {
    document.documentElement.dataset.theme = next;
    try {
        localStorage.setItem("theme", next);
    } catch {
        // Storage can be blocked (private mode); the theme still applies for this visit
    }
    listeners.forEach((notify) => notify());
}

export default function ThemeToggle() {
    const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

      return (
    <div className="flex gap-4">
      {THEMES.map((t) => (
        <button
          key={t}
          onClick={() => applyTheme(t)}
          aria-pressed={theme === t}
          className={`border-b pb-0.5 text-[0.62rem] uppercase tracking-[0.25em] transition-colors ${
            theme === t
              ? "border-accent text-foreground"
              : "border-transparent text-muted hover:text-foreground"
          }`}
        >
          {LABELS[t]}
        </button>
      ))}
    </div>
  );
}