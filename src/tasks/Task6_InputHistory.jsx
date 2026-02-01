/* eslint-disable */
import React, { useState, useEffect, useRef } from 'react';

const InputHistoryTask = () => {
    const [inputValue, setInputValue] = useState("");
    const prevValueRef = useRef("");

    useEffect(() => {
        prevValueRef.current = inputValue;
    }, [inputValue]); // Updates ref AFTER render

    return (
        <div className="max-w-4xl mx-auto animate-slide-up">
            <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">Input History (State vs Ref)</h2>

            <div className="p-8 bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-700 max-w-xl mx-auto">
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                    Type something...
                </label>
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    className="w-full px-4 py-3 text-lg border border-gray-300 dark:border-dark-600 rounded-xl focus:ring-4 focus:ring-brand-500/20 focus:border-brand-500 dark:bg-dark-900 dark:text-white transition-all mb-8"
                />

                <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800/30">
                        <h4 className="text-xs font-semibold text-blue-600 dark:text-blue-300 uppercase tracking-wider mb-1">Current Value</h4>
                        <div className="text-xl font-bold text-gray-900 dark:text-white break-all">"{inputValue}"</div>
                        <div className="text-xs text-gray-400 mt-2">useState</div>
                    </div>

                    <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                        <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Previous Value</h4>
                        <div className="text-xl font-bold text-gray-700 dark:text-gray-300 break-all">"{prevValueRef.current}"</div>
                        <div className="text-xs text-gray-400 mt-2">useRef (updated via useEffect)</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InputHistoryTask;
