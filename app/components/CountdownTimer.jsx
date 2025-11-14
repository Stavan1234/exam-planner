'use client';

import { useState, useEffect } from 'react';

export default function CountdownTimer({ endDate, onEditClick }) {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(endDate));
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    if (!endDate) {
      setIsExpired(false);
      setTimeLeft(null);
      return;
    }

    const timer = setInterval(() => {
      const time = calculateTimeLeft(endDate);
      setTimeLeft(time);
      
      if (time.total <= 0) {
        setIsExpired(true);
        clearInterval(timer);
      } else {
        setIsExpired(false);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [endDate]);

  if (!endDate || !timeLeft) {
    return (
      <div className="relative">
        <button
          onClick={onEditClick}
          className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all hover:scale-105"
        >
          Set Exam Date
        </button>
      </div>
    );
  }

  if (isExpired || timeLeft.total <= 0) {
    return (
      <div className="relative">
        <div className="px-6 py-4 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-xl shadow-2xl border-2 border-red-400 animate-pulse">
          <div className="text-center">
            <div className="text-2xl font-black mb-1">EXAM TIME!</div>
            <div className="text-sm font-semibold opacity-90">The countdown has ended</div>
          </div>
        </div>
        <button
          onClick={onEditClick}
          className="absolute -top-2 -right-2 w-6 h-6 bg-white text-red-600 rounded-full shadow-lg hover:bg-red-50 transition-colors flex items-center justify-center text-xs font-bold"
          title="Change date"
        >
          ✕
        </button>
      </div>
    );
  }

  return (
    <div className="relative">
      <div className="px-6 py-4 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white rounded-xl shadow-2xl border-2 border-purple-500/50 backdrop-blur-sm">
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1">
            <div className="text-xs font-semibold text-purple-300 mb-1 uppercase tracking-wider">
              Exam Countdown
            </div>
            <div className="flex items-center gap-3">
              {timeLeft.days > 0 && (
                <div className="text-center">
                  <div className="text-3xl font-black leading-none">{String(timeLeft.days).padStart(2, '0')}</div>
                  <div className="text-xs font-semibold text-purple-300 mt-1">DAYS</div>
                </div>
              )}
              <div className="text-center">
                <div className="text-3xl font-black leading-none">{String(timeLeft.hours).padStart(2, '0')}</div>
                <div className="text-xs font-semibold text-purple-300 mt-1">HOURS</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-black leading-none">{String(timeLeft.minutes).padStart(2, '0')}</div>
                <div className="text-xs font-semibold text-purple-300 mt-1">MINS</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-black leading-none text-purple-400">{String(timeLeft.seconds).padStart(2, '0')}</div>
                <div className="text-xs font-semibold text-purple-300 mt-1">SECS</div>
              </div>
            </div>
          </div>
          <button
            onClick={onEditClick}
            className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-lg flex items-center justify-center transition-colors"
            title="Change exam date"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

function calculateTimeLeft(endDate) {
  if (!endDate) return null;
  
  const now = new Date().getTime();
  const end = new Date(endDate).getTime();
  const difference = end - now;

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, total: 0 };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((difference % (1000 * 60)) / 1000),
    total: difference
  };
}

