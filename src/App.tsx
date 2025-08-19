import React, { useState, useEffect } from 'react';
import { AlarmClock, Timer, Watch as Stopwatch, Cloud, Sun, Moon, CloudRain } from 'lucide-react';
import AlarmComponent from './components/AlarmComponent';
import StopwatchComponent from './components/StopwatchComponent';
import TimerComponent from './components/TimerComponent';
import WeatherComponent from './components/WeatherComponent';

type OrientationType = 'portrait-primary' | 'landscape-primary' | 'portrait-secondary' | 'landscape-secondary';

function App() {
  const [orientation, setOrientation] = useState<OrientationType>('portrait-primary');
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const handleOrientationChange = () => {
      setIsTransitioning(true);
      
      setTimeout(() => {
        // Get the current orientation
        const currentOrientation = screen.orientation?.type as OrientationType || 'portrait-primary';
        setOrientation(currentOrientation);
        
        setTimeout(() => {
          setIsTransitioning(false);
        }, 150);
      }, 150);
    };

    // Initial orientation check
    if (screen.orientation) {
      setOrientation(screen.orientation.type as OrientationType);
    }

    // Listen for orientation changes
    screen.orientation?.addEventListener('change', handleOrientationChange);
    window.addEventListener('orientationchange', handleOrientationChange);

    return () => {
      screen.orientation?.removeEventListener('change', handleOrientationChange);
      window.removeEventListener('orientationchange', handleOrientationChange);
    };
  }, []);

  const getFeatureForOrientation = () => {
    switch (orientation) {
      case 'portrait-primary':
        return {
          component: <AlarmComponent />,
          title: 'Alarm Clock',
          icon: <AlarmClock className="w-6 h-6" />,
          gradient: 'from-blue-400 to-purple-600'
        };
      case 'landscape-primary':
        return {
          component: <StopwatchComponent />,
          title: 'Stopwatch',
          icon: <Timer className="w-6 h-6" />,
          gradient: 'from-green-400 to-blue-500'
        };
      case 'portrait-secondary':
        return {
          component: <TimerComponent />,
          title: 'Timer',
          icon: <Stopwatch className="w-6 h-6" />,
          gradient: 'from-orange-400 to-red-500'
        };
      case 'landscape-secondary':
        return {
          component: <WeatherComponent />,
          title: 'Weather',
          icon: <Cloud className="w-6 h-6" />,
          gradient: 'from-cyan-400 to-blue-600'
        };
      default:
        return {
          component: <AlarmComponent />,
          title: 'Alarm Clock',
          icon: <AlarmClock className="w-6 h-6" />,
          gradient: 'from-blue-400 to-purple-600'
        };
    }
  };

  const currentFeature = getFeatureForOrientation();

  return (
    <div className={`min-h-screen bg-gradient-to-br ${currentFeature.gradient} transition-all duration-500 ease-in-out`}>
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-black/10 backdrop-blur-0">
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
      </div>
      
      {/* Main Content */}
      <div className={`relative z-10 min-h-screen flex flex-col transition-all duration-300 ${isTransitioning ? 'opacity-50 scale-95' : 'opacity-100 scale-100'}`}>
        {/* Header */}
        <header className="p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-lg bg-white/20 backdrop-blur-sm border border-white/20">
                {currentFeature.icon}
              </div>
              <div>
                <h1 className="text-white text-xl sm:text-2xl font-bold">
                  {currentFeature.title}
                </h1>
                <p className="text-white/80 text-sm">
                  {orientation.replace('-', ' ').replace('primary', '').replace('secondary', 'inverted')}
                </p>
              </div>
            </div>
            
            {/* Orientation Indicator */}
            <div className="flex flex-col items-center space-y-1">
              <div className="w-8 h-12 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg flex items-center justify-center">
                <div className={`w-2 h-6 bg-white rounded-full transition-transform duration-300 ${
                  orientation.includes('landscape') ? 'rotate-90' : 'rotate-0'
                } ${orientation.includes('secondary') ? 'scale-y-[-1]' : ''}`}></div>
              </div>
              <span className="text-white/60 text-xs">Device</span>
            </div>
          </div>
        </header>

        {/* Feature Content */}
        <main className="flex-1 p-4 sm:p-6 flex items-center justify-center">
          <div className="w-full max-w-md">
            {currentFeature.component}
          </div>
        </main>

        {/* Footer with Instructions */}
        <footer className="p-4 text-center">
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-3">
            <p className="text-white/80 text-sm">
              Rotate your device to switch between features
            </p>
            <div className="flex justify-center space-x-4 mt-2 text-xs text-white/60">
              <span>📱 Alarm</span>
              <span>🔄 Stopwatch</span>
              <span>⏰ Timer</span>
              <span>🌤️ Weather</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;