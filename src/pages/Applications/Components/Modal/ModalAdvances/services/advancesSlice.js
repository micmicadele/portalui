import { apiSlice } from "@services/ApiSlice";

const advancesSlice = apiSlice.injectEndpoints({
  tagType: ["advances"],
  endpoints: (build) => ({
    getAdvances: build.query({
      query: (id) => `/advances/dashboard/${id}`,
      providesTags: ["advances"],
    }),
  }),
});

export const { useGetAdvancesQuery } = advancesSlice;
