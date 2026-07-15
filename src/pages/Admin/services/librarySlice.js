import { apiSlice } from "@services/ApiSlice";

const librarySlice = apiSlice.injectEndpoints({
  tagType: ["library"],
  endpoints: (build) => ({
    getCorporateEmail: build.query({
      query: () => `/library/corpemail`,
      providesTags: ["library"],
    }),
    getNonDrivers: build.query({
      query: (id) => `/library/nondrivers`,
      providesTags: ["library"],
    }),
    getAdminEmployee: build.query({
      query: () => `/library/admin/employee`,
      providesTags: ["library"],
    }),
    getDrivers: build.query({
      query: () => `/driver`,
      providesTags: ["library"],
    }),
  }),
});
export const {
  useGetCorporateEmailQuery,
  useGetNonDriversQuery,
  useGetAdminEmployeeQuery,
  useGetDriversQuery,
} = librarySlice;
