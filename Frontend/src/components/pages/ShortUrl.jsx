import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import Footer from "../shared/Footer";
import { Input } from "../ui/input";
import { CircleChevronRight, CopyIcon, Link as LinkIcon } from "lucide-react";
import { Button } from "../ui/button";
import axios from "axios";
import { URL_API_END_POINT } from "@/utils/constant";
import { toast } from "sonner";

const ShortUrl = () => {
    const [shortUrl, setShortUrl] = useState("");
    const [loading, setLoading] = useState(false);
    const [inputUrl, setInputUrl] = useState("");

    const submitHandler = async (e) => {
        e.preventDefault();
        if (!inputUrl) return;

        try {
            setLoading(true);
            const res = await axios.post(
                `${URL_API_END_POINT}/createUrl`,
                { longUrl: inputUrl },
                { withCredentials: true }
            );

            setShortUrl(res.data.shortUrl);
            toast.success(res.data.message);
        } catch (error) {
            toast.error("Failed to create short URL");
        } finally {
            setLoading(false);
        }
    };

    const copyHandler = () => {
        if (!shortUrl) return;
        navigator.clipboard.writeText(shortUrl);
        toast.success("Short URL copied!");
    };

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col">
            <Navbar />

            <div className="flex flex-1 items-center justify-center px-4 py-16">

                <div className="w-full max-w-2xl bg-white rounded-2xl shadow-md border border-[#B6D9E0] p-10">

                    {/* Title */}
                    <div className="text-center mb-10">
                        <h1 className="text-4xl font-bold text-[#7F543D]">
                            Shorten Your Link 🚀
                        </h1>
                        <p className="text-gray-600 mt-3">
                            Paste your long URL below and get a clean, shareable link instantly.
                        </p>
                    </div>

                    {/* FORM */}
                    <form onSubmit={submitHandler} className="space-y-6">

                        {/* LONG URL */}
                        <div>
                            <label className="flex items-center gap-2 mb-2 font-semibold text-[#7F543D]">
                                <LinkIcon size={18} />
                                Long URL
                            </label>

                            <Input
                                required
                                value={inputUrl}
                                onChange={(e) => setInputUrl(e.target.value)}
                                type="text"
                                placeholder="https://example.com/very/long/link"
                                className="border-[#B6D9E0] font-mono text-black"
                            />
                        </div>

                        {/* BUTTON */}
                        <Button
                            type="submit"
                            disabled={loading}
                            className="w-full py-5 bg-[#7F543D] text-white hover:opacity-90 transition"
                        >
                            {loading ? "Creating..." : "Shorten URL"}
                        </Button>

                    </form>

                    {/* RESULT */}
                    <div className="mt-12">

                        <label className="flex items-center gap-2 mb-3 font-semibold text-[#7F543D]">
                            <CircleChevronRight size={18} />
                            Short URL
                        </label>

                        <div className="relative bg-[#DBE2DC] rounded-lg px-4 py-4 border border-[#B6D9E0] break-all">

                            {!shortUrl ? (
                                <span className="text-gray-500 text-sm font-mono">
                                    Your shortened URL will appear here
                                </span>
                            ) : (
                                <a
                                    href={shortUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[#7F543D] font-mono text-sm"
                                >
                                    {shortUrl}
                                </a>
                            )}

                            {shortUrl && (
                                <CopyIcon
                                    size={18}
                                    onClick={copyHandler}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#7F543D] cursor-pointer"
                                />
                            )}

                        </div>

                    </div>

                </div>

            </div>

            <Footer />
        </div>
    );
};

export default ShortUrl;