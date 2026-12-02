"use client";
import Image from "next/image";
import { useState } from "react";

export default function CertificateCard({ url, title, subTitle }) {
  const [toggle, setToggle] = useState(false);

  return (
    <div className="card overflow-hidden hover:-translate-y-1">
      {/* object-contain: the whole certificate stays visible, never stretched or cropped */}
      <Image
        alt={title}
        src={url}
        width={400}
        height={300}
        className="aspect-[4/3] w-full border-b border-gray-100 bg-gray-50 object-contain p-2"
      />
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 md:text-lg">{title}</h3>

        {/* collapsed = first three lines, cut by CSS */}
        <p
          className={`mt-1 text-sm text-gray-600 ${
            toggle ? "" : "line-clamp-3"
          }`}
        >
          {subTitle}
        </p>
        {subTitle.length > 100 && (
          <button
            className="mt-1 text-sm font-medium text-gray-900 underline underline-offset-4"
            onClick={() => setToggle(!toggle)}
          >
            {toggle ? "Show less" : "Read more"}
          </button>
        )}
      </div>
    </div>
  );
}
