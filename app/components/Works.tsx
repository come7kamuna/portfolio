"use client";

import { useState } from "react";
import worksData from "../data/works.json";
import FadeIn from "./FadeIn";

const filters = ["all", "tech", "creative"] as const;
type Filter = (typeof filters)[number];

export default function Works() {
  const [activeFilter, setActiveFilter] = useState<Filter>("all");

  const filtered = activeFilter === "all"
    ? worksData
    : worksData.filter((work) => work.category === activeFilter);

  return (
    <section id="works" className="py-24 px-6 max-w-5xl mx-auto">
      <FadeIn>
        <h2 className="text-3xl font-bold mb-12 text-center">Works</h2>
      </FadeIn>

      {/* フィルターボタン */}
      <FadeIn delay={0.1}>
        <div className="flex justify-center gap-3 mb-10">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-full text-sm border transition-colors ${
                activeFilter === filter
                  ? "bg-black text-white border-black"
                  : "bg-white text-gray-500 border-gray-200 hover:border-gray-400"
              }`}
            >
              {filter === "all" ? "All" : filter === "tech" ? "Tech" : "Creative"}
            </button>
          ))}
        </div>
      </FadeIn>

      {/* カード一覧 */}
      <FadeIn delay={0.2}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((work) => (
            <div
              key={work.id}
              className="border border-gray-200 rounded-2xl p-6 flex flex-col gap-3 hover:shadow-md transition-shadow"
            >
              <span className="text-xs text-gray-400 uppercase tracking-wide">
                {work.category}
              </span> 
              <h3 className="text-lg font-semibold">{work.title}</h3>
              <p className="text-sm text-gray-500 flex-1">{work.description}</p>
              <div className="flex flex-wrap gap-2">
                {work.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              {work.url && (
                <a
                  href={work.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-black underline underline-offset-4 hover:opacity-60 transition-opacity"
                >
                  サイトを見る →
                </a>
              )}
            </div>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}
