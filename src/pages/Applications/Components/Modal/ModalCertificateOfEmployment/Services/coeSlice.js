import { apiSlice } from "@services/ApiSlice";

const coeSlice = apiSlice.injectEndpoints({
  tagType: ["certificate"],
  endpoints: (build) => ({
    getCertificates: build.query({
      query: (emp_id) => `/coe/${emp_id}`,
      providesTags: ["certificate"],
    }),
    postCertificate: build.mutation({
      query: (post) => ({
        url: "/post/coe",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["certificate"],
    }),
  }),
});

export const { useGetCertificatesQuery, usePostCertificateMutation } = coeSlice;
