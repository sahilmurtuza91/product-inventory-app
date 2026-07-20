import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const productApi = createApi({
    reducerPath: 'productApi',
    baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com/products'}),

    tagTypes: ["product"],
    endpoints: (builder) => ({
        getProducts: builder.query({
            query: (params) => {
                const limit = params?.limit || 100;
                const skip = params?.skip || 0;
                const search = params?.search || "";
                const category = params?.category || "";

                if(search){
                    return `/search?q=${search}&limit=${limit}&skip=${skip}`;
                }
                if(category){
                    return `/category/${category}?limit=${limit}&skip=${skip}`;
                }
                return `?limit=${limit}&skip=${skip}`;
            },
            providesTags:["product"],
        }),

        getProductById: builder.query({
            query: (id)=> `/${id}`,
            providesTags:["product"],
        }),

        getCategories: builder.query({
            query: () => "/categories",
        }),

        addProduct: builder.mutation({
            query:(product)=>({
                url:"/add",
                method:"POST",
                body:product,
            }),
            invalidatesTags:["product"],
        }),

        editProduct: builder.mutation({
            query: ({id, ...rest})=>({
                url: `/${id}`,
                method:"PUT",
                body:rest,
            }),
            invalidatesTags:["product"],
        }),

        deleteProduct: builder.mutation({
            query: (id)=>({
                url:`/${id}`,
                method:"DELETE",
            }),
            invalidatesTags:["product"],
        })
    }),
});

export const { 
    useGetProductsQuery,
    useGetProductByIdQuery,
    useGetCategoriesQuery,
    useAddProductMutation,
    useEditProductMutation,
    useDeleteProductMutation,
} = productApi;