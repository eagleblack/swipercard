import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const AuraCarousel = () => {
  const cards = [
    { id: 1, title: "The Birth of Aura", text: "Every action carries energy." },
    { id: 2, title: "Your Digital Energy", text: "Aura measures your digital presence." },
    { id: 3, title: "The Leaderboard Awaits", text: "Rise or fall based on your vibe." },
  ];

  return (
    <div className="w-full h-screen flex items-center justify-center bg-gray-950 text-white">
      <Swiper
        modules={[Pagination, Navigation]}
        spaceBetween={50}
        slidesPerView={1}
        pagination={{ clickable: true }}
        navigation
        className="w-full max-w-lg"
      >
        {cards.map((card) => (
          <SwiperSlide key={card.id}>
            <div className="flex flex-col items-center justify-center h-[70vh] bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl shadow-2xl text-center p-10">
              <h2 className="text-3xl font-bold mb-4">{card.title}</h2>
              <p className="text-lg opacity-90">{card.text}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default AuraCarousel;
