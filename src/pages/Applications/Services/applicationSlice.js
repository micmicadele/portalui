import { apiSlice } from "@services/ApiSlice";

const applicationSlice = apiSlice.injectEndpoints({
  tagType: ["Application"],
  endpoints: (build) => ({
    addWfhApplication: build.mutation({
      query: (post) => ({
        url: "/wfh",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["Application"],
    }),
    extractWfhApplication: build.mutation({
      query: (post) => ({
        url: "/extractWfh",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["Application"],
    }),
    addOtApplication: build.mutation({
      query: (post) => ({
        url: "/ot",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["Application"],
    }),
    extractOtApplication: build.mutation({
      query: (post) => ({
        url: "/extractOt",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["Application"],
    }),
    addUtApplication: build.mutation({
      query: (post) => ({
        url: "/ut",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["Application"],
    }),
    extractUtApplication: build.mutation({
      query: (post) => ({
        url: "/extractUt",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["Application"],
    }),
    addOblApplication: build.mutation({
      query: (post) => ({
        url: "/obl",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["Application"],
    }),
    extractOblApplication: build.mutation({
      query: (post) => ({
        url: "/extractObl",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["Application"],
    }),
    addObApplication: build.mutation({
      query: (post) => ({
        url: "/ob",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["Application"],
    }),
    getObArrival: build.query({
      query: (empid) => `/obArrival/${empid}`,
      providesTags: ["Application"],
    }),
    editObArrival: build.mutation({
      query: (post) => ({
        url: "/obArrival",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["Application"],
    }),
    extractObApplication: build.mutation({
      query: (post) => ({
        url: "/extractOb",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["Application"],
    }),
    addLeaveApplication: build.mutation({
      query: (post) => ({
        url: "/leave",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["Application"],
    }),
    extractLeaveApplication: build.mutation({
      query: (post) => ({
        url: "/extractLeave",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["Application"],
    }),
    approveLeaveApplication: build.mutation({
      query: (post) => ({
        url: "/approval/approveLv",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["Application"],
    }),
    disapproveLeaveApplication: build.mutation({
      query: (post) => ({
        url: "/approval/disapproveLv",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["Application"],
    }),
    addCrdApplication: build.mutation({
      query: (post) => ({
        url: "/crd",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["Application"],
    }),
    extractCrdApplication: build.mutation({
      query: (post) => ({
        url: "/extractCrd",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["Application"],
    }),
    addLTConsiderationApplication: build.mutation({
      query: (post) => ({
        url: "/late-consideration",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["Application"],
    }),
    extractLTConsiderationApplication: build.mutation({
      query: (post) => ({
        url: "/late-consideration/extract",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["Application"],
    }),
    extractSoloCrdApplication: build.query({
      query: (empid, refno) => `/extractCrd/${empid}/${refno}`,
      providesTags: ["Application"],
    }),

    extractPayslip: build.mutation({
      query: (post) => ({
        url: "/payslip",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["Application"],
    }),
  }),
});

export const {
  useAddWfhApplicationMutation,
  useExtractWfhApplicationMutation,
  useAddOtApplicationMutation,
  useExtractOtApplicationMutation,
  useAddUtApplicationMutation,
  useExtractUtApplicationMutation,
  useAddOblApplicationMutation,
  useExtractOblApplicationMutation,
  useAddObApplicationMutation,
  useExtractObApplicationMutation,
  useAddLeaveApplicationMutation,
  useExtractLeaveApplicationMutation,
  useAddCrdApplicationMutation,
  useExtractCrdApplicationMutation,
  useAddLTConsiderationApplicationMutation,
  useExtractLTConsiderationApplicationMutation,
  useExtractSoloCrdApplicationQuery,
  useExtractPayslipMutation,
  useGetObArrivalQuery,
  useEditObArrivalMutation,
} = applicationSlice;
