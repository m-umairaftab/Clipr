"use client";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/store/app";
import { darkTheme, lightTheme } from "@/theme/stitches.config";

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const mode = useSelector((state: RootState) => state.theme.mode);

  useEffect(() => {
    // Remove both theme classes first
    document.documentElement.classList.remove(lightTheme, darkTheme);

    // Add the appropriate theme class
    const themeClass = mode === "dark" ? darkTheme : lightTheme;
    document.documentElement.classList.add(themeClass);
  }, [mode]);

  return <>{children}</>;
}
