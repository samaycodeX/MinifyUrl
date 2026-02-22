import React, { useState } from "react";
import { Pen } from "lucide-react";
import { useSelector } from "react-redux";
import Navbar from "../shared/Navbar";
import { Avatar, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import UrlsTable from "./UrlsTable";
import useGetAllUrls from "@/hooks/getAllUrls";
import UpdateProfile from "./UpdateProfile";

const Profile = () => {
  useGetAllUrls();
  const [open, setOpen] = useState(false);
  const { user } = useSelector((store) => store.auth);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-12 space-y-10">

        {/* PAGE TITLE */}
        <div>
          <h1 className="text-3xl font-bold text-[#7F543D]">
            Profile Dashboard
          </h1>
          <p className="text-gray-700 mt-2">
            Manage your account and shortened links
          </p>
        </div>

        {/* PROFILE CARD */}
        <div className="bg-white rounded-2xl shadow-md border border-[#B6D9E0] p-8 flex flex-col md:flex-row items-center justify-between gap-8">

          <div className="flex items-center gap-6">
            <Avatar className="h-24 w-24 ring-4 ring-[#B6D9E0]">
              <AvatarImage
                className="object-cover"
                src={
                  user?.profilePhoto ||
                  "https://www.shutterstock.com/image-vector/circle-line-simple-design-logo-600nw-2174926871.jpg"
                }
                alt="profile"
              />
            </Avatar>

            <div>
              <h2 className="text-xl font-semibold text-[#7F543D]">
                {user?.fullname}
              </h2>
              <p className="text-gray-600 mt-1">
                {user?.email}
              </p>
            </div>
          </div>

          <Button
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 bg-[#7F543D] text-white hover:opacity-90 transition"
          >
            <Pen className="h-4 w-4" />
            Edit Profile
          </Button>
        </div>

        {/* URLS SECTION */}
        <div className="bg-white rounded-2xl shadow-md border border-[#B6D9E0] p-8">

          <div className="mb-6">
            <h3 className="text-xl font-bold text-[#7F543D]">
              Your Shortened Links
            </h3>
            <p className="text-gray-600 mt-1">
              Track clicks, manage links and monitor performance
            </p>
          </div>
          <UrlsTable />
        </div>

      </div>

      <UpdateProfile open={open} setOpen={setOpen} />
    </div>
  );
};

export default Profile;