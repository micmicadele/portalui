import { apiSlice } from "@services/ApiSlice";

const leaveSlice = apiSlice.injectEndpoints({
  tagType: ["scheduledleave"],
  endpoints: (build) => ({
    postInsertLeave: build.mutation({
      query: (post) => ({
        url: `/insert/scheduledleave`,
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["scheduledleave"],
    }),
    postSchedLeave: build.mutation({
      query: (post) => ({
        url: `/all/scheduledleave`,
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["scheduledleave"],
    }),
    postDeleteLeave: build.mutation({
      query: (post) => ({
        url: `/delete/scheduledleave`,
        method: "DELETE",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["scheduledleave"],
    }),
    getTimeID: build.query({
      query: (id) => `/time_id/${id}`,
      providesTags: ["scheduledleave"],
    }),
    patchFinalizeLeave: build.mutation({
      query: (id) => ({
        url: `/finalize/scheduledleave/${id}`,
        method: "PATCH",
        body: id,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["scheduledleave"],
    }),
    patchReschedLeave: build.mutation({
      query: (id) => ({
        url: `/resched/scheduledleave`,
        method: "PATCH",
        body: id,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["scheduledleave"],
    }),
  }),
});

export const {
  usePostInsertLeaveMutation,
  usePostSchedLeaveMutation,
  usePostDeleteLeaveMutation,
  usePatchFinalizeLeaveMutation,
  usePatchReschedLeaveMutation,
  useGetTimeIDQuery,
} = leaveSlice;
