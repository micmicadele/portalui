import { apiSlice } from "@services/ApiSlice";

const NewUser = apiSlice.injectEndpoints({
  tagType: ["user"],
  endpoints: (build) => ({
    getCelebrants: build.query({
      query: (emp_id) => `/banner/${emp_id}`,
      providesTags: ["user"],
    }),
  }),
});

export const { useGetNewUserQuery } = NewUser;
