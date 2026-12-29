"use client";
import { useState, useEffect, useRef } from "react";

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
  const [isAnimating, setIsAnimating] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  const toggleTheme = () => {
    const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
    setIsAnimating(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setIsAnimating(false), 600);
    const startViewTransition = (
      document as Document & {
        startViewTransition?: (callback: () => void) => void;
      }
    ).startViewTransition;

    if (startViewTransition) {
      startViewTransition(() => setTheme(nextTheme));
    } else {
      setTheme(nextTheme);
    }
  };

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className="relative size-11 bg-muted text-foreground md:hidden"
      onClick={toggleTheme}
      data-animating={isAnimating}
    >
      <span
        aria-hidden="true"
        className="relative grid size-6 place-items-center"
      >
        <Moon className="size-5 transition-transform duration-300 dark:rotate-90 dark:scale-0" />
        <Sun className="absolute size-5 scale-0 transition-transform duration-300 dark:rotate-90 dark:scale-100" />
        <span
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 dark:opacity-100"
          data-theme-rays
        />
      </span>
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
