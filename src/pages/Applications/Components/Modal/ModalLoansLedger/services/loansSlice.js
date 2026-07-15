import { apiSlice } from "@services/ApiSlice";

const loansSlice = apiSlice.injectEndpoints({
  tagType: ["loans"],
  endpoints: (build) => ({
    getLoans: build.query({
      query: (id) => `/loans/dashboard/${id}`,
      providesTags: ["loans"],
    }),
  }),
});

export const { useGetLoansQuery } = loansSlice;
