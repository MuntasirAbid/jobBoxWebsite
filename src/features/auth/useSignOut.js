import { useDispatch } from "react-redux";
import apiSlice from "../api/apiSlice";
import { logout } from "./authSlice";

const useSignOut = () => {
  const dispatch = useDispatch();
  return () => {
    dispatch(logout());
    // Drop cached data that belonged to this account.
    dispatch(apiSlice.util.resetApiState());
  };
};

export default useSignOut;
