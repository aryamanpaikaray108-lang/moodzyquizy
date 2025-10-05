import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import phone1 from "../img/phone1.jpg";
import phone2 from "../img/phone2.jpg";
import phone3 from "../img/phone3.jpg";
import phone4 from "../img/phone4.jpg";
import phone5 from "../img/phone5.jpg";

const screenshots = [
  "A screenshot of Moodzy Quizy app's home screen showing quiz categories",
  "A screenshot of a live quiz question interface in the Moodzy Quizy app",
  "A screenshot displaying the rewards and redemption section of Moodzy Quizy",
  "A screenshot of the user's profile page with stats and achievements on Moodzy Quizy",
  "A screenshot of the leaderboard, showing top players in a contest on Moodzy Quizy",
];
const imageSources = [phone1, phone2, phone3, phone4, phone5];

const variants = {
  enter: (direction) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
    scale: 0.8,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction) => ({
    zIndex: 0,
    x: direction < 0 ? 300 : -300,
    opacity: 0,
    scale: 0.8,
  }),
};

const PhoneCarousel = () => {
  const [[page, direction], setPage] = useState([0, 0]);

  const paginate = (newDirection) => {
    setPage([
      (page + newDirection + screenshots.length) % screenshots.length,
      newDirection,
    ]);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      paginate(1);
    }, 4000);
    return () => clearInterval(interval);
  }, [page]);

  return (
    <div className="relative w-full h-[550px] flex items-center justify-center">
      <motion.div
        className="relative w-[270px] h-[550px] bg-black rounded-[40px] shadow-2xl shadow-purple-500/20 border-4 border-gray-700 flex items-center justify-center pulse-glow"
        style={{ perspective: 1000 }}
        initial={{ rotateY: 15, rotateX: 5 }}
        whileHover={{ rotateY: 0, rotateX: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
      >
        <div className="absolute inset-0 overflow-hidden rounded-[36px]">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={page}
              className="absolute w-full h-full"
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.3 },
              }}
            >
              <img
                src={imageSources[page]}
                alt={screenshots[page]}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-b-xl"></div>
      </motion.div>

      <motion.button
        onClick={() => paginate(-1)}
        className="absolute left-0 md:-left-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center glass-effect"
        whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.2)" }}
        whileTap={{ scale: 0.9 }}
      >
        <ChevronLeft />
      </motion.button>
      <motion.button
        onClick={() => paginate(1)}
        className="absolute right-0 md:-right-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center glass-effect"
        whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.2)" }}
        whileTap={{ scale: 0.9 }}
      >
        <ChevronRight />
      </motion.button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {screenshots.map((_, i) => (
          <div
            key={i}
            onClick={() => setPage([i, i > page ? 1 : -1])}
            className={`w-3 h-3 rounded-full cursor-pointer transition-all duration-300 ${
              i === page ? "bg-[#00BFFF] w-6" : "bg-white/20"
            }`}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default PhoneCarousel;
