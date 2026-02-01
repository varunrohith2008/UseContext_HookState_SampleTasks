import React from 'react';
import { useGlobal } from '../context/GlobalContext';
import { FaPlus, FaMinus } from 'react-icons/fa';

const Task2_GlobalCounter = () => {
    const { globalCount, setGlobalCount } = useGlobal();

    return (
        <div className="max-w-4xl mx-auto animate-slide-up">
            <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">Global Counter (Context)</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Display Component */}
                <div className="p-6 bg-gradient-to-br from-brand-500 to-accent-600 rounded-2xl shadow-lg text-white flex flex-col justify-between">
                    <div>
                        <h3 className="text-lg font-medium opacity-90">Display Component</h3>
                        <p className="text-sm opacity-70 mt-1">Reads from Context</p>
                    </div>
                    <div className="text-6xl font-bold mt-4 tracking-tight">{globalCount}</div>
                </div>

                {/* Controls Component */}
                <div className="p-6 bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-700">
                    <h3 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-200">Control Component</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
                        Modifies global state. Does not receive props.
                    </p>

                    <div className="flex gap-3">
                        <button
                            onClick={() => setGlobalCount(c => c + 1)}
                            className="flex items-center gap-2 px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg transition-colors shadow-brand-sm"
                        >
                            <FaPlus size={12} /> Increment
                        </button>
                        <button
                            onClick={() => setGlobalCount(c => c - 1)}
                            className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-dark-700 hover:bg-gray-200 dark:hover:bg-dark-600 text-gray-700 dark:text-gray-200 rounded-lg transition-colors"
                        >
                            <FaMinus size={12} /> Decrement
                        </button>
                    </div>
                </div>

            </div>

            <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300 rounded-lg border border-blue-100 dark:border-blue-800/30 text-sm">
                <span className="font-semibold">How it works:</span> State is held in <code className="bg-white dark:bg-dark-900 px-1 py-0.5 rounded">GlobalContext</code>.
            </div>
        </div>
    );
};

export default Task2_GlobalCounter;
