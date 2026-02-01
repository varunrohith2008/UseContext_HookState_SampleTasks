/* eslint-disable */
import React, { useState, useRef, useEffect } from 'react';

const RenderCountTask = () => {
    const [count, setCount] = useState(0);
    const renderCountRef = useRef(1); // Start at 1 for initial render

    useEffect(() => {
        renderCountRef.current += 1; // Increment after every render
    });

    return (
        <div className="max-w-4xl mx-auto animate-slide-up">
            <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">Component Render Count</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-700">
                    <h3 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-200">Interactive State</h3>
                    <div className="text-4xl font-bold text-brand-600 dark:text-brand-400 mb-4">{count}</div>
                    <button
                        onClick={() => setCount(c => c + 1)}
                        className="px-6 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg transition-colors"
                    >
                        Update State
                    </button>
                </div>

                <div className="p-6 bg-yellow-50 dark:bg-yellow-900/20 rounded-2xl border border-yellow-100 dark:border-yellow-800/30">
                    <h3 className="text-lg font-semibold mb-4 text-yellow-800 dark:text-yellow-300">Render Count (Ref)</h3>
                    <div className="text-4xl font-bold text-yellow-600 dark:text-yellow-400 mb-2">
                        {renderCountRef.current}
                    </div>
                    <p className="text-sm text-yellow-700 dark:text-yellow-500/70">
                        This number increments every time the component renders (via useEffect).
                        Note: The displayed number might lag by 1 cycle visually.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default RenderCountTask;
