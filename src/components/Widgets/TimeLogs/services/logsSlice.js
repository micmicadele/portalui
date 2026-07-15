import { apiSlice } from "@services/ApiSlice";

const logsSlice = apiSlice.injectEndpoints({
  tagType: ["logs"],
  endpoints: (build) => ({
    getTodaysLogs: build.query({
      query: (emp_id) => `/todaylogs/${emp_id}`,
      providesTags: ["logs"],
    }),
    clickToLog: build.mutation({
      query: (post) => ({
        url: "/updateLog",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["logs"],
    }),
  }),
});

export const { useGetTodaysLogsQuery, useClickToLogMutation } = logsSlice;
