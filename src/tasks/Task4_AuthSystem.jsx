/* eslint-disable react/prop-types */
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { FaSignInAlt, FaSignOutAlt } from 'react-icons/fa';

const Task4_AuthSystem = () => {
    const { user, login, logout } = useAuth();
    const [username, setUsername] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        if (username.trim()) {
            login(username);
            setUsername('');
        }
    };

    return (
        <div className="max-w-4xl mx-auto animate-slide-up">
            <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">Auth Persistence</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Status Component */}
                <div className="p-6 bg-gradient-to-r from-gray-800 to-gray-900 dark:from-black dark:to-gray-900 rounded-2xl shadow-lg text-white">
                    <h3 className="text-lg font-medium opacity-90 mb-2">Current Status</h3>
                    {user ? (
                        <div>
                            <div className="text-2xl font-bold text-green-400 mb-1">Logged In</div>
                            <div className="text-sm opacity-70">User: <span className="font-mono">{user.username}</span></div>
                            <div className="text-xs opacity-50 mt-1">Since: {new Date(user.loginTime).toLocaleTimeString()}</div>
                        </div>
                    ) : (
                        <div className="text-2xl font-bold text-red-400">Not Logged In</div>
                    )}
                </div>

                {/* Login/Logout Control */}
                <div className="p-6 bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-700">
                    {user ? (
                        <>
                            <h3 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-200">Actions</h3>
                            <button
                                onClick={logout}
                                className="w-full flex justify-center items-center gap-2 px-4 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
                            >
                                <FaSignOutAlt /> Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <h3 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-200">Login</h3>
                            <form onSubmit={handleLogin} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Username</label>
                                    <input
                                        type="text"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        className="w-full px-4 py-2 border border-gray-300 dark:border-dark-600 rounded-lg focus:ring-2 focus:ring-brand-500 dark:bg-dark-900 dark:text-white"
                                        placeholder="Enter any name..."
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="w-full flex justify-center items-center gap-2 px-4 py-3 bg-brand-600 hover:bg-brand-700 text-white rounded-lg transition-colors"
                                >
                                    <FaSignInAlt /> Login
                                </button>
                            </form>
                        </>
                    )}
                </div>

            </div>
        </div>
    );
};

export default Task4_AuthSystem;
