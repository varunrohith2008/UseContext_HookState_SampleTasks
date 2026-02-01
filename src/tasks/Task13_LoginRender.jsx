/* eslint-disable */
import React, { useState, useRef, useEffect } from 'react';

const LoginRenderTask = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const renderCountRef = useRef(0);

    useEffect(() => {
        renderCountRef.current += 1;
    });

    return (
        <div className="max-w-md mx-auto animate-slide-up">
            <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">Login Render Tracker</h2>

            <div className="p-8 bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-700 relative overflow-hidden">
                {/* Render Count Badge */}
                <div className="absolute top-4 right-4 flex flex-col items-end">
                    <span className="text-xs font-semibold text-gray-400 uppercase">Renders</span>
                    <span className="text-2xl font-bold text-red-500">{renderCountRef.current}</span>
                </div>

                <form className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Username</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-dark-600 rounded-lg focus:ring-2 focus:ring-brand-500 dark:bg-dark-900 dark:text-white"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-dark-600 rounded-lg focus:ring-2 focus:ring-brand-500 dark:bg-dark-900 dark:text-white"
                        />
                    </div>
                    <button type="button" className="w-full py-3 bg-brand-600 text-white rounded-lg font-medium opacity-50 cursor-not-allowed">
                        Login (Demo Only)
                    </button>
                </form>

                <p className="mt-6 text-xs text-gray-500">
                    Notice the render count increases on every keystroke because updating the input state triggers a re-render.
                </p>
            </div>
        </div>
    );
};

export default LoginRenderTask;
