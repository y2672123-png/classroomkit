import React, { useState, useEffect, useRef } from 'react';
import { Timer, Play, Pause, RotateCcw, Bell } from 'lucide-react';

const ClassTimer: React.FC = () => {
  const [duration, setDuration] = useState<number>(5); // Default 5 minutes
  const [timeLeft, setTimeLeft] = useState<number>(5 * 60);
  const [isActive, setIsActive] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  
  // Convert seconds to MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    let interval: number | undefined;

    if (isActive && timeLeft > 0) {
      interval = window.setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
      setIsFinished(true);
      playAlarm();
    }

    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const startTimer = () => {
    setIsActive(true);
    setIsFinished(false);
  };

  const pauseTimer = () => setIsActive(false);

  const resetTimer = () => {
    setIsActive(false);
    setIsFinished(false);
    setTimeLeft(duration * 60);
  };

  const handleDurationChange = (newDuration: number) => {
    setDuration(newDuration);
    setTimeLeft(newDuration * 60);
    setIsActive(false);
    setIsFinished(false);
  };

  // Web Audio API for simple beep alarm
  const playAlarm = () => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      
      const ctx = audioContextRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(880, ctx.currentTime); // High A
      oscillator.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.5); // Drop pitch
      
      // Beep-Beep-Beep pattern
      gainNode.gain.setValueAtTime(0.5, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
      
      oscillator.start();
      oscillator.stop(ctx.currentTime + 3); // Play for 3 seconds total (simple version)
      
      // Create a pulsating rhythm
      const pulse = setInterval(() => {
          if(!ctx) return;
           const osc2 = ctx.createOscillator();
           const gain2 = ctx.createGain();
           osc2.connect(gain2);
           gain2.connect(ctx.destination);
           osc2.frequency.setValueAtTime(880, ctx.currentTime);
           gain2.gain.setValueAtTime(0.5, ctx.currentTime);
           gain2.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
           osc2.start();
           osc2.stop(ctx.currentTime + 0.3);
      }, 1000);

      setTimeout(() => clearInterval(pulse), 4000);

    } catch (e) {
      console.error("Audio play failed", e);
    }
  };

  const predefinedTimes = [1, 3, 5, 10, 15, 30, 45, 60];

  return (
    <div className="max-w-2xl mx-auto">
      <div className={`
        bg-white p-8 rounded-3xl shadow-lg border transition-colors duration-500
        ${isFinished ? 'border-red-400 shadow-red-100' : 'border-slate-200'}
      `}>
        <div className="flex items-center justify-center mb-8">
          <div className={`p-3 rounded-full ${isFinished ? 'bg-red-100 text-red-600 animate-bounce' : 'bg-amber-100 text-amber-600'}`}>
            {isFinished ? <Bell size={32} /> : <Timer size={32} />}
          </div>
        </div>

        {/* Time Display */}
        <div className="text-center mb-10">
          <div className={`
            font-mono text-8xl sm:text-9xl font-bold tracking-tighter mb-4 tabular-nums
            ${isFinished ? 'text-red-500 animate-pulse' : isActive ? 'text-amber-500' : 'text-slate-800'}
          `}>
            {formatTime(timeLeft)}
          </div>
          <div className="text-slate-400 font-medium text-lg">
            {isFinished ? "시간 종료!" : isActive ? "남은 시간" : "시간 설정 대기"}
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-center gap-4 mb-10">
          {!isActive ? (
            <button
              onClick={startTimer}
              className="flex items-center gap-2 px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white rounded-2xl text-xl font-bold transition-all transform hover:scale-105 shadow-md"
            >
              <Play fill="currentColor" /> 시작
            </button>
          ) : (
            <button
              onClick={pauseTimer}
              className="flex items-center gap-2 px-8 py-4 bg-slate-800 hover:bg-slate-900 text-white rounded-2xl text-xl font-bold transition-all transform hover:scale-105 shadow-md"
            >
              <Pause fill="currentColor" /> 일시정지
            </button>
          )}
          <button
            onClick={resetTimer}
            className="flex items-center gap-2 px-6 py-4 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-2xl text-xl font-bold transition-colors"
          >
            <RotateCcw /> 리셋
          </button>
        </div>

        {/* Quick Select */}
        <div className="border-t border-slate-100 pt-8">
            <p className="text-center text-slate-500 mb-4 font-medium">시간 선택 (분)</p>
            <div className="flex flex-wrap justify-center gap-2">
            {predefinedTimes.map((min) => (
                <button
                key={min}
                onClick={() => handleDurationChange(min)}
                className={`
                    px-4 py-2 rounded-lg font-semibold transition-all
                    ${duration === min && !isActive
                    ? 'bg-amber-100 text-amber-700 ring-2 ring-amber-500' 
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}
                `}
                >
                {min}분
                </button>
            ))}
            </div>
            
            <div className="mt-6 px-8">
                <input
                type="range"
                min="1"
                max="60"
                value={duration}
                onChange={(e) => handleDurationChange(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
            </div>
        </div>
      </div>
    </div>
  );
};

export default ClassTimer;