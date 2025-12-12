"use client";
import { globalStyles } from "@/theme";
import HomeView from "@/views/Home/Home";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);

  globalStyles();
  
  //this is for preventing hydration mismatch when we relaod the page...
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null; // I will show a loader here ...
  }

  return <HomeView />;
}
