import React from 'react';
import { useGlobal } from '../context/GlobalContext';
import { FaBullseye } from 'react-icons/fa';

const Task3_RemoteFocus = () => {
    const { focusInputRef } = useGlobal();

    const handleFocus = () => {
        if (focusInputRef.current) {
            focusInputRef.current.focus();
            focusInputRef.current.classList.add('ring-4', 'ring-offset-2');
            setTimeout(() => {
                focusInputRef.current.classList.remove('ring-4', 'ring-offset-2');
            }, 500);
        }
    };

    return (
        <div className="max-w-4xl mx-auto animate-slide-up">
            <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">Remote Focus (Shared Ref)</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Input Component */}
                <div className="p-6 bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-700">
                    <h3 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-200">Target Input</h3>
                    <input
                        ref={focusInputRef}
                        type="text"
                        placeholder="I am the target..."
                        className="w-full px-4 py-2 border border-gray-300 dark:border-dark-600 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 dark:bg-dark-900 dark:text-gray-100 transition-all"
                    />
                    <p className="text-xs text-gray-500 mt-2">
                        This input's ref is stored in GlobalContext.
                    </p>
                </div>

                {/* Button Component */}
                <div className="p-6 bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-700 flex flex-col justify-center items-start">
                    <h3 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-200">Remote Control</h3>
                    <button
                        onClick={handleFocus}
                        className="flex items-center gap-2 px-6 py-3 bg-accent-600 hover:bg-accent-700 text-white rounded-lg transition-all shadow-brand-sm transform hover:scale-105 active:scale-95"
                    >
                        <FaBullseye /> Focus the Input
                    </button>
                    <p className="text-xs text-gray-500 mt-3">
                        Clicking this accesses the ref from Context and calls .focus()
                    </p>
                </div>

            </div>
        </div>
    );
};

export default Task3_RemoteFocus;
