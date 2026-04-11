/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import Lenis from 'lenis';
import Scene from './components/canvas/Scene';
import LoadingScreen from './components/layout/LoadingScreen';
import TargetCursor from './components/ui/TargetCursor';
import LightPillar from './components/ui/LightPillar';
import VibeHero from './components/sections/VibeHero';
import SpatialProjects from './components/sections/SpatialProjects';
import NeuralAbout from './components/sections/NeuralAbout';
import Contact from './components/sections/Contact';

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <main className="relative min-h-screen cursor-none">
      <TargetCursor 
        spinDuration={2}
        hideDefaultCursor
        parallaxOn
        hoverDuration={0.2}
      />
      <LoadingScreen />
      <Scene />
      
      <div className="fixed inset-0 z-[1] pointer-events-none">
        <LightPillar
          topColor="#5227FF"
          bottomColor="#FF9FFC"
          intensity={1}
          rotationSpeed={0.3}
          glowAmount={0.002}
          pillarWidth={3}
          pillarHeight={0.4}
          noiseIntensity={0.5}
          pillarRotation={25}
          interactive={false}
          mixBlendMode="screen"
          quality="high"
        />
      </div>
      
      <div className="relative z-10">
        <VibeHero />
        <NeuralAbout />
        <SpatialProjects />
        <Contact />
      </div>

      {/* Global Grain Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[100] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </main>
  );
}
