"use client";

import { motion } from "framer-motion";
import Stars from "./Stars";
import { smoothScrollTo } from "../utils/scroll";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-14"
    >
      <Stars />
      <motion.h1
        className="text-3xl md:text-4xl font-bold tracking-tight"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Code, Design, and a bit of obsession.
      </motion.h1>

      <motion.p
        className="font-dot-gothic mt-4 text-lg md:text-xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        ものづくりが、好きです。
      </motion.p>

      <motion.p
        className="mt-6 text-sm"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        Emi Setoguchi / Web Engineer & Designer
      </motion.p>

      <motion.button
        className="mt-10 px-6 py-3 border border-white rounded-full text-sm hover:bg-[#3949ab] hover:text-white transition-colors"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        onClick={() => smoothScrollTo("works")}
      >
        Works を見る
      </motion.button>
    </section>
  );
}