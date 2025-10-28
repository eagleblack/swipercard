import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeCard from "./ThemeCard";

const ThemeCarousel = ({ themesMap, selected, onSelect }) => {
  const list = Object.values(themesMap);
  const currentIndex = list.findIndex((t) => t.id === selected);
  const [index, setIndex] = useState(currentIndex >= 0 ? currentIndex : 0);

  const handleSwipe = (direction) => {
    let newIndex = index + direction;
    if (newIndex < 0) newIndex = list.length - 1;
    if (newIndex >= list.length) newIndex = 0;
    setIndex(newIndex);
    onSelect(list[newIndex].id);
  };

  return (
    <div className="relative flex justify-center items-center w-full max-w-[320px] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={list[index].id}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.3}
          onDragEnd={(e, info) => {
            if (info.offset.x > 50) handleSwipe(-1);
            else if (info.offset.x < -50) handleSwipe(1);
          }}
        >
          <ThemeCard
            theme={list[index]}
            selected={selected}
            onSelect={onSelect}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default ThemeCarousel;
