import BlogHeader from "@/components/BlogHeader";
import Link from "next/link";
import React from "react";

export default function NotFound() {
  return (
    <>
      <BlogHeader title="404 Page Not Found" />
      <div className="flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg mb-10">
            The page you're looking for doesn't exist or has been removed.
          </p>
          <Link
            href={"/blog"}
            className="mt-10 bg-orange-500 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded"
          >
            Go back home
          </Link>
        </div>
      </div>
    </>
  );
}
