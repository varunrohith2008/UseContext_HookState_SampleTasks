import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaHome, FaCalculator, FaKeyboard, FaUserLock, FaEye, FaHistory, FaExchangeAlt, FaEraser, FaStopwatch, FaWpforms, FaMobileAlt } from 'react-icons/fa';

const tasks = [
    { path: '/task-2', name: 'Global Counter', icon: <FaCalculator /> },
    { path: '/task-3', name: 'Remote Focus', icon: <FaKeyboard /> },
    { path: '/task-4', name: 'Auth System', icon: <FaUserLock /> },
    { path: '/task-5', name: 'Global Render Count', icon: <FaEye /> },
    { path: '/task-6', name: 'Input History', icon: <FaHistory /> },
    { path: '/task-7', name: 'Ref vs State', icon: <FaExchangeAlt /> },
    { path: '/task-8', name: 'Auto-Clear Input', icon: <FaEraser /> },
    { path: '/task-9', name: 'Comp Render Count', icon: <FaEye /> },
    { path: '/task-10', name: 'Timer Ref', icon: <FaStopwatch /> },
    { path: '/task-11', name: 'Prev Form', icon: <FaWpforms /> },
    { path: '/task-12', name: 'Email Form', icon: <FaWpforms /> },
    { path: '/task-13', name: 'Login Render', icon: <FaUserLock /> },
    { path: '/task-14', name: 'Register Debounce', icon: <FaUserLock /> },
    { path: '/task-15', name: 'Feedback Timer', icon: <FaStopwatch /> },
    { path: '/task-16', name: 'Phone Comparer', icon: <FaMobileAlt /> },
    { path: '/task-17', name: 'Multi Focus', icon: <FaKeyboard /> },
];

const Sidebar = () => {
    return (
        <aside className="w-64 bg-white dark:bg-dark-800 border-r border-gray-200 dark:border-dark-700 flex flex-col h-screen fixed left-0 top-0 overflow-y-auto transition-colors duration-300">
            <div className="p-6 border-b border-gray-200 dark:border-dark-700">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-brand-600 to-accent-600 bg-clip-text text-transparent">
                    React Hooks
                </h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Advanced Examples</p>
            </div>

            <nav className="flex-1 p-4 space-y-1">
                {/* Dashboard Removed */}

                <div className="pt-4 pb-2 px-4 text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                    Tasks
                </div>

                {tasks.map((task) => (
                    <NavLink
                        key={task.path}
                        to={task.path}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-all duration-200 ${isActive
                                ? 'bg-brand-50 text-brand-700 dark:bg-brand-900/20 dark:text-brand-400 font-medium'
                                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-dark-700 hover:text-gray-900 dark:hover:text-gray-200'
                            }`
                        }
                    >
                        <span className="text-lg opacity-70">{task.icon}</span>
                        {task.name}
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
};

export default Sidebar;
