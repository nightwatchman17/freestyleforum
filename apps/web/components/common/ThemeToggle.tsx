"use client";

import { useSyncExternalStore } from "react";
import { MonitorIcon, MoonIcon, SunIcon } from "@/components/common/Icons";
import { type Theme, useTheme } from "@/components/common/ThemeProvider";

const options: { value: Theme; label: string; Icon: typeof SunIcon }[] = [
  { value: "light", label: "Light", Icon: SunIcon },
  { value: "dark", label: "Dark", Icon: MoonIcon },
  { value: "system", label: "System", Icon: MonitorIcon },
];

const emptySubscribe = () => () => {};

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  return (
    <div
      role="group"
      aria-label="Theme selector"
      className="inline-flex items-center rounded-lg border border-border bg-subtleBg p-0.5 dark:border-gray-800 dark:bg-darkSurface"
    >
      {options.map(({ value, label, Icon }) => {
        const isActive = mounted && theme === value;
        return (
          <button
            key={value}
            type="button"
            onClick={() => setTheme(value)}
            aria-label={`Switch to ${label} theme`}
            aria-pressed={isActive}
            title={`${label} theme`}
            className={`cursor-pointer rounded-md p-1.5 transition-colors ${
              isActive
                ? "bg-white text-primaryBlue shadow-xs dark:bg-gray-800 dark:text-blue-400"
                : "text-mutedText hover:text-primaryText dark:text-gray-400 dark:hover:text-white"
            }`}
          >
            <Icon className="h-4 w-4" />
          </button>
        );
      })}
    </div>
  );
}
