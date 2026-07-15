import { apiSlice } from "@services/ApiSlice";

const messageSlice = apiSlice.injectEndpoints({
  tagType: ["celebrants"],
  endpoints: (build) => ({
    postCelebMessage: build.mutation({
      query: (emp_id) => ({
        url: `/view/celebrations/${emp_id}`,
        method: "POST",
        body: emp_id,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["celebrants"],
    }),
  }),
});
export const { usePostCelebMessageMutation } = messageSlice;
