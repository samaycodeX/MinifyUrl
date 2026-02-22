import React from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { useDispatch, useSelector } from "react-redux";
import { URL_API_END_POINT } from "@/utils/constant";
import { Button } from "../ui/button";
import { Trash, Copy } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";
import { removeUrl } from "@/redux/urlSlice";

const UrlsTable = () => {
  const { Urls } = useSelector((store) => store.url);
  const dispatch = useDispatch();

  const deleteHandler = async (shortUrl) => {
    if (!window.confirm("Are you sure you want to delete this URL?"))
      return;

    try {
      const res = await axios.delete(
        `${URL_API_END_POINT}/delete/${shortUrl}`,
        { withCredentials: true }
      );

      if (res.data.success) {
        dispatch(removeUrl(shortUrl));
        toast.success("URL deleted successfully!");
      }
    } catch (error) {
      toast.error("Failed to delete URL.");
    }
  };

  const copyHandler = (shortUrl) => {
    const fullLink = `${import.meta.env.VITE_APP_URL}/s/${shortUrl}`;
    navigator.clipboard.writeText(fullLink);
    toast.success("Short URL copied!");
  };

  return (
    <div className="overflow-x-auto rounded-2xl border border-[#B6D9E0] bg-white shadow-sm">

      <Table>
        <TableCaption className="text-sm text-gray-600 py-4">
          A list of your shortened URLs
        </TableCaption>

        <TableHeader>
          <TableRow className="bg-[#DBE2DC]">
            <TableHead className="text-[#7F543D] font-semibold">
              Date
            </TableHead>
            <TableHead className="text-[#7F543D] font-semibold">
              Long URL
            </TableHead>
            <TableHead className="text-[#7F543D] font-semibold">
              Short URL
            </TableHead>
            <TableHead className="text-right text-[#7F543D] font-semibold">
              Actions
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {Urls?.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={4}
                className="py-14 text-center text-gray-500"
              >
                You haven't generated any URLs yet.
              </TableCell>
            </TableRow>
          ) : (
            Urls.map((url) => {
              const fullLink = `${import.meta.env.VITE_APP_URL}/s/${url.shortUrl}`;

              return (
                <TableRow
                  key={url._id}
                  className="hover:bg-[#DBE2DC] transition"
                >
                  <TableCell className="text-sm text-gray-600">
                    {url?.createdAt?.split("T")[0]}
                  </TableCell>

                  <TableCell className="max-w-xs truncate">
                    <a
                      href={url.longUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-800 hover:text-[#7F543D] hover:underline transition"
                    >
                      {url.longUrl}
                    </a>
                  </TableCell>

                  <TableCell className="font-mono text-sm text-[#7F543D]">
                    <a
                      href={fullLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {fullLink}
                    </a>
                  </TableCell>

                  <TableCell className="text-right space-x-2">

                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => copyHandler(url.shortUrl)}
                      className="border-[#7F543D] text-[#7F543D] hover:bg-[#B6D9E0]"
                    >
                      <Copy size={16} />
                    </Button>

                    <Button
                      size="icon"
                      onClick={() => deleteHandler(url.shortUrl)}
                      className="bg-[#7F543D] text-white hover:opacity-90"
                    >
                      <Trash size={16} />
                    </Button>

                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>

    </div>
  );
};

export default UrlsTable;