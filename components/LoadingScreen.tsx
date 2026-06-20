"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 3400);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="game-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Loading HumanWor"
        >
          <div className="loader-scanline" />
          <div className="loader-ash loader-ash-one" />
          <div className="loader-ash loader-ash-two" />
          <div className="loader-ash loader-ash-three" />

          <motion.div
            className="loader-mark"
            initial={{ opacity: 0, y: 16, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.72, delay: 0.2 }}
          >
            <span>HumanWor</span>
            <small>Neural rewrite engine</small>
          </motion.div>

          <div className="bullet-track" aria-hidden="true">
            <motion.div
              className="bullet-trail"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: [0, 0.75, 1], opacity: [0, 0.9, 0] }}
              transition={{ duration: 1.55, delay: 0.72, ease: "easeOut" }}
            />
            <motion.div
              className="bullet"
              initial={{ x: "-42vw", rotate: -2, opacity: 0 }}
              animate={{
                x: ["-42vw", "0vw", "42vw"],
                rotate: [-4, 1, 7],
                opacity: [0, 1, 1]
              }}
              transition={{ duration: 1.55, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="bullet-nose" />
              <span className="bullet-core" />
              <span className="bullet-shell" />
            </motion.div>
            <motion.div
              className="impact"
              initial={{ opacity: 0, scale: 0.2 }}
              animate={{ opacity: [0, 1, 0], scale: [0.2, 1.2, 1.8] }}
              transition={{ duration: 0.62, delay: 2.04, ease: "easeOut" }}
            />
          </div>

          <motion.div
            className="loader-title"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 1.1 }}
          >
            <p>Boot sequence</p>
            <h2>Humanizing signal</h2>
          </motion.div>

          <div className="loader-progress">
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 2.55, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
