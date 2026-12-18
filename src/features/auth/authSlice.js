import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { API_URL, clearToken, getToken, saveToken } from '../api/session';

const emptyUser = { email: '', role: '' };

const initialState = {
    user: emptyUser,
    // Only true at startup if there is a saved session to restore.
    isLoading: Boolean(getToken()),
    isError: false,
    error: '',
};

const request = async (path, options) => {
    const res = await fetch(`${API_URL}${path}`, options);
    const body = await res.json();
    if (!res.ok) throw new Error(body.message);
    return body;
};

const startSession = async (path, credentials) => {
    const { token, data } = await request(path, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(credentials),
    });
    saveToken(token);
    return data;
};

export const createUser = createAsyncThunk("auth/createUser", (credentials) =>
    startSession('/auth/register', credentials));

export const loginUser = createAsyncThunk("auth/loginUser", (credentials) =>
    startSession('/auth/login', credentials));

export const getUser = createAsyncThunk("auth/getUser", async () => {
    try {
        const { data } = await request('/auth/me', {
            headers: { authorization: `Bearer ${getToken()}` },
        });
        return data;
    } catch (error) {
        clearToken();
        throw error;
    }
});

const signedIn = (state, { payload }) => {
    state.user = { ...emptyUser, ...payload };
    state.isLoading = false;
    state.isError = false;
    state.error = "";
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        logout: (state) => {
            clearToken();
            state.user = emptyUser;
            state.isError = false;
            state.error = "";
        },
        setUser: signedIn,
    },
    extraReducers: (builder) => {
        [createUser, loginUser, getUser].forEach((thunk) => {
            builder
                .addCase(thunk.pending, (state) => {
                    state.isLoading = true;
                    state.isError = false;
                    state.error = "";
                })
                .addCase(thunk.fulfilled, signedIn)
                .addCase(thunk.rejected, (state, action) => {
                    state.isLoading = false;
                    state.user = emptyUser;
                    // An expired saved session is not worth an error message.
                    state.isError = thunk !== getUser;
                    state.error = action.error.message;
                });
        });
    },
});

export const { logout, setUser } = authSlice.actions;

export default authSlice.reducer
