import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Bell, BellOff } from 'lucide-react';

interface Alarm {
  id: string;
  time: string;
  label: string;
  enabled: boolean;
  days: string[];
}

const AlarmComponent: React.FC = () => {
  const [alarms, setAlarms] = useState<Alarm[]>([
    {
      id: '1',
      time: '07:00',
      label: 'Wake up',
      enabled: true,
      days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
    }
  ]);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showAddForm, setShowAddForm] = useState(false);
  const [newAlarm, setNewAlarm] = useState({
    time: '08:00',
    label: '',
    days: [] as string[]
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  };

  const addAlarm = () => {
    if (newAlarm.time && newAlarm.label) {
      const alarm: Alarm = {
        id: Date.now().toString(),
        time: newAlarm.time,
        label: newAlarm.label,
        enabled: true,
        days: newAlarm.days.length > 0 ? newAlarm.days : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
      };
      setAlarms([...alarms, alarm]);
      setNewAlarm({ time: '08:00', label: '', days: [] });
      setShowAddForm(false);
    }
  };

  const deleteAlarm = (id: string) => {
    setAlarms(alarms.filter(alarm => alarm.id !== id));
  };

  const toggleAlarm = (id: string) => {
    setAlarms(alarms.map(alarm => 
      alarm.id === id ? { ...alarm, enabled: !alarm.enabled } : alarm
    ));
  };

  const dayOptions = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <div className="space-y-6">
      {/* Digital Clock Display */}
      <div className="text-center">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6">
          <div className="text-4xl sm:text-5xl font-mono font-bold text-white mb-2">
            {formatTime(currentTime)}
          </div>
          <div className="text-white/70 text-lg">
            {currentTime.toLocaleDateString('en-US', { 
              weekday: 'long', 
              month: 'long', 
              day: 'numeric' 
            })}
          </div>
        </div>
      </div>

      {/* Alarms List */}
      <div className="space-y-3">
        {alarms.map((alarm) => (
          <div key={alarm.id} className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3">
                  <div className="text-2xl font-mono font-bold text-white">
                    {alarm.time}
                  </div>
                  <button
                    onClick={() => toggleAlarm(alarm.id)}
                    className={`p-1 rounded-full transition-colors ${
                      alarm.enabled ? 'text-green-400' : 'text-white/40'
                    }`}
                  >
                    {alarm.enabled ? <Bell className="w-5 h-5" /> : <BellOff className="w-5 h-5" />}
                  </button>
                </div>
                <div className="text-white/80 text-sm mt-1">{alarm.label}</div>
                <div className="flex space-x-1 mt-2">
                  {alarm.days.map((day) => (
                    <span key={day} className="text-xs bg-white/20 text-white px-2 py-1 rounded-full">
                      {day}
                    </span>
                  ))}
                </div>
              </div>
              <button
                onClick={() => deleteAlarm(alarm.id)}
                className="p-2 text-white/60 hover:text-red-400 transition-colors"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Alarm Button */}
      {!showAddForm ? (
        <button
          onClick={() => setShowAddForm(true)}
          className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 flex items-center justify-center space-x-2 text-white hover:bg-white/20 transition-all duration-200 active:scale-95"
        >
          <Plus className="w-5 h-5" />
          <span>Add Alarm</span>
        </button>
      ) : (
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 space-y-4">
          <div className="space-y-3">
            <input
              type="time"
              value={newAlarm.time}
              onChange={(e) => setNewAlarm({ ...newAlarm, time: e.target.value })}
              className="w-full bg-white/10 border border-white/20 rounded-lg p-3 text-white text-lg font-mono"
            />
            <input
              type="text"
              placeholder="Alarm label"
              value={newAlarm.label}
              onChange={(e) => setNewAlarm({ ...newAlarm, label: e.target.value })}
              className="w-full bg-white/10 border border-white/20 rounded-lg p-3 text-white placeholder-white/50"
            />
            <div className="flex flex-wrap gap-2">
              {dayOptions.map((day) => (
                <button
                  key={day}
                  onClick={() => {
                    const updatedDays = newAlarm.days.includes(day)
                      ? newAlarm.days.filter(d => d !== day)
                      : [...newAlarm.days, day];
                    setNewAlarm({ ...newAlarm, days: updatedDays });
                  }}
                  className={`px-3 py-2 rounded-lg text-sm transition-all ${
                    newAlarm.days.includes(day)
                      ? 'bg-white/30 text-white border border-white/40'
                      : 'bg-white/10 text-white/70 border border-white/20'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>
          <div className="flex space-x-3">
            <button
              onClick={addAlarm}
              className="flex-1 bg-white/20 text-white py-3 rounded-lg hover:bg-white/30 transition-all active:scale-95"
            >
              Save
            </button>
            <button
              onClick={() => setShowAddForm(false)}
              className="flex-1 bg-white/10 text-white py-3 rounded-lg hover:bg-white/20 transition-all active:scale-95"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AlarmComponent;