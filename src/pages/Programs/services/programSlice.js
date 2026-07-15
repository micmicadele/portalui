import { apiSlice } from "@services/ApiSlice";

const programSlice = apiSlice.injectEndpoints({
  tagType: ["programs"],
  endpoints: (build) => ({
    getPrograms: build.query({
      query: (empid) => `/programs/${empid}`,
      providesTags: ["programs"],
    }),
    getToken: build.query({
      query: (formdata) => {
        const queryParams = new URLSearchParams(formdata).toString();
        return `/programs/visit/getTokens?${queryParams}`;
      },
      providesTags: ["programs"],
    }),
    addViewCount: build.mutation({
      query: (put) => ({
        url: "/viewadd",
        method: "PUT",
        body: put,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["programs"],
    }),
  }),
});

export const {
  useGetProgramsQuery,
  useLazyGetTokenQuery,
  useAddViewCountMutation,
} = programSlice;
