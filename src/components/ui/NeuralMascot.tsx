import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

export default function NeuralMascot() {
  const [showSpeech, setShowSpeech] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowSpeech(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-40 h-40 md:w-64 md:h-64 pointer-events-none select-none">
      {/* Speech Bubble */}
      <AnimatePresence>
        {showSpeech && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, x: 20, y: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, x: 20, y: 20 }}
            className="absolute -top-16 -left-4 bg-[#c1fffe] text-[#004343] px-6 py-3 rounded-3xl rounded-br-none font-mono text-xs font-bold tracking-widest shadow-[0_0_30px_rgba(0,255,255,0.4)] z-50 border-2 border-white/20"
          >
            HELLO WORLD! _
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mascot Character */}
      <motion.div
        animate={{
          y: [0, -15, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="relative w-full h-full flex items-center justify-center"
      >
        {/* Glow Aura behind character */}
        <div className="absolute inset-0 bg-[#c1fffe]/20 blur-[100px] rounded-full animate-pulse" />

        {/* Character Image (Cartoon Robot) */}
        <div className="relative w-full h-full flex items-center justify-center">
          <img 
            src="https://api.dicebear.com/7.x/bottts/svg?seed=vibe&baseColor=c1fffe&eyes=shades&mouth=smile&sides=antenna" 
            alt="Vibe Mascot"
            className="w-3/4 h-3/4 drop-shadow-[0_0_20px_rgba(0,255,255,0.5)]"
            referrerPolicy="no-referrer"
          />

          {/* Waving Arm Overlay */}
          <motion.div
            initial={{ rotate: 0 }}
            animate={{
              rotate: [0, -30, 0, -30, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 3,
              ease: "easeInOut",
              delay: 2
            }}
            style={{ originX: "80%", originY: "40%" }}
            className="absolute top-[35%] right-[15%] w-1/4 h-1/4 pointer-events-none"
          >
            <img 
              src="https://api.dicebear.com/7.x/bottts/svg?seed=vibe&baseColor=c1fffe&eyes=shades&mouth=smile&sides=antenna" 
              alt="Waving Arm"
              className="w-full h-full opacity-0" // Hidden but provides the pivot point
            />
            {/* Custom SVG Arm to match the bot style */}
            <div className="absolute top-0 right-0 w-full h-full">
               <motion.div 
                 className="w-8 h-16 md:w-12 md:h-24 bg-[#c1fffe] rounded-full border-4 border-black/20 shadow-[0_0_15px_rgba(0,255,255,0.3)]"
                 style={{ originX: "50%", originY: "0%" }}
               />
            </div>
          </motion.div>
        </div>

        {/* Floating tech bits */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 border-2 border-[#c1fffe]/10 rounded-full scale-125 border-dashed"
        />
      </motion.div>
    </div>
  );
}
