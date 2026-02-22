import React from "react";
import { Link } from "react-router-dom";
import {
    FaFacebook,
    FaTwitter,
    FaLinkedin,
    FaInstagram,
} from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="bg-[#DBE2DC] border-t border-[#B6D9E0]">

            <div className="max-w-7xl mx-auto px-6 py-10">

                {/* TOP SECTION */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">

                    {/* BRAND */}
                    <div>

                        <h2 className="text-2xl font-bold text-[#7F543D]">
                            MinifyUrl
                        </h2>

                        <p className="mt-4 text-sm leading-relaxed text-gray-700 max-w-sm">
                            Shorten long links, track analytics, generate QR codes,
                            and share smarter with lightning-fast redirects.
                        </p>
                    </div>



                    {/* SOCIAL */}
                    <div className="flex flex-col items-center justify-center">
                        <h3 className="text-sm font-semibold text-[#7F543D] mb-4">
                            Connect With Us
                        </h3>

                        <div className="flex gap-4">
                            {[FaFacebook, FaTwitter, FaLinkedin, FaInstagram].map(
                                (Icon, idx) => (
                                    <a
                                        key={idx}
                                        href="#"
                                        aria-label="Social link"
                                        className="
                      flex items-center justify-center
                      w-9 h-9 rounded-full
                      border border-[#B6D9E0]
                      text-[#7F543D]
                      transition-all duration-300
                      hover:bg-[#B6D9E0]
                    "
                                    >
                                        <Icon size={15} />
                                    </a>
                                )
                            )}
                        </div>
                        <div className="border-t border-gray-800 my-2"></div>
                        <div className="flex flex-col items-center justify-between gap-2 text-xs text-gray-600">

                            <p>
                                © {new Date().getFullYear()}{" "}
                                <span className="text-[#7F543D] font-medium">
                                    MinifyUrl
                                </span>. All rights reserved.
                            </p>

                            <div className="flex gap-6">
                                <Link to="/privacy" className="hover:text-[#7F543D] transition">
                                    Privacy Policy
                                </Link>
                                <Link to="/terms" className="hover:text-[#7F543D] transition">
                                    Terms of Service
                                </Link>
                            </div>

                        </div>
                    </div>

                </div>

            </div>

        </footer>
    );
};

export default Footer;