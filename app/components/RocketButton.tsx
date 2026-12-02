"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { smoothScrollTo } from "../utils/scroll";

const flameFrames = [
  "/image/fire1.png",
  "/image/fire2.png",
  "/image/fire3.png",
  "/image/fire4.png",
];

export default function RocketButton() {
  const [isFiring, setIsFiring] = useState(false);
  const [frameIndex, setFrameIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!isFiring) return;

    const interval = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % flameFrames.length);
    }, 80);

    return () => clearInterval(interval);
  }, [isFiring]);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [])

  const handleClick = () => {
    if (isFiring) return;
    setIsFiring(true);
    setTimeout(() => {
      smoothScrollTo(0, 1500);
    }, 0);
    setTimeout(() => {
      setIsFiring(false);
      setFrameIndex(0);
    }, 1000);
  };

  return (
  <AnimatePresence>
    {isVisible && (
      <motion.div
        className="fixed bottom-16 right-8 z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }} 
        transition={{ duration: 0.3 }}
      >
        <div className="relative flex items-center justify-center">
          {/* ロケット */}
          <motion.button
            onClick={handleClick}
            aria-label="ページトップへ"
            animate={isFiring ? { x: [-1, 1, -2, 2, -1, 1, 0] } : {}}
            transition={isFiring ? { duration: 0.3, repeat: Infinity } : {}}
            className="cursor-pointer"
          >
            <Image
              src="/image/rocket.svg"
              alt="ロケット"
              width={70}
              height={108}
              priority
            />
          </motion.button>

          {/* 炎 */}
          <AnimatePresence>
            {isFiring && (
              <motion.div
                className="absolute left-1/2 -translate-x-1/2"
                style={{ top: "100%", marginTop: 4, transformOrigin: "top" }}
                initial={{ scaleY: 0, scaleX: 0 }}
                animate={{ scaleY: 1, scaleX: 1 }}
                exit={{ scaleY: 0, scaleX: 0 }}
              >
                <Image
                  src={flameFrames[frameIndex]}
                  alt="炎"
                  width={33}
                  height={43}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    )}
  </AnimatePresence>
  );
}