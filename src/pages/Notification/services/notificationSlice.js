import { apiSlice } from "@services/ApiSlice";

const notificationSlice = apiSlice.injectEndpoints({
  tagType: ["Wfh", "Ot", "Ut", "Obl", "Leave"],
  endpoints: (build) => ({
    getWfhApproval: build.query({
      query: (id) => `/wfhApproval/${id}`,
      providesTags: ["Wfh"],
    }),
    addWfhApproval: build.mutation({
      query: (post) => ({
        url: "/postWfhApproval",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["Wfh"],
    }),
    getOtApproval: build.query({
      query: (id) => `/otApproval/${id}`,
      providesTags: ["Ot"],
    }),
    addOtApproval: build.mutation({
      query: (post) => ({
        url: "/postOtApproval",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["Ot"],
    }),
    getUtApproval: build.query({
      query: (id) => `/utApproval/${id}`,
      providesTags: ["Ut"],
    }),
    addUtApproval: build.mutation({
      query: (post) => ({
        url: "/postUtApproval",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["Ut"],
    }),
    getOblApproval: build.query({
      query: (id) => `/oblApproval/${id}`,
      providesTags: ["Obl"],
    }),
    addOblApproval: build.mutation({
      query: (post) => ({
        url: "/postOblApproval",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["Obl"],
    }),
    getObApproval: build.query({
      query: (id) => `/obApproval/${id}`,
      providesTags: ["Obl"],
    }),
    addObApproval: build.mutation({
      query: (post) => ({
        url: "/postObApproval",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["Obl"],
    }),
    getLeaveApproval: build.query({
      query: (id) => `/leaveApproval/${id}`,
      providesTags: ["Leave"],
    }),
    addLeaveApproval: build.mutation({
      query: (post) => ({
        url: "/postLeaveApproval",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["Leave"],
    }),
    getApprovalNotification: build.query({
      query: (id) => `/notification/approval/${id}`,
      providesTags: ["Notification"],
    }),
    getNotification: build.query({
      query: (id) => `/notification/all/${id}`,
      providesTags: ["Notification"],
    }),
    getHelpdeskNotification: build.query({
      query: (id) => `/notification/helpdesk/${id}`,
      providesTags: ["Notification"],
    }),
    getEternaNotification: build.query({
      query: (id) => `/eterna/notification/count/${id}`,
      providesTags: ["EternaNotification"],
    }),
  }),
});

export const {
  useGetWfhApprovalQuery,
  useAddWfhApprovalMutation,
  useGetOtApprovalQuery,
  useAddOtApprovalMutation,
  useGetUtApprovalQuery,
  useAddUtApprovalMutation,
  useGetOblApprovalQuery,
  useAddOblApprovalMutation,
  useGetObApprovalQuery,
  useAddObApprovalMutation,
  useGetLeaveApprovalQuery,
  useAddLeaveApprovalMutation,
  useGetApprovalNotificationQuery,
  useGetNotificationQuery,
  useGetHelpdeskNotificationQuery,
  useGetEternaNotificationQuery,
} = notificationSlice;
