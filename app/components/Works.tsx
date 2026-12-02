"use client";

import { useState } from "react";
import worksData from "../data/works.json";
import FadeIn from "./FadeIn";
import { motion } from "framer-motion";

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
                  ? "bg-[#311b92] text-white border-[#311b92]"
                  : "bg-white text-[#311b92] hover:text-[#3949ab] hover:border-[#3949ab]"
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
          {filtered.map((work, index) => {
            const cloudNum = ((work.id - 1) % 4) + 1;
            return (
              <motion.div
                key={work.id}
                className="relative"
                animate={{
                  y: [0, -12, 0],
                  x: [0, -6, 0],
                  rotate: [-1, 1, -1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.5,
                }}
              >
                {/* 雲のSVG */}
                <img src={`/image/cloud${cloudNum}.svg`} alt="" className="w-full" />
                {/* コンテンツ */}
                <div className="absolute text-[#311b92] inset-0 flex flex-col items-center justify-center text-center px-8 pt-16 pb-8 gap-2">
                  <span className="text-xs uppercase tracking-wide">
                    {work.category}
                  </span>
                  <h3 className="text-base font-semibold">{work.title}</h3>
                  <p className="text-xs flex-1">{work.description}</p>
                  <div className="flex flex-wrap justify-center gap-1">
                    {work.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs bg-white text-[#311b92] border border-[#311b92] px-2 py-0.5 rounded-full"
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
                      className="text-xs underline underline-offset-4 hover:opacity-60 transition-opacity"
                    >
                      サイトを見る →
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </FadeIn>
    </section>
  );
}
