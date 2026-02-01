import React, { useState, useRef } from 'react';
import { FaPlay, FaPause, FaStop } from 'react-icons/fa';

const TimerTask = () => {
    const [seconds, setSeconds] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const intervalRef = useRef(null);

    const startTimer = () => {
        if (isRunning) return;

        setIsRunning(true);
        intervalRef.current = setInterval(() => {
            setSeconds(prev => prev + 1);
        }, 1000);
    };

    const stopTimer = () => {
        if (!isRunning) return;

        clearInterval(intervalRef.current);
        intervalRef.current = null;
        setIsRunning(false);
    };

    const resetTimer = () => {
        stopTimer();
        setSeconds(0);
    };

    return (
        <div className="max-w-xl mx-auto animate-slide-up text-center">
            <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">Timer (Interval Ref)</h2>

            <div className="p-8 bg-white dark:bg-dark-800 rounded-3xl shadow-sm border border-gray-100 dark:border-dark-700 relative overflow-hidden">
                {/* Background Decorative */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500 blur-3xl opacity-10 rounded-full"></div>

                <div className="text-8xl font-mono font-bold text-gray-800 dark:text-white mb-8 tabular-nums tracking-tighter">
                    {new Date(seconds * 1000).toISOString().substr(11, 8)}
                </div>

                <div className="flex justify-center gap-4">
                    {!isRunning ? (
                        <button
                            onClick={startTimer}
                            className="flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl transition-all shadow-lg shadow-green-200 dark:shadow-none hover:shadow-xl hover:-translate-y-0.5"
                        >
                            <FaPlay /> Start
                        </button>
                    ) : (
                        <button
                            onClick={stopTimer}
                            className="flex items-center gap-2 px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl transition-all shadow-lg shadow-orange-200 dark:shadow-none hover:shadow-xl hover:-translate-y-0.5"
                        >
                            <FaPause /> Pause
                        </button>
                    )}

                    <button
                        onClick={resetTimer}
                        className="flex items-center gap-2 px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl transition-all shadow-lg shadow-red-200 dark:shadow-none hover:shadow-xl hover:-translate-y-0.5"
                    >
                        <FaStop /> Reset
                    </button>
                </div>

                <p className="mt-8 text-xs text-gray-400">
                    The Interval ID is stored in <code>useRef</code> so it persists across renders without triggering them.
                </p>
            </div>
        </div>
    );
};

export default TimerTask;
