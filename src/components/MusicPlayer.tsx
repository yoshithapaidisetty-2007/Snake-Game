import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const TRACKS = [
  {
    id: 1,
    title: "Neon Horizon",
    artist: "SynthGen AI",
    art: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=300&h=300&auto=format&fit=crop",
    color: "#22d3ee"
  },
  {
    id: 2,
    title: "Digital Soul",
    artist: "Pulse AI",
    art: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=300&h=300&auto=format&fit=crop",
    color: "#d946ef"
  },
  {
    id: 3,
    title: "Midnight Grid",
    artist: "Oscillator AI",
    art: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=300&h=300&auto=format&fit=crop",
    color: "#8b5cf6"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const progressInterval = useRef<number | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      progressInterval.current = window.setInterval(() => {
        setProgress(prev => (prev >= 100 ? 0 : prev + 0.2));
      }, 100);
    } else {
      if (progressInterval.current) clearInterval(progressInterval.current);
    }
    return () => {
      if (progressInterval.current) clearInterval(progressInterval.current);
    };
  }, [isPlaying]);

  const handleNext = () => {
    setCurrentTrackIndex(prev => (prev + 1) % TRACKS.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentTrackIndex(prev => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
  };

  return (
    <div className="w-full max-w-md p-8 bg-black border-2 border-white/10 relative shadow-[10px_10px_0_rgba(255,255,255,0.05)]">
      <div className="flex flex-col gap-8">
        {/* Track Info */}
        <div className="flex items-center gap-8">
          <div className="relative group">
            <motion.div
              layoutId="track-art"
              className="w-28 h-28 border-2 border-white/10 shadow-[5px_5px_0_rgba(0,0,0,1)] grayscale contrast-125"
            >
              <img 
                src={currentTrack.art} 
                alt={currentTrack.title}
                className={`w-full h-full object-cover transition-transform duration-[2000ms] ${isPlaying ? 'scale-125 rotate-3' : 'scale-100'}`}
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className={`absolute inset-0 bg-fuchsia-500/20 mix-blend-overlay flex items-center justify-center transition-opacity ${isPlaying ? 'opacity-100' : 'opacity-0'}`}>
              <div className="w-1 h-14 bg-white/60 animate-bounce [animation-delay:-0.2s] mx-0.5"></div>
              <div className="w-1 h-14 bg-white/60 animate-bounce mx-0.5"></div>
              <div className="w-1 h-14 bg-white/60 animate-bounce [animation-delay:0.2s] mx-0.5"></div>
            </div>
          </div>

          <div className="flex-1 overflow-hidden font-pixel">
            <motion.h3 
              key={currentTrack.title}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="text-3xl font-black text-white uppercase tracking-tighter leading-none"
            >
              {currentTrack.title}
            </motion.h3>
            <motion.p 
              key={currentTrack.artist}
              initial={{ x: -10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-sm text-fuchsia-500 uppercase tracking-widest mt-1"
            >
              BY::{currentTrack.artist}
            </motion.p>
            <div className="mt-4 flex gap-1.5 h-1.5 w-full">
              {Array.from({ length: 8 }).map((_, i) => (
                <div 
                  key={i} 
                  className={`flex-1 ${i < (progress / 12.5) ? 'bg-fuchsia-500' : 'bg-white/5'}`}
                  style={{ 
                    backgroundColor: i < (progress / 12.5) ? currentTrack.color : '',
                    boxShadow: i < (progress / 12.5) ? `0 0 10px ${currentTrack.color}` : 'none'
                  }}
                ></div>
              ))}
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between font-mono">
            <span className="text-[10px] text-fuchsia-400">POS::0:{Math.floor(progress * 0.3).toString().padStart(2, '0')}</span>
            <div className="flex items-center gap-8">
              <button 
                onClick={handlePrev}
                className="text-white/20 hover:text-cyan-400 transition-colors cursor-crosshair scale-125"
              >
                <SkipBack size={24} />
              </button>
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-16 h-16 bg-white text-black flex items-center justify-center hover:bg-cyan-400 active:bg-fuchsia-500 transition-all shadow-[5px_5px_0_#999]"
                style={{ clipPath: 'polygon(10% 0, 100% 0, 90% 100%, 0 100%)' }}
              >
                {isPlaying ? <Pause size={32} /> : <Play size={32} className="translate-x-1" />}
              </button>
              <button 
                onClick={handleNext}
                className="text-white/20 hover:text-cyan-400 transition-colors cursor-crosshair scale-125"
              >
                <SkipForward size={24} />
              </button>
            </div>
            <span className="text-[10px] text-cyan-400">END::3:00</span>
          </div>
        </div>

        {/* Small Volume/Icon */}
        <div className="flex items-center justify-between pt-4 border-t-2 border-white/5">
          <div className="flex items-center gap-3">
            <Volume2 size={16} className="text-white/40" />
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className={`w-3 h-1 ${i < 4 ? 'bg-cyan-500' : 'bg-white/10'}`}></div>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3 font-pixel">
            <span className="text-sm text-white/20 uppercase tracking-tighter">SIG_OS_V4</span>
            <Music size={16} className="text-white/10 animate-spin-slow" />
          </div>
        </div>
      </div>
    </div>
  );
}

