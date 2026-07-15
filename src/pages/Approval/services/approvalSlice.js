import { apiSlice } from "@services/ApiSlice";

const approvalSlice = apiSlice.injectEndpoints({
  tagType: ["approval"],
  endpoints: (build) => ({
    getApproverCount: build.query({
      query: (id) => `/approval/count/${id}`,
      providesTags: ["approval"],
    }),
    showNeedApproval: build.query({
      query: (id) => `/approval/showNeed/${id}`,
      providesTags: ["approval"],
    }),
    postApproveCrd: build.mutation({
      query: (post) => ({
        url: "/approval/approveCrd",
        method: "POST",
        body: post,
      }),
      transformResponse: (response) => response,
      invalidatesTags: ["approval"],
    }),
    postApproveLT: build.mutation({
      query: (post) => ({
        url: "/approval/approveLT",
        method: "POST",
        body: post,
      }),
      transformResponse: (response) => response,
      invalidatesTags: ["approval"],
    }),
    postApproveLv: build.mutation({
      query: (post) => ({
        url: "/approval/approveLv",
        method: "POST",
        body: post,
      }),
      transformResponse: (response) => response,
      invalidatesTags: ["approval"],
    }),
    postApproveOBT: build.mutation({
      query: (post) => ({
        url: "/approval/approveOBT",
        method: "POST",
        body: post,
      }),
      transformResponse: (response) => response,
      invalidatesTags: ["approval"],
    }),
    postApproveOBL: build.mutation({
      query: (post) => ({
        url: "/approval/approveOBL",
        method: "POST",
        body: post,
      }),
      transformResponse: (response) => response,
      invalidatesTags: ["approval"],
    }),
    postApproveOt: build.mutation({
      query: (post) => ({
        url: "/approval/approveOt",
        method: "POST",
        body: post,
      }),
      transformResponse: (response) => response,
      invalidatesTags: ["approval"],
    }),
    postApproveUt: build.mutation({
      query: (post) => ({
        url: "/approval/approveUt",
        method: "POST",
        body: post,
      }),
      transformResponse: (response) => response,
      invalidatesTags: ["approval"],
    }),
    postApproveWfh: build.mutation({
      query: (post) => ({
        url: "/approval/approveWfh",
        method: "POST",
        body: post,
      }),
      transformResponse: (response) => response,
      invalidatesTags: ["approval"],
    }),
    postDisapproveCrd: build.mutation({
      query: (post) => ({
        url: "/approval/disapproveCrd",
        method: "POST",
        body: post,
      }),
      transformResponse: (response) => response,
      invalidatesTags: ["approval"],
    }),
    postDisapproveLT: build.mutation({
      query: (post) => ({
        url: "/approval/disapproveLT",
        method: "POST",
        body: post,
      }),
      transformResponse: (response) => response,
      invalidatesTags: ["approval"],
    }),
    postDisapproveLv: build.mutation({
      query: (post) => ({
        url: "/approval/disapproveLv",
        method: "POST",
        body: post,
      }),
      transformResponse: (response) => response,
      invalidatesTags: ["approval"],
    }),
    postDisapproveOBT: build.mutation({
      query: (post) => ({
        url: "/approval/disapproveOBT",
        method: "POST",
        body: post,
      }),
      transformResponse: (response) => response,
      invalidatesTags: ["approval"],
    }),
    postDisapproveOBL: build.mutation({
      query: (post) => ({
        url: "/approval/disapproveOBL",
        method: "POST",
        body: post,
      }),
      transformResponse: (response) => response,
      invalidatesTags: ["approval"],
    }),
    postDisapproveOt: build.mutation({
      query: (post) => ({
        url: "/approval/disapproveOt",
        method: "POST",
        body: post,
      }),
      transformResponse: (response) => response,
      invalidatesTags: ["approval"],
    }),
    postDisapproveUt: build.mutation({
      query: (post) => ({
        url: "/approval/disapproveUt",
        method: "POST",
        body: post,
      }),
      transformResponse: (response) => response,
      invalidatesTags: ["approval"],
    }),
    postDisapproveWfh: build.mutation({
      query: (post) => ({
        url: "/approval/disapproveWfh",
        method: "POST",
        body: post,
      }),
      transformResponse: (response) => response,
      invalidatesTags: ["approval"],
    }),
  }),
});

export const {
  useGetApproverCountQuery,
  useShowNeedApprovalQuery,
  usePostApproveCrdMutation,
  usePostApproveLTMutation,
  usePostApproveLvMutation,
  usePostApproveOBTMutation,
  usePostApproveOBLMutation,
  usePostApproveOtMutation,
  usePostApproveUtMutation,
  usePostApproveWfhMutation,
  usePostDisapproveCrdMutation,
  usePostDisapproveLTMutation,
  usePostDisapproveLvMutation,
  usePostDisapproveOBTMutation,
  usePostDisapproveOBLMutation,
  usePostDisapproveOtMutation,
  usePostDisapproveUtMutation,
  usePostDisapproveWfhMutation,
} = approvalSlice;
