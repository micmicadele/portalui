import { apiSlice } from "@services/ApiSlice";

const emaildirectorySlice = apiSlice.injectEndpoints({
  tagType: ["corp-email"],
  endpoints: (build) => ({
    getEmailDirectory: build.query({
      query: () => `/corp-email`,
      providesTags: ["corp-email"],
    }),
  }),
});

export const { useGetEmailDirectoryQuery } = emaildirectorySlice;
