import Navbar from "../shared/Navbar";
import { Button } from "../ui/button";
import { Copy, Download, LinkIcon } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";
import Footer from "../shared/Footer";
import { Input } from "../ui/input";
import axios from "axios";
import { URL_API_END_POINT } from "@/utils/constant";

const QrPage = () => {
    const [qr, setQr] = useState("");
    const [loading, setLoading] = useState(false);
    const [inputUrl, setInputUrl] = useState("");

    const submitHandler = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const res = await axios.post(
                `${URL_API_END_POINT}/createQR`,
                { longUrl: inputUrl },
                { withCredentials: true }
            );

            if (res.data.success) {
                setQr(res.data.qrCode);
                toast.success(res.data.message);
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to generate QR");
        } finally {
            setLoading(false);
        }
    };

    // const copyHandler = () => {
    //     if (!qr) return;
    //     navigator.clipboard.writeText(inputUrl);
    //     toast.success("URL copied!");
    // };

    const downloadQr = () => {
        if (!qr) return;
        const link = document.createElement("a");
        link.href = qr;
        link.download = "qr-code.png";
        link.click();
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar />

            <div className="flex items-center justify-center px-4 py-16">
                <div className="w-full max-w-6xl bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl border border-gray-200 p-12">

                    <div className="text-center mb-14">
                        <h1 className="text-4xl font-bold text-[#5E3B2A]">
                            QR Code 🚀
                        </h1>
                        <p className="text-gray-600 mt-3">
                            Paste your long URL below and generate a clean QR instantly.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-16 items-center">

                        {/* LEFT — QR Section */}
                        <div className="flex flex-col items-center justify-center text-center">

                            {qr ? (
                                <div className="p-8 bg-gradient-to-br from-[#B6D9E0] to-[#DBE2DC] rounded-3xl shadow-inner">
                                    <img
                                        src={qr}
                                        alt="QR Code"
                                        className="w-56 h-56 object-contain"
                                    />
                                </div>
                            ) : (
                                <div className="h-56 w-56 flex items-center justify-center rounded-3xl bg-[#DBE2DC] text-[#5E3B2A] font-semibold text-xl">
                                    Generate QR
                                </div>
                            )}

                            <div className="flex gap-4 mt-8">

                                <Button
                                    onClick={downloadQr}
                                    disabled={!qr}
                                    variant="outline"
                                    className="flex items-center gap-2 bg-[#5E3B2A] text-white hover:scale-[1.03] transition-all disabled:opacity-50"
                                >
                                    <Download className="w-4 h-4" />
                                    Download
                                </Button>
                            </div>
                        </div>

                        {/* RIGHT — Form */}
                        <div>
                            <form onSubmit={submitHandler} className="space-y-6 -mt-14">

                                <div>
                                    <label className="flex items-center gap-2 mb-2 font-semibold text-[#7F543D]">
                                        <LinkIcon size={18} />
                                        Long URL
                                    </label>

                                    <Input
                                        type="text"
                                        required
                                        value={inputUrl}
                                        onChange={(e) => setInputUrl(e.target.value)}
                                        placeholder="https://example.com/very/long/link"
                                        className="border-[#B6D9E0] font-mono text-black h-12"
                                    />
                                </div>

                                <Button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full py-5 bg-[#7F543D] text-white hover:opacity-90 transition disabled:opacity-50"
                                >
                                    {loading ? "Generating..." : "Generate QR"}
                                </Button>

                            </form>

                            <p className="text-sm text-gray-500 mt-6">
                                This QR code will redirect users to your original long URL.
                            </p>
                        </div>

                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default QrPage;