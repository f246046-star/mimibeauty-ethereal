import { useEffect, type ReactNode } from "react";

// Dark-only luxury theme — locked. Provider kept for API compatibility.
export function ThemeProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    document.documentElement.classList.add("dark");
    document.documentElement.style.colorScheme = "dark";
  }, []);
  return <>{children}</>;
}

export const useTheme = () => ({ theme: "dark" as const, toggle: () => {} });
