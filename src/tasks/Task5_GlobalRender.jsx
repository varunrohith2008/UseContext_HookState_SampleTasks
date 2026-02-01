/* eslint-disable */
import React, { useState, useEffect } from 'react';
import { useGlobal } from '../context/GlobalContext';
import { FaSync } from 'react-icons/fa';

const GlobalRenderTask = () => {
    const { renderCountRef } = useGlobal();
    const [forceUpdate, setForceUpdate] = useState(0);

    // We want to increment the global render count whenever *this* component renders? 
    // Or is the requirement that the ref tracks renders of *any* component using it? 
    // Let's increment it here to demonstrate persistence.

    useEffect(() => {
        renderCountRef.current = renderCountRef.current + 1;
    }); // No dependency array = runs on every render

    return (
        <div className="max-w-4xl mx-auto animate-slide-up">
            <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">Global Render Count (Ref in Context)</h2>

            <div className="p-6 bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-700">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200">Render Tracker</h3>
                        <p className="text-sm text-gray-500">Persists across unmounts because it lives in Context.</p>
                    </div>
                    <div className="text-4xl font-mono font-bold text-brand-600 dark:text-brand-400">
                        {renderCountRef.current}
                    </div>
                </div>

                <button
                    onClick={() => setForceUpdate(c => c + 1)}
                    className="flex items-center gap-2 px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white rounded-lg transition-colors"
                >
                    <FaSync className={forceUpdate % 2 === 0 ? "animate-spin" : ""} /> Force Re-render
                </button>

                <p className="mt-4 text-xs text-orange-500 bg-orange-50 dark:bg-orange-900/20 p-2 rounded border border-orange-100 dark:border-orange-800/30">
                    Note: Because Ref updates don't trigger re-renders, the displayed number might lag by one cycle visually unless caused by a state update (like the button above).
                </p>
            </div>
        </div>
    );
};

export default GlobalRenderTask;
