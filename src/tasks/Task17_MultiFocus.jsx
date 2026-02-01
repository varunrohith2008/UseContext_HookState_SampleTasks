import React, { useRef } from 'react';
import { FaExclamationCircle } from 'react-icons/fa';

const MultiFocusTask = () => {
    const firstNameRef = useRef(null);
    const lastNameRef = useRef(null);
    const emailRef = useRef(null);
    const cityRef = useRef(null);
    const countryRef = useRef(null);

    const handleSubmit = (e) => {
        e.preventDefault();

        // Check fields in order and focus the first empty one
        const fields = [
            { ref: firstNameRef, name: "First Name" },
            { ref: lastNameRef, name: "Last Name" },
            { ref: emailRef, name: "Email" },
            { ref: cityRef, name: "City" },
            { ref: countryRef, name: "Country" }
        ];

        for (const field of fields) {
            if (!field.ref.current.value.trim()) {
                field.ref.current.focus();
                field.ref.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
                alert(`${field.name} is required!`);
                return;
            }
        }

        alert("All fields valid! Submitting...");
    };

    return (
        <div className="max-w-2xl mx-auto animate-slide-up pb-20">
            <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">Smart Error Focus</h2>

            <div className="p-8 bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-700">
                <p className="mb-6 text-sm text-gray-500">
                    Submit to auto-scroll and focus the first missing field using <code>useRef</code>.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">First Name</label>
                            <input ref={firstNameRef} type="text" className="w-full px-4 py-3 border border-gray-300 dark:border-dark-600 rounded-xl focus:ring-2 focus:ring-brand-500 dark:bg-dark-900 dark:text-white" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Last Name</label>
                            <input ref={lastNameRef} type="text" className="w-full px-4 py-3 border border-gray-300 dark:border-dark-600 rounded-xl focus:ring-2 focus:ring-brand-500 dark:bg-dark-900 dark:text-white" />
                        </div>
                    </div>

                    <div className="h-32 bg-gray-50 dark:bg-dark-900/50 rounded-xl flex items-center justify-center text-gray-400 text-sm border border-dashed border-gray-200 dark:border-dark-600">
                        Spacer to enable scrolling...
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Email Address</label>
                        <input ref={emailRef} type="email" className="w-full px-4 py-3 border border-gray-300 dark:border-dark-600 rounded-xl focus:ring-2 focus:ring-brand-500 dark:bg-dark-900 dark:text-white" />
                    </div>

                    <div className="h-32 bg-gray-50 dark:bg-dark-900/50 rounded-xl flex items-center justify-center text-gray-400 text-sm border border-dashed border-gray-200 dark:border-dark-600">
                        More scrolling content...
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">City</label>
                            <input ref={cityRef} type="text" className="w-full px-4 py-3 border border-gray-300 dark:border-dark-600 rounded-xl focus:ring-2 focus:ring-brand-500 dark:bg-dark-900 dark:text-white" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Country</label>
                            <input ref={countryRef} type="text" className="w-full px-4 py-3 border border-gray-300 dark:border-dark-600 rounded-xl focus:ring-2 focus:ring-brand-500 dark:bg-dark-900 dark:text-white" />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full py-4 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-bold text-lg shadow-brand-md transition-all mt-8"
                    >
                        Validate Form
                    </button>
                </form>
            </div>
        </div>
    );
};

export default MultiFocusTask;
