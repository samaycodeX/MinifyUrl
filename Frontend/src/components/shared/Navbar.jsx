import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Button } from "../ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../ui/popover";
import { Avatar, AvatarImage } from "../ui/avatar";
import { LogOut, User2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/constant";
import { setUser } from "@/redux/authSlice";
import { toast } from "sonner";

const Navbar = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const logoutHandler = async () => {
    try {
      const res = await axios.get(`${USER_API_END_POINT}/logout`, {
        withCredentials: true,
      });

      if (res.data.success) {
        dispatch(setUser(null));
        toast.success(res.data.message);
        navigate("/");
      }
    } catch (error) {
      toast.error("Logout failed");
    }
  };

  const navLinkStyle =
    "font-semibold text-[#7F543D] transition"
  

  return (
    <nav className="w-full bg-gray-100">
      <div className="max-w-7xl mx-auto px-3 py-6 flex items-center justify-between">

        {/* LOGO */}
        <Link to="/" className="text-2xl font-bold text-[#7F543D]">
          MinifyUrl
        </Link>

        {/* CENTER LINKS */}
        <div className="hidden md:flex items-center gap-10">
          <Link to="/" className={navLinkStyle}>
            Home
          </Link>
          <Link to="/createUrl" className={navLinkStyle}>
            Short URL
          </Link>
          <Link to="/createQR" className={navLinkStyle}>
            QR Code
          </Link>
        </div>

        {/* RIGHT SIDE */}
        {!user ? (
          <div className="flex gap-3">
            <Link to="/login">
              <Button
                variant="outline"
                className="border-[#7F543D] text-[#7F543D] hover:bg-[#B6D9E0]"
              >
                Sign In
              </Button>
            </Link>

            <Link to="/signup">
              <Button className="bg-[#7F543D] text-white hover:opacity-90">
                Sign Up
              </Button>
            </Link>
          </div>
        ) : (
          <Popover>
            <PopoverTrigger asChild>
              <Avatar className="cursor-pointer border-2 border-[#B6D9E0] scale-150">
                <AvatarImage
                  className="object-cover"
                  src={
                    user.profilePhoto ||
                    "https://www.shutterstock.com/image-vector/circle-line-simple-design-logo-600nw-2174926871.jpg"
                  }
                />
              </Avatar>
            </PopoverTrigger>

            <PopoverContent className="w-72 mt-3 rounded-xl border border-[#B6D9E0]">

              <div className="space-y-4">

                {/* USER INFO */}
                <div className="flex items-center gap-3 border-b border-[#B6D9E0] pb-3">
                  <Avatar className="border border-[#B6D9E0]">
                    <AvatarImage
                      className="object-cover"
                      src={
                        user.profilePhoto ||
                        "https://www.shutterstock.com/image-vector/circle-line-simple-design-logo-600nw-2174926871.jpg"
                      }
                    />
                  </Avatar>
                  <div>
                    <p className="font-medium text-[#7F543D]">
                      {user.fullname}
                    </p>
                    <p className="text-xs text-gray-600">
                      {user.email}
                    </p>
                  </div>
                </div>

                {/* ACTIONS */}
                <div className="flex flex-col gap-3 text-sm">

                  <Link
                    to="/profile"
                    className="flex items-center gap-2 text-gray-700 hover:text-[#7F543D] transition"
                  >
                    <User2 size={18} />
                    View Profile
                  </Link>

                  <button
                    onClick={logoutHandler}
                    className="flex items-center gap-2 text-[#7F543D] hover:opacity-80 transition"
                  >
                    <LogOut size={18} />
                    Logout
                  </button>

                </div>

              </div>
            </PopoverContent>
          </Popover>
        )}
      </div>
    </nav>
  );
};

export default Navbar;