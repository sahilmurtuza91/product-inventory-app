import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://dummyjson.com/auth/" }),
  endpoints: (builder) => ({
    loginUser: builder.mutation({
      query: (userData) => ({
        url: "login",
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: {
          username: userData.username, 
          password: userData.password,
        },
      }),
    }),
  }),
});

export const { useLoginUserMutation } = authApi;
