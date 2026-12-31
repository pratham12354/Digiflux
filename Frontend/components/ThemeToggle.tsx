"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon, Monitor } from "lucide-react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button
        type="button"
        disabled
        aria-label="Change theme"
        className="flex size-9 items-center justify-center rounded-md border border-border"
      >
        <Monitor className="size-4" />
      </button>
    );
  }

  const Icon =
    theme === "light" ? Sun :
    theme === "dark" ? Moon :
    Monitor;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() =>
          setTheme(theme === "dark" ? "light" : "dark")
        }
        aria-label="Toggle theme"
        title={`Current theme: ${theme}`}
        className="flex size-9 items-center justify-center rounded-md border border-border bg-background text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
      >
        <Icon className="size-4" />
      </button>
    </div>
  );
}