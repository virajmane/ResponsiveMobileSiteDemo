import React, { useState, useEffect } from 'react';
import { Play, Pause, Square, RotateCcw } from 'lucide-react';

interface Lap {
  id: number;
  time: number;
  lapTime: number;
}

const StopwatchComponent: React.FC = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState<Lap[]>([]);
  const [lastLapTime, setLastLapTime] = useState(0);

  useEffect(() => {
    let intervalId: NodeJS.Timeout;
    
    if (isRunning) {
      intervalId = setInterval(() => {
        setTime(time => time + 1);
      }, 10);
    }
    
    return () => clearInterval(intervalId);
  }, [isRunning]);

  const formatTime = (centiseconds: number): string => {
    const totalMilliseconds = centiseconds * 10;
    const minutes = Math.floor(totalMilliseconds / 60000);
    const seconds = Math.floor((totalMilliseconds % 60000) / 1000);
    const cs = Math.floor((totalMilliseconds % 1000) / 10);
    
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${cs.toString().padStart(2, '0')}`;
  };

  const handleStartStop = () => {
    setIsRunning(!isRunning);
  };

  const handleLap = () => {
    if (isRunning) {
      const lapTime = time - lastLapTime;
      const newLap: Lap = {
        id: laps.length + 1,
        time: time,
        lapTime: lapTime
      };
      setLaps([newLap, ...laps]);
      setLastLapTime(time);
    }
  };

  const handleReset = () => {
    setTime(0);
    setIsRunning(false);
    setLaps([]);
    setLastLapTime(0);
  };

  const getBestLap = () => {
    if (laps.length === 0) return null;
    return laps.reduce((best, lap) => lap.lapTime < best.lapTime ? lap : best);
  };

  const getWorstLap = () => {
    if (laps.length === 0) return null;
    return laps.reduce((worst, lap) => lap.lapTime > worst.lapTime ? lap : worst);
  };

  const bestLap = getBestLap();
  const worstLap = getWorstLap();

  return (
    <div className="space-y-6">
      {/* Main Timer Display */}
      <div className="text-center">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8">
          <div className="text-5xl sm:text-6xl font-mono font-bold text-white mb-4">
            {formatTime(time)}
          </div>
          <div className="text-white/70 text-lg">
            {isRunning ? 'Running' : 'Stopped'}
          </div>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex space-x-4">
        <button
          onClick={handleStartStop}
          className={`flex-1 flex items-center justify-center space-x-2 py-4 rounded-xl font-semibold transition-all duration-200 active:scale-95 ${
            isRunning
              ? 'bg-red-500/20 border border-red-400/30 text-red-100 hover:bg-red-500/30'
              : 'bg-green-500/20 border border-green-400/30 text-green-100 hover:bg-green-500/30'
          }`}
        >
          {isRunning ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
          <span>{isRunning ? 'Pause' : 'Start'}</span>
        </button>
        
        <button
          onClick={handleLap}
          disabled={!isRunning}
          className={`flex-1 flex items-center justify-center space-x-2 py-4 rounded-xl font-semibold transition-all duration-200 active:scale-95 ${
            isRunning
              ? 'bg-blue-500/20 border border-blue-400/30 text-blue-100 hover:bg-blue-500/30'
              : 'bg-white/5 border border-white/10 text-white/40 cursor-not-allowed'
          }`}
        >
          <Square className="w-6 h-6" />
          <span>Lap</span>
        </button>
        
        <button
          onClick={handleReset}
          className="px-6 py-4 bg-white/10 border border-white/20 text-white rounded-xl hover:bg-white/20 transition-all duration-200 active:scale-95"
        >
          <RotateCcw className="w-6 h-6" />
        </button>
      </div>

      {/* Lap Times */}
      {laps.length > 0 && (
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4">
          <h3 className="text-white font-semibold mb-3 text-center">Lap Times</h3>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {laps.map((lap) => (
              <div
                key={lap.id}
                className={`flex items-center justify-between p-3 rounded-lg transition-all ${
                  lap.id === bestLap?.id
                    ? 'bg-green-500/20 border border-green-400/30'
                    : lap.id === worstLap?.id
                    ? 'bg-red-500/20 border border-red-400/30'
                    : 'bg-white/5 border border-white/10'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <span className="text-white/70 text-sm font-mono">
                    Lap {lap.id}
                  </span>
                  {lap.id === bestLap?.id && (
                    <span className="text-green-400 text-xs bg-green-500/20 px-2 py-1 rounded-full">
                      Best
                    </span>
                  )}
                  {lap.id === worstLap?.id && laps.length > 1 && (
                    <span className="text-red-400 text-xs bg-red-500/20 px-2 py-1 rounded-full">
                      Worst
                    </span>
                  )}
                </div>
                <div className="text-right">
                  <div className="text-white font-mono">
                    {formatTime(lap.lapTime)}
                  </div>
                  <div className="text-white/50 text-sm font-mono">
                    {formatTime(lap.time)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default StopwatchComponent;