/* eslint-disable */
import React, { useState, useRef } from 'react';

const PrevSubmittedTask = () => {
    const [name, setName] = useState('');
    const [currentName, setCurrentName] = useState('');
    const prevNameRef = useRef('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name.trim()) return;

        // Before updating current, save it to ref? 
        // Or does the task mean "Track previously submitted name"?
        // "form that tracks and displays the previously submitted name using useRef and useEffect"

        // Let's store the current "active" name submission in state to show it.
        // And store the *prior* one in Ref.

        prevNameRef.current = currentName;
        setCurrentName(name);
        setName('');
    };

    return (
        <div className="max-w-md mx-auto animate-slide-up">
            <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">Previous Submission</h2>

            <div className="p-8 bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-700">
                <form onSubmit={handleSubmit} className="mb-8">
                    <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Name</label>
                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="flex-1 px-4 py-2 border border-gray-300 dark:border-dark-600 rounded-lg focus:ring-2 focus:ring-brand-500 dark:bg-dark-900 dark:text-white"
                        />
                        <button
                            type="submit"
                            className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg transition-colors"
                        >
                            Submit
                        </button>
                    </div>
                </form>

                <div className="space-y-4">
                    <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-100 dark:border-green-800/30">
                        <h4 className="text-xs font-semibold text-green-600 dark:text-green-300 uppercase tracking-wider mb-1">Current Name</h4>
                        <div className="text-lg font-bold text-gray-900 dark:text-white h-7">{currentName}</div>
                    </div>

                    <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
                        <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Previously Submitted</h4>
                        <div className="text-lg font-bold text-gray-700 dark:text-gray-300 h-7">{prevNameRef.current}</div>
                        <div className="text-xs text-gray-400 mt-1">Stored in useRef</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PrevSubmittedTask;
