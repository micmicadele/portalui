import { apiSlice } from "@services/ApiSlice";

const ConcernSlice = apiSlice.injectEndpoints({
  tagType: ["Concern"],
  endpoints: (build) => ({
    getConcern: build.query({
      query: (id) => `/Concern/${id}`,
      providesTags: ["Concern"],
    }),
  }),
});

export const { useGetConcernMutation } = ConcernSlice;
