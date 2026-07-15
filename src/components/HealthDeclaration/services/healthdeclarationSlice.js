import { apiSlice } from "@services/ApiSlice";

const healthdeclationSlice = apiSlice.injectEndpoints({
  tagType: ["health-declaration"],
  endpoints: (build) => ({
    getHealthDeclaration: build.query({
      query: (id) => `/health-declaration/${id}`,
      providesTags: ["health-declaration"],
    }),
    postHealthDeclaration: build.mutation({
      query: (formdata) => ({
        url: "/health-declaration",
        method: "POST",
        body: formdata,
      }),
      transformResponse: (response) => response,
      invalidatesTags: ["health-declaration"],
    }),
  }),
});

export const {
  useGetHealthDeclarationQuery,
  usePostHealthDeclarationMutation,
} = healthdeclationSlice;
