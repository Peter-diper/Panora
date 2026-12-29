"use client";
import { useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";

import { useTheme } from "next-themes";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuCheckboxItem,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { ChevronDown, Sun, Moon, Sparkle, SunMoon } from "lucide-react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [burst, setBurst] = useState<"sun" | "moon" | null>(null);

  const toggleTheme = (event: MouseEvent<HTMLButtonElement>) => {
    const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setBurst(null);
      setTheme(nextTheme);
      return;
    }

    const applyTheme = () => {
      setBurst(nextTheme === "dark" ? "moon" : "sun");
      setTheme(nextTheme);
    };
    if (!document.startViewTransition) {
      applyTheme();
      return;
    }

    const root = document.documentElement;
    const { left, top, width, height } =
      event.currentTarget.getBoundingClientRect();
    root.style.setProperty(
      "--theme-center",
      `${left + width / 2}px ${top + height / 2}px`,
    );
    root.dataset.themeReveal = nextTheme;
    const transition = document.startViewTransition(() => {
      flushSync(applyTheme);
    });
    transition.finished.finally(() => {
      if (root.dataset.themeReveal !== nextTheme) return;
      delete root.dataset.themeReveal;
      root.style.removeProperty("--theme-center");
    });
  };

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className="relative size-11 bg-muted text-foreground"
      onClick={toggleTheme}
    >
      {burst && (
        <span
          key={burst}
          aria-hidden="true"
          className="theme-burst absolute grid size-9 place-items-center motion-reduce:hidden"
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget) setBurst(null);
          }}
        >
          {burst === "moon" ? (
            <>
              <Moon className="size-5" />
              <span className="theme-stars absolute inset-0">
                <Sparkle className="absolute top-0 right-1 size-2 fill-current" />
                <Sparkle className="absolute top-2 left-0 size-1.5 fill-current" />
                <Sparkle className="absolute bottom-1 right-0 size-1.5 fill-current" />
              </span>
            </>
          ) : (
            <Sun className="size-5 overflow-visible" />
          )}
        </span>
      )}
      <span key={`icon-${burst}`} aria-hidden="true" className="theme-icon">
        <Moon className="size-5 dark:hidden" />
        <Sun className="hidden size-5 dark:block" />
      </span>
      <span className="sr-only dark:hidden">Switch to dark mode</span>
      <span className="sr-only hidden dark:block">Switch to light mode</span>
    </Button>
  );
}

export function AppearanceMenu() {
  const { theme, setTheme } = useTheme();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex w-full items-center gap-3 px-5 py-4 hover:bg-muted sm:px-7">
        <SunMoon aria-hidden="true" size={19} />
        Appearance
        <ChevronDown aria-hidden="true" className="ml-auto size-4 text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>Appearance</DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuCheckboxItem
          onClick={() => setTheme("system")}
          checked={theme === "system"}
        >
          System
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          onClick={() => setTheme("dark")}
          checked={theme === "dark"}
        >
          Dark
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          onClick={() => setTheme("light")}
          checked={theme === "light"}
        >
          Light
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
