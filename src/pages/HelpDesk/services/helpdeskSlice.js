import { apiSlice } from "@services/ApiSlice";

const helpdeskSlice = apiSlice.injectEndpoints({
  tagType: ["Helpdesk"],
  endpoints: (build) => ({
    getAllConcerns: build.query({
      query: (id) => `/helpdesk/concerns/${id}`,
      providesTags: ["Helpdesk"],
    }),
    getConcerns: build.query({
      query: (id) => `/concerns/${id}`,
      providesTags: ["Helpdesk"],
    }),
    getHelpdeskAdmin: build.query({
      query: (id) => `/helpdesk/admin/${id}`,
      providesTags: ["Helpdesk"],
    }),
    getForwardedTo: build.query({
      query: () => `/helpdesk/forward`,
      providesTags: ["Helpdesk"],
    }),
    getUsers: build.query({
      query: () => "/helpdesk",
      providesTags: ["Helpdesk"],
    }),
    getMyConcerns: build.query({
      query: (id) => `/myConcerns/${id}`,
      providesTags: ["Helpdesk"],
    }),
    postConcern: build.mutation({
      query: (post) => ({
        url: "/concerns/save",
        method: "POST",
        body: post,
      }),
      transformResponse: (response) => response,
      invalidatesTags: ["Helpdesk"],
    }),
    postSingleConcern: build.mutation({
      query: (post) => ({
        url: "/singleConcern",
        method: "POST",
        body: post,
      }),
      transformResponse: (response) => response,
      invalidatesTags: ["Helpdesk"],
    }),
    postConcernConvo: build.mutation({
      query: (post) => ({
        url: "/concernConvo",
        method: "POST",
        body: post,
      }),
      transformResponse: (response) => response,
      invalidatesTags: ["Helpdesk"],
    }),
    postConvo: build.mutation({
      query: (post) => ({
        url: "/convoSave",
        method: "POST",
        body: post,
      }),
      transformResponse: (response) => response,
      invalidatesTags: ["Helpdesk"],
    }),
    postAcceptConcern: build.mutation({
      query: (post) => ({
        url: "/acceptConcern",
        method: "POST",
        body: post,
      }),
      transformResponse: (response) => response,
      invalidatesTags: ["Helpdesk"],
    }),
    postViewConcern: build.mutation({
      query: (post) => ({
        url: "/concern/viewed",
        method: "POST",
        body: post,
      }),
      transformResponse: (response) => response,
      invalidatesTags: ["Helpdesk"],
    }),
    postRecommendConcern: build.mutation({
      query: (post) => ({
        url: "/recommendConcern",
        method: "POST",
        body: post,
      }),
      transformResponse: (response) => response,
      invalidatesTags: ["Helpdesk"],
    }),
    showConcerns: build.mutation({
      query: (post) => ({
        url: "/concerns/all",
        method: "POST",
        body: post,
      }),
      transformResponse: (response) => response,
      invalidatesTags: ["Helpdesk"],
    }),
    updateForwardConcern: build.mutation({
      query: (put) => ({
        url: "/forwardConcern",
        method: "PUT",
        body: put,
      }),
      transformResponse: (response) => response,
      invalidatesTags: ["Helpdesk"],
    }),
    updateCheckingConcern: build.mutation({
      query: (put) => ({
        url: "/checkingConcern",
        method: "PUT",
        body: put,
      }),
      transformResponse: (response) => response,
      invalidatesTags: ["Helpdesk"],
    }),
    updateDoneConcern: build.mutation({
      query: (post) => ({
        url: "/doneConcern",
        method: "POST",
        body: post,
      }),
      transformResponse: (response) => response,
      invalidatesTags: ["Helpdesk"],
    }),
    updateRateConcern: build.mutation({
      query: (post) => ({
        url: "/rateConcern",
        method: "POST",
        body: post,
      }),
      transformResponse: (response) => response,
      invalidatesTags: ["Helpdesk"],
    }),
    deleteConcern: build.mutation({
      query: (post) => ({
        url: "/deleteConcern",
        method: "POST",
        body: post,
      }),
      transformResponse: (response) => response,
      invalidatesTags: ["Helpdesk"],
    }),
  }),
});

export const {
  useGetAllConcernsQuery,
  useGetConcernsQuery,
  useGetHelpdeskAdminQuery,
  useGetForwardedToQuery,
  useGetUsersQuery,
  useGetMyConcernsQuery,
  useDeleteConcernMutation,
  usePostConcernMutation,
  usePostSingleConcernMutation,
  usePostConcernConvoMutation,
  usePostConvoMutation,
  usePostAcceptConcernMutation,
  usePostRecommendConcernMutation,
  usePostViewConcernMutation,
  useShowConcernsMutation,
  useUpdateForwardConcernMutation,
  useUpdateCheckingConcernMutation,
  useUpdateDoneConcernMutation,
  useUpdateRateConcernMutation,
} = helpdeskSlice;
