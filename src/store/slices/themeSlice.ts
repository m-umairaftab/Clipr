import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// helper function to safely access localStorage
const getSavedTheme = (): "light" | "dark" => {
  // check if we're in the browser
  if (typeof window !== "undefined") {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") {
      return saved;
    }
  }
  return "light"; // Default theme
};

interface ThemeState {
  mode: "light" | "dark";
}

const initialState: ThemeState = {
  mode: getSavedTheme(),
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === "light" ? "dark" : "light";

      // Save to localStorage (only runs in browser)
      if (typeof window !== "undefined") {
        localStorage.setItem("theme", state.mode);
      }
    },

    setTheme: (state, action: PayloadAction<"light" | "dark">) => {
      state.mode = action.payload;

      // Save to localStorage (only runs in browser)
      if (typeof window !== "undefined") {
        localStorage.setItem("theme", action.payload);
      }
    },
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export default themeSlice.reducer;
