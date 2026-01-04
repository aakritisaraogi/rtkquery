import {configureStore} from "@reduxjs/toolkit";

import { jsonPlaceholderApi } from "./service/jsonPlaceHolderApi";

export const store=configureStore({
    reducer:{
        [jsonPlaceholderApi.reducerPath]: jsonPlaceholderApi.reducer,
    },
    middleware:(getDefaultMiddleware)=>
        getDefaultMiddleware().concat(jsonPlaceholderApi.middleware)
    
});



