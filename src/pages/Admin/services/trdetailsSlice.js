import { apiSlice } from "@services/ApiSlice";

const trdetailsSlice = apiSlice.injectEndpoints({
  tagType: ["trdetails"],
  endpoints: (build) => ({
    getTrDetails: build.query({
      query: () => `/trdetails`,
      providesTags: ["trdetails"],
    }),
    getRequestForPrint: build.query({
      query: (id) => `/trdetails/${id}`,
      providesTags: ["trdetails"],
    }),
    getUserBranch: build.query({
      query: (id) => `/branch/${id}`,
      providesTags: ["trdetails"],
    }),
    getBranch: build.query({
      query: () => `/branch`,
      providesTags: ["trdetails"],
    }),
    getDepartment: build.query({
      query: () => `/department`,
      providesTags: ["trdetails"],
    }),
    postVRequest: build.mutation({
      query: (post) => ({
        url: `/postVehicleRequest`,
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["trdetails"],
    }),
  }),
});

export const {
  useGetTrDetailsQuery,
  useGetRequestForPrintQuery,
  useGetBranchQuery,
  useGetUserBranchQuery,
  useGetDepartmentQuery,
  usePostVRequestMutation,
} = trdetailsSlice;
