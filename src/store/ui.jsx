/* eslint-disable no-param-reassign */
import { createSlice } from "@reduxjs/toolkit";

const getInitialDarkMode = () => {
  return localStorage.getItem("theme") === "dark";
};

const initialUiState = {
  isDarkMode: getInitialDarkMode(),
};

const uiSlice = createSlice({
  name: "ui",
  initialState: initialUiState,
  reducers: {
    toggleDarkMode(state) {
      state.isDarkMode = !state.isDarkMode;

      // persist
      localStorage.setItem("theme", state.isDarkMode ? "dark" : "light");

      // apply Tailwind class
      document.documentElement.classList.toggle("dark", state.isDarkMode);
    },
    setDarkMode(state, action) {
      state.isDarkMode = action.payload;
      document.documentElement.classList.toggle("dark", action.payload);
    },
  },
});

export const uiActions = uiSlice.actions;
export default uiSlice.reducer;
