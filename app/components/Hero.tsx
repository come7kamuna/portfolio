"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-14"
    >
      <motion.h1
        className="text-4xl md:text-6xl font-bold tracking-tight"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Code, Design, and a bit of obsession.
      </motion.h1>

      <motion.p
        className="mt-4 text-lg md:text-xl text-gray-500"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        ものづくりが、好きです。
      </motion.p>

      <motion.p
        className="mt-6 text-sm text-gray-400"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        Emi Setoguchi / Web Engineer & Designer
      </motion.p>

      <motion.a
        href="#works"
        className="mt-10 px-6 py-3 border border-black rounded-full text-sm hover:bg-black hover:text-white transition-colors"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        Works を見る
      </motion.a>
    </section>
  );
}