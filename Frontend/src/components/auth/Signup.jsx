import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Input } from "../ui/input";
import { Eye, EyeOff, Loader2, Lock, Mail, User2 } from "lucide-react";
import { Button } from "../ui/button";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/constant";
import { toast } from "sonner";

const Signup = () => {
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const [input, setInput] = useState({
        fullname: "",
        email: "",
        password: "",
    });

    const changeHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    };

    const isFormValid =
        input.fullname &&
        input.email &&
        input.password;

    const submitHandler = async (e) => {
        e.preventDefault();
        if (!isFormValid) {
            toast.error("Please enter valid details");
            return;
        }

        try {
            setLoading(true);

            const res = await axios.post(
                `${USER_API_END_POINT}/register`,
                {
                    fullname: input.fullname,
                    email: input.email.trim().toLowerCase(),
                    password: input.password,
                },
                { withCredentials: true }
            );

            if (res.data.success) {
                toast.success(res.data.message);
                navigate("/login");
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Registration failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

            {/* CARD */}
            <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-10">

                <h2 className="text-3xl font-bold text-center text-[#7F543D]">
                    Create Account
                </h2>

                <p className="text-center text-gray-600 text-sm mt-2 mb-8">
                    Register to get started
                </p>

                <form onSubmit={submitHandler} className="space-y-5">

                    {/* FULL NAME */}
                    <div className="relative">
                        <User2
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7F543D]"
                            size={18}
                        />
                        <Input
                            placeholder="Full Name"
                            name="fullname"
                            value={input.fullname}
                            onChange={changeHandler}
                            className="pl-12 pr-12 py-5 rounded-xl border border-gray-300 text-black"
                        />
                    </div>

                    {/* EMAIL */}
                    <div className="relative">
                        <Mail
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7F543D]"
                            size={18}
                        />
                        <Input
                            type="email"
                            placeholder="Email"
                            name="email"
                            value={input.email}
                            onChange={changeHandler}
                            className="pl-12 pr-12 py-5 rounded-xl border border-gray-300 text-black"
                        />
                    </div>

                    {/* PASSWORD */}
                    <div className="relative">
                        <Lock
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7F543D]"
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
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#7F543D]"
                        >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>

                    {/* BUTTON */}
                    <Button
                        type="submit"
                        disabled={!isFormValid || loading}
                        className="w-full py-5 rounded-xl bg-[#7F543D] text-white hover:bg-gray-800"
                    >
                        {loading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Creating Account...
                            </>
                        ) : (
                            "Sign Up"
                        )}
                    </Button>

                </form>

                <p className="text-sm text-center mt-8 text-gray-600">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="font-semibold text-[#7F543D] hover:underline"
                    >
                        Login
                    </Link>
                </p>

            </div>
        </div>
    );
};

export default Signup;