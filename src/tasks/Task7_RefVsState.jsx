/* eslint-disable */
import React, { useState, useRef } from 'react';
import { FaBolt, FaGhost } from 'react-icons/fa';

const RefVsStateTask = () => {
    const [stateCount, setStateCount] = useState(0);
    const refCount = useRef(0);

    const incrementState = () => {
        setStateCount(prev => prev + 1);
    };

    const incrementRef = () => {
        refCount.current += 1;
        console.log("Ref Current Value:", refCount.current);
        alert(`Ref value is now: ${refCount.current} (But UI won't update yet!)`);
    };

    return (
        <div className="max-w-4xl mx-auto animate-slide-up">
            <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">Ref vs State Comparison</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* State Section */}
                <div className="p-6 bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-brand-200 dark:border-brand-900 overflow-hidden relative">
                    <div className="absolute top-0 left-0 w-1 h-full bg-brand-500"></div>
                    <h3 className="text-xl font-bold text-brand-600 dark:text-brand-400 flex items-center gap-2">
                        <FaBolt /> useState
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 h-10">
                        Updating this triggers a re-render. The UI reflects the change immediately.
                    </p>

                    <div className="mt-6 text-5xl font-bold text-gray-900 dark:text-white mb-6">
                        {stateCount}
                    </div>

                    <button
                        onClick={incrementState}
                        className="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white rounded-lg transition-colors font-semibold shadow-brand-sm"
                    >
                        Increment State
                    </button>
                </div>

                {/* Ref Section */}
                <div className="p-6 bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-gray-200 dark:border-dark-700 overflow-hidden relative">
                    <div className="absolute top-0 left-0 w-1 h-full bg-gray-500"></div>
                    <h3 className="text-xl font-bold text-gray-600 dark:text-gray-300 flex items-center gap-2">
                        <FaGhost /> useRef
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 h-10">
                        Updating this does NOT trigger a re-render. Value changes silently.
                    </p>

                    <div className="mt-6 text-5xl font-bold text-gray-400 dark:text-gray-500 mb-6">
                        {refCount.current}
                    </div>

                    <button
                        onClick={incrementRef}
                        className="w-full py-3 bg-gray-200 dark:bg-dark-700 hover:bg-gray-300 dark:hover:bg-dark-600 text-gray-700 dark:text-gray-200 rounded-lg transition-colors font-semibold"
                    >
                        Increment Ref (Silent)
                    </button>
                </div>
            </div>

            <div className="mt-6 text-center text-sm text-gray-500">
                Tip: Click "Increment Ref" a few times, then "Increment State". You'll see the Ref value jump to current because the State update forced a re-render!
            </div>
        </div>
    );
};

export default RefVsStateTask;
