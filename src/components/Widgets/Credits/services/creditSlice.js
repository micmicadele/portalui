import { apiSlice } from "@services/ApiSlice";

const credSlice = apiSlice.injectEndpoints({
  tagType: ["creds"],
  endpoints: (build) => ({
    getLeaveCreds: build.query({
      query: (emp_id) => `/availablecreds/${emp_id}`,
      providesTags: ["creds"],
    }),
  }),
});

export const {
  useGetLeaveCredsQuery,
} = credSlice;
