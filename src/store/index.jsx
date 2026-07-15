import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./user";
import uiReducer from "./ui";
import { apiSlice } from "@services/ApiSlice";

const store = configureStore({
  reducer: {
    ui: uiReducer,
    user: userReducer,
    [apiSlice.reducerPath]: apiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),
});

export default store;
