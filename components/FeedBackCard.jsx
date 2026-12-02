"use client";
import { useState } from "react";

// feedback longer than this gets a "Read more" toggle (about what fits in the five collapsed lines)
const LIMIT = 220;

export default function FeedBackCard({ name, designation, feedback, link }) {
  const [expanded, setExpanded] = useState(false);

  return (
    // fixed width + shrink-0 + snap-start: sized for the horizontal scroller in FeedBack.jsx
    <div className="card group relative w-[85%] shrink-0 snap-start overflow-hidden p-6 sm:w-[400px]">
      {/* Top Accent Line */}
      <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-gray-900 via-gray-500 to-gray-200 opacity-80"></div>

      {/* decorative quote mark */}
      <span
        aria-hidden
        className="absolute right-5 top-3 select-none font-serif text-7xl leading-none text-gray-100"
      >
        &rdquo;
      </span>

      {/* Feedback Text; collapsed = first five lines, cut by CSS */}
      <p
        className={`relative leading-relaxed text-gray-700 ${
          expanded ? "" : "line-clamp-5"
        }`}
      >
        {feedback}
      </p>
      {feedback.length > LIMIT && (
        <button
          className="mt-1 w-max text-sm font-medium text-gray-900 underline underline-offset-4"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      )}

      <div className="pt-5">
        <div className="border-t border-gray-100 pt-4">
          {/* Name */}
          <h3 className="font-semibold tracking-tight text-gray-900">{name}</h3>

          {/* Designation */}
          <p className="mt-0.5 text-sm text-gray-500">{designation}</p>

          {/* Bottom Link */}
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-sm font-medium text-gray-900 hover:text-black transition-all duration-300 group-hover:translate-x-1"
          >
            View full feedback →
          </a>
        </div>
      </div>
    </div>
  );
}
