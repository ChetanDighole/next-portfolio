'use client'
import Image from "next/image";
import { useState } from "react";

export default function ProjectCards({ title, description, techStack, image, liveLink, sourceCode }) {
    const [toggle, setToggle] = useState(false)
    return (
        <div className="card group overflow-hidden hover:-translate-y-1">
            <div className="overflow-hidden border-b border-gray-100">
                <Image
                    src={image}
                    alt={title}
                    width={500}
                    height={300}
                    className="h-48 w-full object-cover object-top transition duration-500 group-hover:scale-105"
                />
            </div>
            <div className="p-6">
                <h3 className="text-xl font-semibold">{title}</h3>

                {/* collapsed = first three lines, cut by CSS */}
                <p className={`mt-2 text-gray-600 ${toggle ? "" : "line-clamp-3"}`}>
                    {description}
                </p>
                {description.length > 200 && (
                    <button
                        className="mt-1 w-max text-sm font-medium text-gray-900 underline underline-offset-4"
                        onClick={() => setToggle(!toggle)}
                    >
                        {toggle ? "Show less" : "Read more"}
                    </button>
                )}

                <ul aria-label="Tech stack" className="mt-4 flex flex-wrap gap-2">
                    {techStack.map((tech, i) => (
                        <li key={i} className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700">{tech}</li>
                    ))}
                </ul>

                <div className="flex gap-3 pt-6">
                    <a
                        href={liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn flex-1"
                    >
                        Live Demo
                    </a>
                    <a
                        href={sourceCode}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline flex-1"
                    >
                        Source Code
                    </a>
                </div>
            </div>
        </div>
    )
}
