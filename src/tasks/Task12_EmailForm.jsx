import React, { useState, useRef } from 'react';
import { FaPaperPlane } from 'react-icons/fa';

const EmailFormTask = () => {
    const [email, setEmail] = useState('');
    const emailInputRef = useRef(null);

    const handleSubmit = (e) => {
        e.preventDefault(); // Prevents page refresh (Standard React behavior, but emphasizing it here)
        if (!email) return;

        alert(`Email submitted: ${email}`);

        setEmail('');

        // Auto-focus back
        if (emailInputRef.current) {
            emailInputRef.current.focus();
        }
    };

    return (
        <div className="max-w-md mx-auto animate-slide-up">
            <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">Email Subscription</h2>

            <div className="p-8 bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-700">
                <form onSubmit={handleSubmit}>
                    <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Subscribe to Newsletter</label>
                    <div className="relative">
                        <input
                            ref={emailInputRef}
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full pl-4 pr-12 py-3 border border-gray-300 dark:border-dark-600 rounded-xl focus:ring-2 focus:ring-purple-500 dark:bg-dark-900 dark:text-white transition-all shadow-sm"
                            placeholder="you@example.com"
                        />
                        <button
                            type="submit"
                            className="absolute right-2 top-1.5 p-1.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors shadow-sm"
                        >
                            <FaPaperPlane size={14} />
                        </button>
                    </div>
                    <p className="mt-4 text-xs text-gray-400">
                        Submitting clears the field and instantly refocuses the input using <code className="text-purple-500">useRef</code> so you can type the next one immediately.
                    </p>
                </form>
            </div>
        </div>
    );
};

export default EmailFormTask;
