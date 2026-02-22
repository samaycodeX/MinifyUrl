import React, { useState, useEffect } from "react";
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "../ui/dialog";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Loader2 } from "lucide-react";
import axios from "axios";
import { setUser } from "@/redux/authSlice";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { USER_API_END_POINT } from "@/utils/constant";

const UpdateProfile = ({ open, setOpen }) => {
    const [loading, setLoading] = useState(false);
    const { user } = useSelector((store) => store.auth);
    const dispatch = useDispatch();

    const [input, setInput] = useState({
        fullname: "",
        profilePhoto: null,
    });

    const [preview, setPreview] = useState("");

    useEffect(() => {
        if (user) {
            setInput({
                fullname: user.fullname || "",
                profilePhoto: null,
            });
            setPreview(user.profilePhoto || "");
        }
    }, [user, open]);

    const changeHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    };

    const profilePhotoChangeHandler = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            setInput({ ...input, profilePhoto: file });
            setPreview(URL.createObjectURL(file));
        }
    };

    const submitHandler = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        if (input.fullname.trim()) {
            formData.append("fullname", input.fullname);
        }
        if (input.profilePhoto) {
            formData.append("profilePhoto", input.profilePhoto);
        }

        try {
            setLoading(true);
            const res = await axios.post(
                `${USER_API_END_POINT}/update`,
                formData,
                { withCredentials: true }
            );

            if (res.data.success) {
                dispatch(setUser(res.data.user));
                toast.success(res.data.message);
                setOpen(false);
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Update failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="sm:max-w-md rounded-2xl border border-[#B6D9E0]">

                <DialogHeader>
                    <DialogTitle className="text-xl font-semibold text-[#7F543D]">
                        Update Profile
                    </DialogTitle>
                </DialogHeader>

                <form onSubmit={submitHandler} className="space-y-6">

                    {/* Profile Preview */}
                    <div className="flex flex-col items-center gap-4">
                        <img
                            src={
                                preview ||
                                "https://www.shutterstock.com/image-vector/circle-line-simple-design-logo-600nw-2174926871.jpg"
                            }
                            alt="preview"
                            className="w-24 h-24 rounded-full object-cover border-4 border-[#B6D9E0]"
                        />

                        <Input
                            type="file"
                            accept="image/*"
                            onChange={profilePhotoChangeHandler}
                            className="border-[#B6D9E0] focus:border-[#7F543D] focus:ring-[#7F543D]"
                        />
                    </div>

                    {/* Name */}
                    <div>
                        <Label className="mb-2 block text-[#7F543D] font-medium">
                            Full Name
                        </Label>
                        <Input
                            name="fullname"
                            value={input.fullname}
                            onChange={changeHandler}
                            className="border-[#B6D9E0] focus:border-[#7F543D] focus:ring-[#7F543D]"
                        />
                    </div>

                    {/* Buttons */}
                    <DialogFooter className="flex gap-3">

                        <Button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#7F543D] text-white hover:opacity-90"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Updating...
                                </>
                            ) : (
                                "Update"
                            )}
                        </Button>

                    </DialogFooter>

                </form>
            </DialogContent>
        </Dialog>
    );
};

export default UpdateProfile;