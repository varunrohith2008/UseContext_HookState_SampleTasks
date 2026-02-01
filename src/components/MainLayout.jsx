import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import { useTheme } from '../context/ThemeContext';
import { FaSun, FaMoon } from 'react-icons/fa';

const MainLayout = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-dark-900 transition-colors duration-300">
            <Sidebar />

            <main className="ml-64 p-8 min-h-screen">
                <header className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-semibold text-gray-800 dark:text-white">
                        Workspace
                    </h2>

                    <button
                        onClick={toggleTheme}
                        className="p-3 rounded-full bg-white dark:bg-dark-800 shadow-md hover:shadow-lg text-gray-600 dark:text-yellow-400 transition-all duration-300 border border-gray-100 dark:border-dark-700"
                        aria-label="Toggle Theme"
                    >
                        {theme === 'light' ? <FaMoon className="text-brand-600" /> : <FaSun />}
                    </button>
                </header>

                <div className="bg-white dark:bg-dark-800 rounded-3xl shadow-sm border border-gray-100 dark:border-dark-700 min-h-[calc(100vh-8rem)] p-8 transition-colors duration-300 relative overflow-hidden">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default MainLayout;
