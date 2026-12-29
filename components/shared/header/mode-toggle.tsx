"use client";
import { useState, useEffect, type MouseEvent } from "react";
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
import { Sun, Moon, SunMoon } from "lucide-react";

export function MobileThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const toggleTheme = (event: MouseEvent<HTMLButtonElement>) => {
    const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
    if (
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setTheme(nextTheme);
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
      flushSync(() => setTheme(nextTheme));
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
      className="relative size-11 bg-muted text-foreground md:hidden"
      onClick={toggleTheme}
    >
      <Moon aria-hidden="true" className="size-5 dark:hidden" />
      <Sun aria-hidden="true" className="hidden size-5 dark:block" />
      <span className="sr-only dark:hidden">Switch to dark mode</span>
      <span className="sr-only hidden dark:block">Switch to light mode</span>
    </Button>
  );
}

const ModeToggle = () => {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            className={"focus-visible:rong-0 focus-visible:ring-offset-0"}
            variant={"ghost"}
          >
            {theme === "system" ? (
              <SunMoon />
            ) : theme === "dark" ? (
              <Moon />
            ) : (
              <Sun />
            )}
          </Button>
        }
      ></DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>Appearance</DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuCheckboxItem
          onClick={() => setTheme("system")}
          checked={theme === "system"}
        >
          System
        </DropdownMenuCheckboxItem>{" "}
        <DropdownMenuCheckboxItem
          onClick={() => setTheme("dark")}
          checked={theme === "dark"}
        >
          dark
        </DropdownMenuCheckboxItem>{" "}
        <DropdownMenuCheckboxItem
          onClick={() => setTheme("light")}
          checked={theme === "light"}
        >
          light
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ModeToggle;
