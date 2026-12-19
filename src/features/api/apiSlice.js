import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { API_URL, getToken } from './session';

const apiSlice = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({
        baseUrl: API_URL,
        prepareHeaders: (headers) => {
            const token = getToken();
            if (token) headers.set('authorization', `Bearer ${token}`);
            return headers;
        },
    }),
    tagTypes: ['jobs', 'job', 'applied', 'mine'],
    endpoints: (builder) => ({})
});

export default apiSlice
