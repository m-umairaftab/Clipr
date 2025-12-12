import { configureStore } from "@reduxjs/toolkit";
import { languageReducer } from "./slices";

const appStore = configureStore({
  reducer: {
    language: languageReducer,
  },
});

export default appStore;

export type RootState = ReturnType<typeof appStore.getState>;
export type AppDispatch = typeof appStore.dispatch;
