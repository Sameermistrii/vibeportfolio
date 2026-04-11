import { motion } from 'motion/react';
import { Activity } from 'lucide-react';
import { FloatingDock } from '../ui/floating-dock';
import { NoiseBackground } from '../ui/noise-background';
import Magnet from '../ui/Magnet';
import { 
  IconHome, 
  IconTerminal2, 
  IconUser, 
  IconMail 
} from '@tabler/icons-react';

export default function VibeHero() {
  const navItems = [
    {
      title: "CORE",
      icon: <IconHome className="h-full w-full text-[#c1fffe]" />,
      onClick: () => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })
    },
    {
      title: "ABOUT ME",
      icon: <IconUser className="h-full w-full text-[#c1fffe]" />,
      onClick: () => document.getElementById('about-me-content')?.scrollIntoView({ behavior: 'smooth' })
    },
    {
      title: "PROJECTS",
      icon: <IconTerminal2 className="h-full w-full text-[#c1fffe]" />,
      onClick: () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
    },
    {
      title: "CONTACT ME",
      icon: <IconMail className="h-full w-full text-[#c1fffe]" />,
      onClick: () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
    }
  ];
  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Cinematic Overlays */}
      <div className="technical-grain absolute inset-0 z-50 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#000000_100%)] z-0 pointer-events-none" />

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-7xl w-full space-y-8 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        >
          <span className="font-mono text-[#c1fffe]/60 tracking-[0.6em] text-[10px] uppercase mb-8 block">
            SYSTEM PHASE: ACTIVE // NEURAL_CORE_V1
          </span>
        </motion.div>

        <div className="relative flex flex-col items-center justify-center">
          <h1 className="flex flex-col lg:flex-row items-center justify-center gap-y-2 lg:gap-x-12 font-display font-light text-7xl sm:text-8xl md:text-9xl lg:text-8xl xl:text-[12rem] tracking-tight lg:tracking-normal xl:tracking-[0.1em] uppercase leading-[0.85] select-none w-full relative z-10">
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
              className="text-white"
            >
              VIBE
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
              className="text-[#c1fffe] font-bold glow-cyan"
            >
              CODER
            </motion.span>
          </h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0.8, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
          className="mt-12"
        >
          <p className="font-sans text-white/50 max-w-xl mx-auto text-sm md:text-base leading-relaxed tracking-wide">
            Propelling technical architectures through kinetic visual frameworks. 
            A prestige-grade environment for high-density neural synthesis.
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 1 }}
          className="flex flex-col md:flex-row gap-8 justify-center mt-12 items-center"
        >
          <Magnet padding={50} magnetStrength={10}>
            <div className="flex justify-center">
              <NoiseBackground
                containerClassName="w-fit p-1 rounded-full mx-auto"
                gradientColors={[
                  "rgb(255, 100, 150)",
                  "rgb(100, 150, 255)",
                  "rgb(255, 200, 100)",
                ]}>
                <button
                  onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                  className="cursor-target h-full w-full cursor-pointer rounded-full bg-white/5 backdrop-blur-sm px-8 py-4 text-white border border-white/10 shadow-[0_0_20px_rgba(255,255,255,0.05)] transition-all duration-300 hover:bg-white/10 hover:border-white/20 active:scale-95 font-mono text-[10px] tracking-[0.2em] uppercase">
                  PROJECTS &rarr;
                </button>
              </NoiseBackground>
            </div>
          </Magnet>

          <Magnet padding={50} magnetStrength={10}>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="cursor-target border border-white/20 px-10 py-4 font-mono text-[10px] tracking-[0.2em] uppercase text-white hover:bg-[#c1fffe]/10 hover:border-[#c1fffe] transition-all rounded-full"
            >
              CONTACT
            </button>
          </Magnet>
        </motion.div>
      </div>

      {/* Asymmetric Data Modules */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-24 left-10 hidden xl:flex flex-col gap-4 font-mono text-[9px] tracking-widest text-white/30 border-l border-[#c1fffe]/20 pl-4"
      >
        <div className="flex items-center gap-3">
          <span className="w-1 h-1 bg-[#c1fffe] rounded-full animate-pulse" />
          <span>COORD: 34.0522 N, 118.2437 W</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="w-1 h-1 bg-[#c1fffe]/40 rounded-full" />
          <span>DPR: 2.0 (ANTIALIASED)</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="w-1 h-1 bg-[#c1fffe]/40 rounded-full" />
          <span>SYNC_LATENCY: 14MS</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-24 right-10 hidden xl:block w-48"
      >
        <div className="text-[9px] font-mono text-[#c1fffe] uppercase mb-2 flex items-center gap-2">
          <Activity className="w-3 h-3" /> Neural_Traffic
        </div>
        <div className="h-[1px] w-full bg-white/10 relative overflow-hidden">
          <div className="absolute top-0 left-0 h-full w-1/2 bg-[#c1fffe] pan-data" />
        </div>
        <div className="mt-4 grid grid-cols-4 gap-1">
          <div className="h-8 bg-white/5 border border-white/5" />
          <div className="h-12 bg-[#c1fffe]/20 border border-[#c1fffe]/40" />
          <div className="h-6 bg-white/5 border border-white/5" />
          <div className="h-10 bg-white/5 border border-white/5" />
        </div>
      </motion.div>

      {/* Status Bar */}
      <footer className="fixed bottom-0 w-full z-[60] flex flex-col">
        <div className="flex justify-center items-center h-24 pb-4">
          <FloatingDock items={navItems} />
        </div>
      </footer>
    </section>
  );
}
