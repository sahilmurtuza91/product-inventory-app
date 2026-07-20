import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const orderApi = createApi({
  reducerPath: "orderApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://dummyjson.com/carts" }),
  endpoints: (builder) => ({
    getOrders: builder.query({
        query: (params)=>{
            const limit = params?.limit || 10;
            const skip = params?.skip || 0;
            return `?limit=${limit}&skip=${skip}`;
        }
    }),

    getOrderById: builder.query({
        query: (id) => `/${id}`,
    })
  }),
});

export const { useGetOrdersQuery, useGetOrderByIdQuery } = orderApi;
