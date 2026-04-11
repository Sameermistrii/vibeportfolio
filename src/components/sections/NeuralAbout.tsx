import { motion } from 'motion/react';
import { Terminal, Cpu } from 'lucide-react';
import { useState, useEffect } from 'react';
import { aboutData } from '../../data/about';
import { isAndroidWebViewProfile } from '../../lib/userAgent';
import TiltedCard from '../ui/tilted-card/TiltedCard';
import profilePhoto from '../ui/pic.png';

const logs = [
  "[SYSTEM] Initializing Neural Core... OK",
  "[LOG] Vector embedding verification starting.",
  "[LOG] Mapping synaptic pathways to hardware nodes.",
  "[STATUS] Latency: 4.2ms | Uptime: 99.98%",
  "[LOG] Buffer overflow protection active.",
  "[WARN] Unauthorized access attempt detected... Filtered.",
  "[LOG] Manifest parsing complete.",
  "[LOG] Rendering visual interface.",
  "[LOG] Neural Terminal sync established.",
  "[SYSTEM] All nodes nominal.",
  "[DATA] Streaming telemetry from orbital node 7...",
  "[VIBE] Frequency resonance at 432Hz.",
];

export default function NeuralAbout() {
  const [visibleLogs, setVisibleLogs] = useState<string[]>([]);
  const hideAndroidWebProfile = isAndroidWebViewProfile();

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleLogs(prev => {
        const nextLog = logs[prev.length % logs.length];
        return [...prev.slice(-15), nextLog];
      });
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="about" className="relative py-32 px-6 lg:pl-32 overflow-x-hidden">
      {/* Decorative Circuitry */}
      <div className="circuit-line-h w-full top-24 left-0" />
      <div className="circuit-dot-glow top-[95px] left-10" />
      <div className="circuit-line-v h-full left-1/2 top-0 hidden lg:block" />
      <div className="pulse-line-travel top-[95px] left-1/4" />

      <div className="max-w-7xl mx-auto relative z-10 flex flex-col space-y-32 min-w-0">
        
        {/* 1. Neural Terminal Section */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col min-h-screen justify-center w-full"
        >
          <div className="mb-4">
            <span className="text-[10px] font-mono text-[#00FFFF]/40 uppercase tracking-[0.4em]">Section // Identity_Core</span>
          </div>
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <Terminal className="w-5 h-5 text-[#00FFFF]" />
              <h2 className="font-display text-2xl font-bold tracking-tighter text-white uppercase">Neural_Identity_v4</h2>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#00e296] rounded-full animate-pulse" />
              <span className="font-mono text-[10px] text-[#00e296] tracking-widest uppercase">Identity_Verified</span>
            </div>
          </div>

          <div className="min-h-[500px] bg-black/40 backdrop-blur-xl border border-white/10 p-8 font-mono text-[11px] overflow-hidden relative crt-effect">
            <div className="space-y-2">
              {visibleLogs.map((log, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`${
                    log.includes('[WARN]') ? 'text-red-400' : 
                    log.includes('[SYSTEM]') ? 'text-[#00e296]' : 
                    log.includes('[STATUS]') ? 'text-[#00FFFF]' : 'text-white/60'
                  }`}
                >
                  {log}
                </motion.div>
              ))}
              <div className="text-white/40 mt-8">root@vibe_coder:~$ ./deploy_consciousness</div>
              <div className="text-[#00e296]">&gt; Deploying... [####################] 100%</div>
            </div>

            {/* Pulse Waveform */}
            <div className="absolute bottom-8 left-8 right-8 h-24 opacity-20 pointer-events-none">
              <svg className="w-full h-full stroke-[#00FFFF] fill-none stroke-1" viewBox="0 0 400 100">
                <motion.path 
                  d="M0 50 L40 50 L50 20 L60 80 L70 50 L120 50 L130 10 L140 90 L150 50 L200 50 L210 40 L220 60 L230 50 L300 50 L310 10 L320 90 L330 50 L400 50"
                  animate={{ x: [0, -20, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                />
              </svg>
            </div>
            <div className="absolute bottom-4 right-8 text-[9px] text-[#00FFFF]/50 uppercase tracking-widest font-mono">
              Synaptic Pulse: 72bpm
            </div>
          </div>
        </motion.div>

        {/* 2. About Me (Manifesto) Section — scales down on narrow viewports (e.g. Android WebView) */}
        <div id="about-me-content" className="min-h-screen flex flex-col justify-center w-full">
          <div className="flex flex-col 2xl:flex-row gap-8 sm:gap-12 2xl:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-4 sm:space-y-6 md:space-y-8 flex-grow min-w-0 w-full 2xl:w-auto"
            >
              <div className="inline-block px-3 py-0.5 sm:px-4 sm:py-1 bg-[#00FFFF]/5 border border-[#00FFFF]/20 text-[#00FFFF] font-mono text-[9px] sm:text-[10px] tracking-[0.25em] sm:tracking-[0.3em] uppercase">
                {aboutData.manifesto.subtitle}
              </div>
              
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl xl:text-9xl font-display font-black leading-[0.95] sm:leading-none tracking-tighter uppercase text-white">
                {aboutData.manifesto.title.split(' ').slice(0, 2).join(' ')} <br />
                <span className="text-[#00FFFF] glow-cyan">{aboutData.manifesto.title.split(' ').slice(2).join(' ')}</span>
              </h1>
              
              <p className="text-white/50 font-sans text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed max-w-2xl font-light">
                {aboutData.manifesto.text}
              </p>

              {!hideAndroidWebProfile && (
                <div className="flex flex-wrap gap-6 sm:gap-8 md:gap-10 lg:gap-12 pt-2 sm:pt-4 max-w-full">
                  {aboutData.manifesto.foundations.map((foundation) => (
                    <div key={foundation.label} className="cursor-target group cursor-help min-w-0">
                      <div className="text-white/30 font-mono text-[8px] sm:text-[10px] uppercase tracking-widest mb-0.5 sm:mb-1">{foundation.label}</div>
                      <div className="font-display font-bold text-lg sm:text-xl md:text-2xl lg:text-3xl text-white group-hover:text-[#00FFFF] transition-colors uppercase tracking-tight">{foundation.value}</div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>

            {!hideAndroidWebProfile && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="flex-shrink-0 w-full flex justify-center 2xl:w-auto 2xl:block"
            >
              <TiltedCard
                imageSrc={profilePhoto}
                altText="SAMEER MISTRI Profile"
                captionText="SAMEER MISTRI"
                containerHeight="clamp(200px, min(70vw, 82dvh), 450px)"
                containerWidth="clamp(200px, min(70vw, 82dvh), 450px)"
                imageHeight="clamp(200px, min(70vw, 82dvh), 450px)"
                imageWidth="clamp(200px, min(70vw, 82dvh), 450px)"
                rotateAmplitude={10}
                scaleOnHover={1.05}
                showMobileWarning={false}
                showTooltip
                displayOverlayContent
                overlayContent={
                  <div className="bg-black/60 backdrop-blur-md px-3 py-1.5 sm:px-5 sm:py-2.5 md:px-6 md:py-3 border border-white/10 rounded-full max-w-[min(90%,280px)] sm:max-w-none">
                    <p className="text-white font-mono text-[9px] sm:text-[10px] md:text-xs tracking-widest uppercase text-center leading-tight">
                      SAMEER MISTRI
                    </p>
                  </div>
                }
              />
            </motion.div>
            )}
          </div>
        </div>

        {/* 3. System Specifications Section */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="min-h-screen flex flex-col justify-center w-full"
        >
          <div className="bg-white/5 p-6 sm:p-10 lg:p-20 border-l-4 border-[#00FFFF] relative group/specs min-w-0">
            <div className="flex items-start gap-3 sm:gap-6 mb-12 sm:mb-16 min-w-0">
              <Cpu className="w-7 h-7 sm:w-8 sm:h-8 shrink-0 text-[#00FFFF] mt-0.5" />
              <h3 className="min-w-0 flex-1 font-display text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold uppercase tracking-wide sm:tracking-[0.15em] lg:tracking-[0.2em] text-white leading-tight break-words [overflow-wrap:anywhere]">
                System_Specifications_V4
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-16 gap-x-20">
              {aboutData.systemSpecs.map((spec) => (
                <div key={spec.label} className="cursor-target group relative">
                  <div className="flex justify-between items-end border-b border-white/10 pb-4">
                    <span className="text-white/30 font-mono text-xs uppercase tracking-widest">{spec.label}</span>
                    <span className="font-mono text-[#00e296] text-sm tracking-tight">{spec.value}</span>
                  </div>
                  {/* Tooltip */}
                  <div className="absolute -top-16 left-0 bg-[#1b2025] p-4 border border-[#00FFFF]/30 opacity-0 group-hover:opacity-100 transition-all duration-300 z-20 w-full pointer-events-none">
                    <div className="text-xs font-mono text-[#00FFFF] tracking-wider uppercase">
                      {spec.detail}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Skills Tags */}
            <div className="mt-24 flex flex-wrap gap-4">
              {aboutData.skills.map(skill => (
                <div key={skill} className="flex items-center px-6 py-3 border border-white/10 bg-white/5 space-x-4 hover:border-[#00FFFF]/40 transition-colors cursor-default">
                  <div className="w-2 h-2 bg-[#00e296] shadow-[0_0_8px_#00e296]" />
                  <span className="font-mono text-xs text-white/60 tracking-widest uppercase">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Abstract Geometry Background */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] opacity-[0.03] pointer-events-none">
        <svg className="w-full h-full fill-none stroke-white stroke-[0.5]" viewBox="0 0 100 100">
          <rect height="80" width="80" x="10" y="10" />
          <rect height="60" width="60" x="20" y="20" />
          <rect height="40" width="40" x="30" y="30" />
          <line x1="10" x2="90" y1="10" y2="90" />
          <line x1="90" x2="10" y1="10" y2="90" />
        </svg>
      </div>
    </section>
  );
}
