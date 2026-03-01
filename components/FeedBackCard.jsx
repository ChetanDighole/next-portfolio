"use client";
import { useState } from "react";

export default function FeedBackCard({ name, designation, feedback, link }) {
  const [expanded, setExpanded] = useState(false);

  const shouldTruncate = feedback.length > 180;

  return (
    <div
      className={`group relative border border-gray-200 rounded-2xl bg-white/70 backdrop-blur-md shadow-sm hover:shadow-xl transition-all duration-500 p-6 md:p-8 ${
        expanded ? "max-h-full" : "max-h-[320px]"
      } overflow-hidden`}
    >
      {/* Top Accent Line */}
      <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-gray-900 via-gray-500 to-gray-200 opacity-80"></div>

      {/* Name */}
      <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-gray-900">
        {name}
      </h3>

      {/* Designation */}
      <p className="text-gray-500 text-sm md:text-base mt-1">{designation}</p>

      {/* Divider */}
      <div className="w-10 h-[1px] bg-gray-300 my-5"></div>

      {/* Feedback Text */}
      <p className="text-gray-700 text-base md:text-lg leading-relaxed">
        {shouldTruncate && !expanded ? (
          <>
            {feedback.slice(0, 180)}...
            <span
              onClick={() => setExpanded(true)}
              className="text-black font-medium cursor-pointer ml-1 hover:underline"
            >
              read more
            </span>
          </>
        ) : (
          feedback
        )}
      </p>

      {/* Bottom Link */}
      <div className="mt-6">
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-sm md:text-base font-medium text-gray-900 hover:text-black transition-all duration-300 group-hover:translate-x-1"
        >
          View full feedback →
        </a>
      </div>
    </div>
  );
}
