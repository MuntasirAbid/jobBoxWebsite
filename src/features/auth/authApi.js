import apiSlice from "../api/apiSlice";
import { setUser } from "./authSlice";

const authApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        register: builder.mutation({
            query: (data) => ({
                method: "PATCH",
                url: '/users/me/profile',
                body: data,
            }),
            async onQueryStarted(data, { dispatch, queryFulfilled }) {
                try {
                    const res = await queryFulfilled;
                    dispatch(setUser(res.data.data))
                } catch (error) {
                    // The form shows the message.
                }
            }
        })
    })
})

export const { useRegisterMutation } = authApi
