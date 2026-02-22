import { useEffect } from "react";
import { useDispatch } from "react-redux";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/constant";
import { setUser } from "@/redux/authSlice";


function useGetMe() { 
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(
          `${USER_API_END_POINT}/me`,
          { withCredentials: true }
        );

        if (res.data.success) {
          dispatch(setUser(res.data.user));
        }
      } catch (error) {
        // user not logged in → ignore
      }
    };

    fetchUser();
  }, [dispatch]);

}

export default useGetMe;
