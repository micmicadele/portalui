import { apiSlice } from "@services/ApiSlice";

const OnboardingSlice = apiSlice.injectEndpoints({
  tagType: ["Onboarding"],
  endpoints: (build) => ({
    getOnBoarding: build.query({
      query: (id) => `/Onboarding/${id}`,
      providesTags: ["Onboarding"],
    }),
    postOnBoarding: build.mutation({
      query: (put) => ({
        url: "/updateOnboarding",
        method: "PUT",
        body: put,
      }),
      transformResponse: (response) => response,
      invalidatesTags: ["Onboarding"],
    }),
  }),
});

export const { useGetOnBoardingQuery, usePostOnBoardingMutation } =
  OnboardingSlice;
