export const API_URL = process.env.REACT_APP_API_URL;

const KEY = "jobbox_token";

export const getToken = () => localStorage.getItem(KEY);
export const saveToken = (token) => localStorage.setItem(KEY, token);
export const clearToken = () => localStorage.removeItem(KEY);
