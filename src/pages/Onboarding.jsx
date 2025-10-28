import React from "react";
import ThemeCarousel from "../components/ThemeCarousel";
import { themes } from "../constants/themes";

const Onboarding = () => {
  return (
    <div className="min-h-screen w-full bg-black text-white">
      {/* Header */}
      <header className="w-full max-w-6xl mx-auto flex items-center justify-between px-5 py-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center font-bold">A</div>
          <span className="font-semibold tracking-wide">Aurameter</span>
        </div>
        <nav className="hidden sm:flex items-center gap-6 text-sm text-white/80">
          <a href="#about" className="hover:text-white">About</a>
          <a href="#team" className="hover:text-white">Team</a>
          <a href="#campus" className="hover:text-white">CampusCeo</a>
        </nav>
        <button className="sm:hidden px-3 py-1.5 rounded-md bg-white/10">Menu</button>
      </header>

      {/* Hero */}
      <section className="w-full max-w-6xl mx-auto px-5 pt-10 pb-8">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
              Experience Social Media Like Never Before
            </h1>
            <p className="mt-4 text-white/80">
              Aurameter is an AI-enabled, gamified social media app where your actions earn you aura — post stories, get followed, and engage to level up.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <input type="email" placeholder="Enter your email" className="flex-1 max-w-xs bg-white/10 placeholder-white/50 text-white px-4 py-3 rounded-lg outline-none" />
              <button className="px-5 py-3 rounded-lg font-semibold bg-white text-black hover:opacity-90">Join Waitlist</button>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <div className="w-40 h-40 rounded-2xl bg-white/10 flex items-center justify-center text-4xl font-black">A</div>
          </div>
        </div>
      </section>

      {/* Themes Preview */}
      <section id="about" className="w-full max-w-6xl mx-auto px-5 pt-4 pb-16">
        <div className="text-center mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold">Why does everything have to be black and white?</h2>
          <p className="text-white/70 mt-2">Experience app themes like never before. Swipe to preview.</p>
        </div>
        <div className="flex items-center justify-center">
          <ThemeCarousel themesMap={themes} selected={"ocean"} onSelect={() => {}} />
        </div>
      </section>

      {/* Footer sections */}
      <section id="team" className="w-full max-w-6xl mx-auto px-5 pb-10">
        <h3 className="text-xl font-semibold mb-2">Team</h3>
        <p className="text-white/70">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi.</p>
      </section>
      <section id="campus" className="w-full max-w-6xl mx-auto px-5 pb-16">
        <h3 className="text-xl font-semibold mb-2">CampusCeo</h3>
        <p className="text-white/70">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam erat volutpat.</p>
      </section>
    </div>
  );
};

export default Onboarding;


