import React, { useMemo } from "react";
import { motion } from "framer-motion";

const ThemeCard = ({ theme, selected, onSelect }) => {
  const bgStyle = useMemo(() => {
    const b = theme.background || {};
    if (b.type === "gradient" && b.gradient) {
      return { background: `linear-gradient(135deg, ${b.gradient.join(", ")})` };
    }
    if (b.type === "color" && b.color) return { backgroundColor: b.color };
    if (b.type === "image" && b.image) {
      return {
        backgroundImage: `url(${b.image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      };
    }
    return { background: "#222" };
  }, [theme]);

  const isActive = selected === theme.id;

  return (
    <motion.div
      onClick={() => onSelect(theme.id)}
      className="relative rounded-2xl cursor-pointer overflow-hidden flex-shrink-0 mx-auto"
      style={{
        width: 280,
        height: 400,
        ...bgStyle,
        border: isActive
          ? `2px solid ${theme.text?.accent || "#00E5FF"}`
          : "2px solid transparent",
        boxShadow: isActive
          ? `0 15px 40px ${theme.text?.accent || "#00E5FF"}44`
          : "0 4px 12px rgba(0,0,0,0.25)",
        transition: "all 0.3s ease",
      }}
      animate={{
        scale: isActive ? 1.05 : 0.95,
        opacity: isActive ? 1 : 0.8,
      }}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/50 to-transparent p-5">
        <h3 className="text-lg font-bold text-white">{theme.name}</h3>
        <p className="text-sm text-gray-300 mt-1">{theme.type}</p>
      </div>
    </motion.div>
  );
};

export default ThemeCard;
