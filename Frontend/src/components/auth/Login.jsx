import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Input } from "../ui/input";
import { Eye, EyeOff, Loader2, Lock, Mail } from "lucide-react";
import { Button } from "../ui/button";
import { useDispatch, useSelector } from "react-redux";
import { setLoading, setUser } from "@/redux/authSlice";
import { toast } from "sonner";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/constant";

const Login = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [input, setInput] = useState({
        email: "",
        password: "",
    });

    const { loading, user } = useSelector((store) => store.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const changeHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    };

    const isFormValid = input.email && input.password;

    const submitHandler = async (e) => {
        e.preventDefault();
        if (!isFormValid) return;

        try {
            dispatch(setLoading(true));

            const res = await axios.post(
                `${USER_API_END_POINT}/login`,
                input,
                { withCredentials: true }
            );

            if (res.data.success) {
                dispatch(setUser(res.data.user));
                toast.success(res.data.message);
                navigate("/");
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Login failed");
        } finally {
            dispatch(setLoading(false));
        }
    };

    useEffect(() => {
        if (user) navigate("/");
    }, []);
    

    return (
  <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

    <div className="w-full max-w-md backdrop-blur-lg bg-white/70 border border-white/40 shadow-2xl rounded-3xl p-10 relative transition-all duration-300">

      <Link
        to="/"
        className="absolute left-6 top-6 text-sm font-semibold text-[#7F543D] hover:underline"
      >
        ← Home
      </Link>

      <h2 className="text-3xl font-extrabold text-center text-[#7F543D] tracking-wide">
        Welcome Back
      </h2>

      <p className="text-center text-gray-600 text-sm mt-2 mb-8">
        Login to continue your journey
      </p>

      <form onSubmit={submitHandler} className="space-y-6">

        {/* EMAIL */}
        <div className="relative group">
          <Mail
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7F543D] group-focus-within:text-[#5E3B2A]"
            size={18}
          />
          <Input
            type="email"
            placeholder="Email Address"
            name="email"
            value={input.email}
            onChange={changeHandler}
            className="pl-12 pr-12 py-5 rounded-xl border border-gray-300 text-black"
          />
        </div>

        {/* PASSWORD */}
        <div className="relative group">
          <Lock
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7F543D] group-focus-within:text-[#5E3B2A]"
            size={18}
          />
          <Input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            name="password"
            value={input.password}
            onChange={changeHandler}
            className="pl-12 pr-12 py-5 rounded-xl border border-gray-300 text-black"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#7F543D]"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {/* FORGOT PASSWORD */}
        <div className="text-right">
          <Link
            to="/forgot-password"
            className="text-sm text-[#7F543D] hover:underline"
          >
            Forgot Password?
          </Link>
        </div>

        {/* BUTTON */}
        <Button
          type="submit"
          disabled={!isFormValid || loading}
          className="w-full py-5 rounded-xl bg-[#5E3B2A] text-white font-semibold shadow-md hover:bg-gray-800"
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Logging in...
            </>
          ) : (
            "Login"
          )}
        </Button>

      </form>

      <p className="text-sm text-center mt-8 text-gray-600">
        Don’t have an account?{" "}
        <Link
          to="/signup"
          className="font-semibold text-[#7F543D] hover:underline"
        >
          Sign up
        </Link>
      </p>
    </div>
  </div>
);
};

export default Login;