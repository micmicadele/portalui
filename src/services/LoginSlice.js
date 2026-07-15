import { apiSlice } from "./ApiSlice";

const loginSlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    postLogin: build.mutation({
      query: (post) => ({
        url: "/login",
        method: "POST",
        body: post,
      }),
      transformResponse: (response) => response,
      invalidatesTags: ["login"],
    }),
  }),
});

export const { usePostLoginMutation } = loginSlice;
