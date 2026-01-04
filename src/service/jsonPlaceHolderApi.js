import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react"//this is the API slice which has been created

export const jsonPlaceholderApi = createApi({
    reducerPath: 'jsonPlaceHolderApi',//unique name for the api query which we are trying to define
    baseQuery: fetchBaseQuery({
        baseUrl: "https://jsonplaceholder.typicode.com/",
    }),
    endpoints: (builder) => ({

        getPosts : builder.query({
            query: ()=> "posts"
        }),//used to query and fetch posts
        createPosts: builder.mutation({
            query: (newPost) => ({
                url: "posts",
                method: "POST",
                body: newPost,
            }),
        }),
    }),

});

export const {useGetPostsQuery, useCreatePostsMutation} = jsonPlaceholderApi;