import { useState, useEffect } from "react";
import { Playfair_Display } from "next/font/google";
import { motion, AnimatePresence } from "framer-motion";
import Fireworks from "@fireworks-js/react";
import Image from "next/image";

const playfairDisplay = Playfair_Display({
  display: "swap",
  subsets: ["latin"],
});

// 36 images
const images = [
  "/game-photos/1.avif",
  "/game-photos/2.avif",
  "/game-photos/3.avif",
  "/game-photos/4.avif",
  "/game-photos/5.avif",
  "/game-photos/6.avif",
  "/game-photos/7.avif",
  "/game-photos/8.avif",
  "/game-photos/9.avif",
  "/game-photos/10.avif",
  "/game-photos/11.avif",
  "/game-photos/12.avif",
  "/game-photos/13.avif",
  "/game-photos/14.avif",
  "/game-photos/15.avif",
  "/game-photos/16.avif",
  "/game-photos/17.avif",
  "/game-photos/18.avif",
  "/game-photos/19.avif",
  "/game-photos/20.avif",
  "/game-photos/21.avif",
  "/game-photos/22.avif",
  "/game-photos/23.avif",
  "/game-photos/24.avif",
  "/game-photos/25.avif",
  "/game-photos/26.avif",
  "/game-photos/27.avif",
  "/game-photos/28.avif",
  "/game-photos/29.avif",
  "/game-photos/30.avif",
  "/game-photos/31.avif",
  "/game-photos/32.avif",
  "/game-photos/33.avif",
  "/game-photos/34.avif",
  "/game-photos/35.avif",
  "/game-photos/36.avif",
];

const floatingEmojis = ["🎈", "🎉", "🎊", "⭐", "✨", "🎁", "🎂", "🥳"];

export default function BirthdayReveal() {
  const [step, setStep] = useState(0);
  const [showFireworks, setShowFireworks] = useState(false);
  const [confettiEmojis, setConfettiEmojis] = useState<
    { id: number; emoji: string; left: number; delay: number; duration: number }[]
  >([]);

  useEffect(() => {
    if (step < 2) {
      const timer = setTimeout(() => {
        setStep((prevStep) => prevStep + 1);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  useEffect(() => {
    if (step === 2 || step === 3) {
      const items = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        emoji: floatingEmojis[i % floatingEmojis.length],
        left: Math.random() * 100,
        delay: Math.random() * 3,
        duration: 4 + Math.random() * 4,
      }));
      setConfettiEmojis(items);
    }
  }, [step]);

  const handleCelebrateClick = () => {
    setShowFireworks(true);
    setStep(3);
  };

  return (
    <div className="flex flex-col items-center justify-center h-full relative overflow-hidden">
      {/* Floating emoji confetti */}
      {confettiEmojis.map((item) => (
        <motion.span
          key={item.id}
          className="absolute text-3xl pointer-events-none select-none"
          style={{ left: `${item.left}%`, top: "-10%" }}
          animate={{ y: "110vh", rotate: [0, 360] }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {item.emoji}
        </motion.span>
      ))}

      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.h2
            key="step-0"
            className={`text-4xl font-semibold mb-4 text-center text-white ${playfairDisplay.className}`}
            transition={{ duration: 1 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            🎉 Congratulations! You completed the game!
          </motion.h2>
        )}
        {step === 1 && (
          <motion.h2
            key="step-1"
            className={`text-4xl font-semibold mb-4 text-center text-amber-300 ${playfairDisplay.className}`}
            transition={{ duration: 3 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            🎁 There&apos;s a special birthday surprise waiting for you!
          </motion.h2>
        )}
        {step === 2 && (
          <motion.div
            key="step-2"
            transition={{ duration: 3 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center z-10"
          >
            {/* Image Grid Background */}
            <div className="absolute inset-0 grid grid-cols-6 opacity-10">
              {images.slice(0, 36).map((src, index) => (
                <div key={index} className="relative h-full">
                  <Image
                    src={src}
                    alt={`Memory ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

            <h2
              className={`text-5xl font-semibold mb-4 text-center text-white z-10 ${playfairDisplay.className}`}
            >
              🎂 Happy Birthday PAPA! 🎂
            </h2>
            <p className={`text-2xl text-amber-300 mb-8 z-10 ${playfairDisplay.className}`}>
              Wishing you an amazing day filled with joy!
            </p>

            <motion.button
              className="px-8 py-3 text-lg font-semibold text-white bg-gradient-to-r from-amber-400 via-orange-500 to-yellow-400 rounded-2xl shadow-lg z-10"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCelebrateClick}
            >
              🥳 Let&apos;s Celebrate!
            </motion.button>
          </motion.div>
        )}
        {step === 3 && (
          <motion.div
            key="step-3"
            className={`text-4xl font-semibold mb-4 flex flex-col justify-center items-center gap-4 z-10 ${playfairDisplay.className}`}
            transition={{ duration: 1 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <span className="text-white text-center">
              🎊 Have a fantastic birthday! 🎊
            </span>
            <p className="text-amber-300 text-lg mt-2 text-center">
              May all your wishes come true! 🌟
            </p>
            <p className="text-sm text-white mt-2 text-center opacity-70">
              Lots of love and cake your way! 🎂💖
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {showFireworks && (
        <div className="absolute w-full h-full">
          <Fireworks
            options={{
              autoresize: true,
              rocketsPoint: { min: 0, max: 100 },
              hue: { min: 30, max: 60 },
            }}
            style={{
              width: "100%",
              height: "100%",
              position: "absolute",
              top: 0,
              left: 0,
            }}
          />
        </div>
      )}
    </div>
  );
}
