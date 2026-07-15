import { apiSlice } from "@services/ApiSlice";
const cctvSlice = apiSlice.injectEndpoints({
  tagtype: ["cctv"],
  endpoints: (build) => ({
    postCctv: build.mutation({
      query: (post) => ({
        url: `/cctv`,
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["cctv"],
    }),
    getCctv: (id) =>
      build.query({
        url: `/cctv/${id}`,
        providesTags: ["cctv"],
      }),
  }),
});

export const { usePostCctvMutation, useGetCctvQuery } = cctvSlice;
