'use client';

import { useState } from 'react';

export default function CountdownModal({ isOpen, onClose, currentDate, onSave }) {
  const [selectedDate, setSelectedDate] = useState(
    currentDate ? new Date(currentDate).toISOString().slice(0, 16) : ''
  );
  const [selectedTime, setSelectedTime] = useState(
    currentDate ? new Date(currentDate).toTimeString().slice(0, 5) : '09:00'
  );

  if (!isOpen) return null;

  const handleSave = () => {
    if (!selectedDate) {
      alert('Please select a date');
      return;
    }

    // Combine date and time
    const dateTime = new Date(`${selectedDate}T${selectedTime}`);
    onSave(dateTime.toISOString());
    onClose();
  };

  const handleClear = () => {
    onSave(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl border border-zinc-200 dark:border-zinc-800 w-full max-w-md mx-4" onClick={(e) => e.stopPropagation()}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
              Set Exam Date
            </h2>
            <button
              onClick={onClose}
              className="text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-2">
                Exam Date
              </label>
              <input
                type="datetime-local"
                value={selectedDate ? `${selectedDate}T${selectedTime}` : ''}
                onChange={(e) => {
                  const value = e.target.value;
                  if (value) {
                    const [date, time] = value.split('T');
                    setSelectedDate(date);
                    if (time) setSelectedTime(time);
                  }
                }}
                className="w-full px-4 py-3 rounded-lg border-2 border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-colors"
                min={new Date().toISOString().slice(0, 16)}
              />
            </div>

            {selectedDate && (
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
                <div className="text-sm font-semibold text-purple-900 dark:text-purple-100 mb-1">
                  Selected Date & Time:
                </div>
                <div className="text-lg font-bold text-purple-700 dark:text-purple-300">
                  {new Date(`${selectedDate}T${selectedTime}`).toLocaleString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-3 mt-6">
            <button
              onClick={handleClear}
              className="flex-1 px-4 py-3 bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 font-semibold rounded-lg hover:bg-zinc-300 dark:hover:bg-zinc-700 transition-colors"
            >
              Clear
            </button>
            <button
              onClick={handleSave}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold rounded-lg hover:from-purple-700 hover:to-blue-700 shadow-lg hover:shadow-xl transition-all"
            >
              Save Date
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

