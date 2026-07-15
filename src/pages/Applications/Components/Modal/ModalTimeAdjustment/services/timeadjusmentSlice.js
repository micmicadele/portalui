import { apiSlice } from "@services/ApiSlice";

const timeadjusmentsSlice = apiSlice.injectEndpoints({
  tagType: ["timeadjustments"],
  endpoints: (build) => ({
    postCheckDtr: build.mutation({
      query: (post) => ({
        url: `/checkDtr`,
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["timeadjustments"],
    }),
    postTimeAdjustments: build.mutation({
      query: (post) => ({
        url: `/timeadj`,
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["timeadjustments"],
    }),
  }),
});

export const { usePostCheckDtrMutation, usePostTimeAdjustmentsMutation } =
  timeadjusmentsSlice;
