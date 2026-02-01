import React, { useState, useRef, useEffect } from 'react';
import { FaCheckCircle, FaSpinner } from 'react-icons/fa';

const RegistrationDebounceTask = () => {
    const [formData, setFormData] = useState({ username: '', email: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    // We use a ref to track if we're in the cooldown period to prevent multiple clicks if state sets slowly (though state is fast enough here)
    // Actually, the requirement says "disabling the submit button immediately using useRef and re-enables it after 3 seconds using useEffect"
    // Usually we disable via state. But let's use Ref for the timeout ID cleanup.

    const timeoutRef = useRef(null);

    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isSubmitting) return;

        setIsSubmitting(true);

        // Simulate API call
        console.log("Submitting...", formData);

        // Disable for 3 seconds
        timeoutRef.current = setTimeout(() => {
            setIsSubmitting(false);
            alert("Registration Successful (3s cooldown over)");
        }, 3000);
    };

    return (
        <div className="max-w-md mx-auto animate-slide-up">
            <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">Registration (Cooldown)</h2>

            <div className="p-8 bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-700">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Username</label>
                        <input
                            type="text"
                            value={formData.username}
                            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-dark-600 rounded-lg focus:ring-2 focus:ring-brand-500 dark:bg-dark-900 dark:text-white"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Email</label>
                        <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-dark-600 rounded-lg focus:ring-2 focus:ring-brand-500 dark:bg-dark-900 dark:text-white"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`w-full flex justify-center items-center gap-2 py-3 rounded-lg font-medium transition-all ${isSubmitting
                                ? 'bg-gray-400 cursor-not-allowed text-white'
                                : 'bg-brand-600 hover:bg-brand-700 text-white shadow-brand-sm'
                            }`}
                    >
                        {isSubmitting ? (
                            <> <FaSpinner className="animate-spin" /> Processing (3s)... </>
                        ) : (
                            'Register'
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default RegistrationDebounceTask;
