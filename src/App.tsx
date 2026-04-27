import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Github, Twitter, ExternalLink } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-cyan-400 font-pixel selection:bg-magenta-500/30 overflow-x-hidden relative">
      {/* Dynamic Background Noise */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden opacity-20">
        <div className="absolute inset-0 bg-[#050505]"></div>
        <div className="absolute inset-0 pixel-grid"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#ff00ff11,transparent_70%)] animate-pulse"></div>
      </div>

      {/* Header Overlay */}
      <header className="relative z-10 pt-12 px-8 flex justify-between items-start max-w-7xl mx-auto w-full">
        <div className="group cursor-crosshair">
          <motion.h1 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-6xl md:text-8xl font-black tracking-tighter text-white glitch-text uppercase"
            style={{ fontFamily: 'var(--font-pixel)' }}
          >
            NEON<br />_VOID
          </motion.h1>
          <motion.p 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-sm font-mono uppercase tracking-[0.8em] text-fuchsia-500 mt-4 animate-noise"
          >
            SYSTEM_UPTIME: 04:20:99 // PROTOCOL_ERROR
          </motion.p>
        </div>
        
        <div className="flex gap-4 font-mono text-[10px]">
          <div className="flex flex-col items-end gap-1">
            <span className="text-white/20 whitespace-nowrap">ACCESS_TOKEN: ████████</span>
            <span className="text-fuchsia-500">ENCRYPTED_LINK_ESTABLISHED</span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 flex flex-col lg:flex-row items-center justify-center gap-16 min-h-[calc(100vh-200px)] px-8 py-16 max-w-7xl mx-auto">
        
        {/* Left Side: Game */}
        <motion.section 
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex-1 w-full max-w-md flex justify-center border-l border-white/5 pl-8"
        >
          <SnakeGame />
        </motion.section>

        {/* Right Side: Music & Info */}
        <motion.section 
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex-1 w-full max-w-md flex flex-col gap-12"
        >
          <div className="p-10 bg-white/[0.01] border-2 border-white/5 rounded-none relative">
            <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-fuchsia-500/50"></div>
            <div className="absolute bottom-0 left-0 w-20 h-20 border-b-2 border-l-2 border-cyan-500/50"></div>
            
            <div className="flex items-center gap-3 mb-6">
              <div className="w-3 h-3 bg-fuchsia-500 shadow-[0_0_10px_#f0f]"></div>
              <span className="text-[12px] font-mono uppercase tracking-widest text-fuchsia-400">NEURAL_INTERFACE_READY</span>
            </div>
            
            <h2 className="text-4xl font-bold mb-6 font-pixel tracking-wider text-white">OSCILLATION_MATRIX</h2>
            <p className="text-cyan-400/60 leading-relaxed text-lg mb-8 font-pixel uppercase tracking-tight">
              DECODE THE RHYTHM_ INPUT CONTROLS DETECTED_ BIOMETRIC SYNC AT 98.4%_
              CONSUME DATA_ INCREASE SCORE_ MAINTAIN STABILITY_
            </p>
            
            <div className="flex flex-wrap gap-4">
              <span className="px-4 py-1.5 bg-fuchsia-500 animate-pulse text-black text-[12px] font-bold font-mono">CRITICAL_ERR</span>
              <span className="px-4 py-1.5 border border-cyan-500 text-cyan-400 text-[12px] font-mono">BUFFER_OVERFLOW</span>
              <span className="px-4 py-1.5 bg-white/5 text-white/20 text-[12px] font-mono">RELIABLE_VOID</span>
            </div>
          </div>

          <MusicPlayer />
        </motion.section>
      </main>

      {/* Footer Info */}
      <footer className="relative z-10 pb-12 px-8">
        <div className="flex flex-wrap justify-center items-center gap-12 text-[11px] font-mono text-white/10 uppercase tracking-[0.4em] border-t border-white/5 pt-8">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 bg-cyan-500 animate-ping"></span>
            <span>DATA_FEED: NOMINAL</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 bg-fuchsia-500"></span>
            <span>CORE_TEMP: 32K</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 bg-white/40"></span>
            <span>SIGNAL: ██████░░░░</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

