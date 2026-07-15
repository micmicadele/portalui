import { apiSlice } from "@services/ApiSlice";

const HDuserSlice = apiSlice.injectEndpoints({
  tagType: ["HDUser"],
  endpoints: (build) => ({
    getDepartment: build.query({
      query: (id) => `/employeeDepartment/${id}`,
      providesTags: ["HDUser"],
    }),
    getEmpInfo: build.query({
      query: (id) => `/employee/${id}`,
      providesTags: ["HDUser"],
    }),
    getEmployees: build.query({
      query: () => "/employee",
      providesTags: ["HDUser"],
    }),
    getHelpdeskUser: build.query({
      query: (id) => `/helpdesk/user/${id}`,
      providesTags: ["HDUser"],
    }),
    postAddUser: build.mutation({
      query: (post) => ({
        url: "/helpdesk/adduser",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["Application"],
    }),
    postUpdateUser: build.mutation({
      query: (post) => ({
        url: "/helpdesk/updateuser",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["Application"],
    }),
  }),
});

export const {
  useGetEmployeesQuery,
  useGetEmpInfoQuery,
  useGetDepartmentQuery,
  useGetHelpdeskUserQuery,
  usePostAddUserMutation,
  usePostUpdateUserMutation,
} = HDuserSlice;
