import { Link } from "react-router-dom";
import React from "react";

const HeroSection = () => {
    return (
        <div className="bg-gray-100 overflow-hidden">

            <div className="max-w-7xl mx-auto px-6 py-28 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-[85vh]">

                {/* LEFT CONTENT */}
                <div>

                    <span className="inline-block mb-4 text-sm font-medium text-[#7F543D] bg-[#B6D9E0] px-4 py-1 rounded-full">
                        🔗 Smart URL Shortener
                    </span>

                    <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold leading-tight text-[#7F543D]">
                        Shorten Links.
                        <br />
                        <span className="text-gray-800">
                            Share Smarter.
                        </span>
                    </h1>

                    <p className="mt-6 text-gray-700 max-w-xl text-lg">
                        MiniFyURL helps you turn long, ugly links into clean,
                        shareable URLs with analytics and lightning-fast redirects.
                    </p>

                    {/* CTA Buttons */}
                    <div className="mt-8 flex flex-wrap gap-4">

                        <Link
                            to="/createUrl"
                            className="px-6 py-3 bg-[#7F543D] text-white font-semibold rounded-xl hover:opacity-90 transition"
                        >
                            Get Started
                        </Link>

                    </div>

                    {/* SOCIAL PROOF */}
                    <div className="mt-10 flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex -space-x-2">
                            <img className="w-8 h-8 rounded-full border border-white" src="https://i.pravatar.cc/100?img=1" />
                            <img className="w-8 h-8 rounded-full border border-white" src="https://i.pravatar.cc/100?img=2" />
                            <img className="w-8 h-8 rounded-full border border-white" src="https://i.pravatar.cc/100?img=3" />
                        </div>
                        <span>Trusted by 10,000+ users</span>
                    </div>

                </div>

                {/* RIGHT VISUAL */}
                <div className="flex justify-center">
                    <div className="bg-white border border-[#B6D9E0] rounded-2xl p-6 w-full max-w-md shadow-lg">

                        <div className="text-sm text-gray-500 mb-3">
                            🔗 Shortened URL
                        </div>

                        <div className="bg-[#B6D9E0] rounded-lg p-4 text-[#7F543D] font-mono text-sm break-all">
                            https://minify.url/aX92K
                        </div>

                        <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                            <div className="bg-[#DBE2DC] rounded-lg py-3">
                                <p className="text-lg font-bold text-[#7F543D]">1.2k</p>
                                <p className="text-xs text-gray-600">Clicks</p>
                            </div>
                            <div className="bg-[#DBE2DC] rounded-lg py-3">
                                <p className="text-lg font-bold text-[#7F543D]">99.9%</p>
                                <p className="text-xs text-gray-600">Uptime</p>
                            </div>
                            <div className="bg-[#DBE2DC] rounded-lg py-3">
                                <p className="text-lg font-bold text-[#7F543D]">⚡ Fast</p>
                                <p className="text-xs text-gray-600">Redirect</p>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
};

export default HeroSection;