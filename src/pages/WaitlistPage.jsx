import React from "react";
import { useTheme } from "../context/ThemeContext";
import ThemeCarousel from "../components/ThemeCarousel";
import { themes } from "../constants/themes";
import { motion } from "framer-motion";

const WaitlistPage = () => {
  const { theme, themeId, setThemeId } = useTheme();

  // Responsive background behavior
  const backgroundStyle = (() => {
    const b = theme.background || {};
    const isMobile = window.innerWidth < 768;

    if (b.type === "image" && b.image) {
      if (isMobile) {
        // Mobile: full background image cover
        return {
          backgroundImage: `url(${b.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        };
      } else {
        // Desktop: gradient base with image bottom-right
        const grad =
          b.gradient && b.type === "gradient"
            ? `linear-gradient(135deg, ${b.gradient.join(", ")})`
            : b.color
            ? b.color
            : "#000";
        return {
          background: `${grad}, url(${b.image}) no-repeat right bottom`,
          backgroundSize: "auto 60%",
        };
      }
    }

    if (b.type === "gradient" && b.gradient) {
      return { background: `linear-gradient(135deg, ${b.gradient.join(", ")})` };
    }
    if (b.type === "color" && b.color) {
      return { backgroundColor: b.color };
    }

    return { backgroundColor: "#000" };
  })();

  return (
    <div
      style={{
        minHeight: "100vh",
        transition: "background 600ms ease",
        ...backgroundStyle,
      }}
    >
      <div className="min-h-screen flex flex-col items-center justify-center px-6 py-16 backdrop-blur-sm">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h1
            style={{ color: theme.text.primary }}
            className="text-5xl font-extrabold mb-4 text-center"
          >
            Choose Your Aura
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <span style={{ color: theme.text.secondary }}>
            Feel the energy of Aurameter — swipe through themes to preview the vibe.
          </span>
        </motion.p>

        <div className="w-full mt-12 flex justify-center overflow-hidden">
          <ThemeCarousel
            themesMap={themes}
            selected={themeId}
            onSelect={setThemeId}
          />
        </div>

        <div className="mt-10">
          <button
            onClick={() => alert("Join the waitlist clicked ✨")}
            className="px-8 py-3 rounded-full font-semibold shadow-lg hover:scale-105 transition-transform"
            style={{
              background: theme.gradients?.tab
                ? `linear-gradient(90deg, ${theme.gradients.tab.join(",")})`
                : theme.text.accent,
              color: theme.text.primary,
            }}
          >
            Join the Waitlist
          </button>
        </div>
      </div>
    </div>
  );
};

export default WaitlistPage;
