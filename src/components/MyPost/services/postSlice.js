import { apiSlice } from "@services/ApiSlice";

const postSlice = apiSlice.injectEndpoints({
  tagType: ["Post"],
  endpoints: (build) => ({
    getProfileInfo: build.query({
      query: (id) => `/employee_username/${id}`,
      providesTags: ["Post"],
    }),
    getPost: build.query({
      query: () => "/post",
      providesTags: ["Post"],
    }),
    getSingleComment: build.query({
      query: (id) => `/comment/${id}`,
      providesTags: ["Post"],
    }),
    getSinglePost: build.query({
      query: (id) => `/post/${id}`,
      providesTags: ["Post"],
    }),
    getEmployeePost: build.query({
      query: (id) => `/employee_post/${id}`,
      providesTags: ["Post"],
    }),
    addPost: build.mutation({
      query: (post) => ({
        url: "/post",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["Post"],
    }),
    updateUserProfile: build.mutation({
      query: (post) => ({
        url: "/user_profile",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["Post"],
    }),
    getSingleReaction: build.query({
      query: ({ post_id, emp_id }) => `/reaction/${post_id}/${emp_id}`,
      providesTags: ["Post"],
    }),
    addReaction: build.mutation({
      query: (post) => ({
        url: "/reaction",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["Post"],
    }),
    changePassword: build.mutation({
      query: (post) => ({
        url: "/changePassword",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["Post"],
    }),
    deleteReaction: build.mutation({
      query: (id) => ({
        url: `/reaction/${id}`,
        method: "DELETE",
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["Post"],
    }),
    deletePost: build.mutation({
      query: (id) => ({
        url: `/post/${id}`,
        method: "DELETE",
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["Post"],
    }),
    deleteComment: build.mutation({
      query: (id) => ({
        url: `/comment/${id}`,
        method: "DELETE",
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["Post"],
    }),
    addComment: build.mutation({
      query: (post) => ({
        url: "/comment",
        method: "POST",
        body: post,
      }),
      transformResponse: (response, meta, arg) => response,
      invalidatesTags: ["Post"],
    }),
    // updatePost: build.mutation({
    //   query: ({ rsno, ...Post }) => ({
    //     url: `/post/${rsno}`,
    //     method: "PUT",
    //     body: Post,
    //   }),
    //   transformResponse: (response, meta, arg) => response,
    //   invalidatesTags: ["Post"],
    // }),

    // getSingleJobDescription: build.query({
    //   query: (id) => `/jd/${id}`,
    //   transformResponse: (response, meta, arg) =>
    //     response.map((jd) => ({ ...jd, body: jd.body.split(",") })),
    //   providesTags: ["Jd"],
    // }),
  }),
  // overrideExisting: false,
});

export const {
  useGetPostQuery,
  useGetProfileInfoQuery,
  useGetSinglePostQuery,
  useGetSingleCommentQuery,
  useAddPostMutation,
  useChangePasswordMutation,
  useUpdateUserProfileMutation,
  useGetSingleReactionQuery,
  useAddReactionMutation,
  useDeleteReactionMutation,
  useDeletePostMutation,
  useDeleteCommentMutation,
  useAddCommentMutation,
  useGetEmployeePostQuery,
  // useUpdatePostMutation,
  // useGetSingleJobDescriptionQuery,
} = postSlice;
