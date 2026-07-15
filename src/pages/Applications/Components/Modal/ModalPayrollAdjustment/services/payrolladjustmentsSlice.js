import { apiSlice } from "@services/ApiSlice";

const payrolladjustmentsSlice = apiSlice.injectEndpoints({
  tagType: ["PayrollAdjustments"],
  endpoints: (build) => ({
    getPayrollDetails: build.query({
      query: (id) => `/payroll/adjustment/${id}`,
      providesTags: ["PayrollAdjustments"],
    }),
    getAdjustmentsType: build.query({
      query: () => `/type/adjustment`,
      providesTags: ["PayrollAdjustments"],
    }),
    getOverTimeType: build.query({
      query: () => `/otType`,
      providesTags: ["PayrollAdjustments"],
    }),
    getApprover: build.query({
      query: (EmpID) => `/approver/${EmpID}`,
      providesTags: ["PayrollAdjustments"],
    }),
    getPayroll: build.query({
      query: (EmpID) => `/payroll/${EmpID}`,
      providesTags: ["PayrollAdjustments"],
    }),
    checkPayrollAdjustments: build.mutation({
      query: (post) => ({
        url: "/checkAdjustment",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["PayrollAdjustments"],
    }),
    savePayrollAdjustments: build.mutation({
      query: (post) => ({
        url: "/adjustmentpayroll/save",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["PayrollAdjustments"],
    }),
  }),
});

export const {
  useGetPayrollDetailsQuery,
  useGetPayrollQuery,
  useGetAdjustmentsTypeQuery,
  useGetOverTimeTypeQuery,
  useGetApproverQuery,
  useCheckPayrollAdjustmentsMutation,
  useSavePayrollAdjustmentsMutation,
} = payrolladjustmentsSlice;
