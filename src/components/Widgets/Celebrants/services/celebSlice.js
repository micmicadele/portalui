import { apiSlice } from "@services/ApiSlice";

const celebSlice = apiSlice.injectEndpoints({
  tagType: ["celebrants"],
  endpoints: (build) => ({
    getCelebrants: build.query({
      query: () => `/celebrations`,
      providesTags: ["celebrants"],
    }),
    postCelebrants: build.mutation({
      query: (post) => ({
        url: `/celebrations`,
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["celebrants"],
    }),
  }),
});

export const { useGetCelebrantsQuery, usePostCelebrantsMutation } = celebSlice;
