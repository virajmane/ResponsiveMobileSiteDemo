import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Plus, Minus } from 'lucide-react';

const TimerComponent: React.FC = () => {
  const [totalSeconds, setTotalSeconds] = useState(300); // Default 5 minutes
  const [remainingSeconds, setRemainingSeconds] = useState(300);
  const [isRunning, setIsRunning] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    let intervalId: NodeJS.Timeout;
    
    if (isRunning && remainingSeconds > 0) {
      intervalId = setInterval(() => {
        setRemainingSeconds(seconds => {
          if (seconds <= 1) {
            setIsRunning(false);
            setIsCompleted(true);
            // Simulate vibration and sound alert
            if (navigator.vibrate) {
              navigator.vibrate([200, 100, 200, 100, 200]);
            }
            // Play notification sound (if available)
            try {
              const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmceClyz5+CVQQ0PVqzn77BdGAg+ltryxnkpBSl+zPLaizsIGGS57OihUgwKTKXh8bllHgg2jdXzzn0vBSF1xe/gk0QNEF2049mvWBULRp/e8sFuIAU7k9n0v3YnBzCBzvDYjzoIHGi98OScTgwNU6bn7K1gGQY8ktjxynwrBSJ1xe/gk0QNEF2049mvWBULRp/e8sFuIAU7k9n0v3YnBzCBzvDYjzoIHGi98OScTgwNU6bn7K1gGQ');
              audio.play().catch(() => {}); // Ignore errors if audio fails
            } catch (e) {}
            return 0;
          }
          return seconds - 1;
        });
      }, 1000);
    }
    
    return () => clearInterval(intervalId);
  }, [isRunning, remainingSeconds]);

  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStartStop = () => {
    if (isCompleted) {
      handleReset();
      return;
    }
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setIsRunning(false);
    setRemainingSeconds(totalSeconds);
    setIsCompleted(false);
  };

  const adjustTime = (minutes: number) => {
    if (!isRunning) {
      const newTime = Math.max(60, totalSeconds + (minutes * 60)); // Minimum 1 minute
      setTotalSeconds(newTime);
      setRemainingSeconds(newTime);
      setIsCompleted(false);
    }
  };

  const setPresetTime = (minutes: number) => {
    if (!isRunning) {
      const seconds = minutes * 60;
      setTotalSeconds(seconds);
      setRemainingSeconds(seconds);
      setIsCompleted(false);
    }
  };

  const progress = totalSeconds > 0 ? ((totalSeconds - remainingSeconds) / totalSeconds) * 100 : 0;

  return (
    <div className="space-y-6">
      {/* Timer Display with Progress Ring */}
      <div className="text-center">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 relative">
          {/* Progress Ring */}
          <div className="relative w-48 h-48 mx-auto mb-4">
            <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 144 144">
              <circle
                cx="72"
                cy="72"
                r="64"
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="8"
                fill="none"
              />
              <circle
                cx="72"
                cy="72"
                r="64"
                stroke={isCompleted ? "#ef4444" : "#10b981"}
                strokeWidth="8"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 64}`}
                strokeDashoffset={`${2 * Math.PI * 64 * (1 - progress / 100)}`}
                className="transition-all duration-1000 ease-out"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className={`text-3xl sm:text-4xl font-mono font-bold mb-2 ${
                  isCompleted ? 'text-red-400 animate-pulse' : 'text-white'
                }`}>
                  {formatTime(remainingSeconds)}
                </div>
                <div className={`text-sm ${isCompleted ? 'text-red-300' : 'text-white/70'}`}>
                  {isCompleted ? 'Time\'s Up!' : isRunning ? 'Running' : 'Paused'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex space-x-4">
        <button
          onClick={handleStartStop}
          className={`flex-1 flex items-center justify-center space-x-2 py-4 rounded-xl font-semibold transition-all duration-200 active:scale-95 ${
            isCompleted
              ? 'bg-blue-500/20 border border-blue-400/30 text-blue-100 hover:bg-blue-500/30'
              : isRunning
              ? 'bg-red-500/20 border border-red-400/30 text-red-100 hover:bg-red-500/30'
              : 'bg-green-500/20 border border-green-400/30 text-green-100 hover:bg-green-500/30'
          }`}
        >
          {isCompleted ? (
            <>
              <RotateCcw className="w-6 h-6" />
              <span>New Timer</span>
            </>
          ) : isRunning ? (
            <>
              <Pause className="w-6 h-6" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="w-6 h-6" />
              <span>Start</span>
            </>
          )}
        </button>
        
        <button
          onClick={handleReset}
          className="px-6 py-4 bg-white/10 border border-white/20 text-white rounded-xl hover:bg-white/20 transition-all duration-200 active:scale-95"
        >
          <RotateCcw className="w-6 h-6" />
        </button>
      </div>

      {/* Time Adjustment */}
      {!isRunning && !isCompleted && (
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4">
          <h3 className="text-white font-semibold mb-4 text-center">Set Timer</h3>
          
          {/* Quick Presets */}
          <div className="grid grid-cols-4 gap-2 mb-4">
            {[1, 5, 10, 15, 20, 30, 45, 60].map((minutes) => (
              <button
                key={minutes}
                onClick={() => setPresetTime(minutes)}
                className={`py-2 px-3 text-sm rounded-lg transition-all active:scale-95 ${
                  totalSeconds === minutes * 60
                    ? 'bg-white/30 border border-white/40 text-white'
                    : 'bg-white/10 border border-white/20 text-white/80 hover:bg-white/20'
                }`}
              >
                {minutes}m
              </button>
            ))}
          </div>

          {/* Manual Adjustment */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => adjustTime(-1)}
              className="p-3 bg-white/10 border border-white/20 text-white rounded-lg hover:bg-white/20 transition-all active:scale-95"
            >
              <Minus className="w-5 h-5" />
            </button>
            
            <div className="text-center flex-1 mx-4">
              <div className="text-white text-lg font-mono">
                {formatTime(totalSeconds)}
              </div>
              <div className="text-white/60 text-sm">Current Setting</div>
            </div>
            
            <button
              onClick={() => adjustTime(1)}
              className="p-3 bg-white/10 border border-white/20 text-white rounded-lg hover:bg-white/20 transition-all active:scale-95"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Completion Animation */}
      {isCompleted && (
        <div className="text-center">
          <div className="animate-bounce text-4xl mb-2">🎉</div>
          <p className="text-white/80">Timer completed!</p>
          <p className="text-white/60 text-sm mt-1">Tap "New Timer" to start again</p>
        </div>
      )}
    </div>
  );
};

export default TimerComponent;