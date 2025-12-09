import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "../store/slices/themeSlice";

const appStore = configureStore({
  reducer: {
    theme: themeReducer,
  },
});

export default appStore;

export type RootState = ReturnType<typeof appStore.getState>;
export type AppDispatch = typeof appStore.dispatch;