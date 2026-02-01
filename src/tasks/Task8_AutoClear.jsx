import React, { useRef, useState } from 'react';
import { FaPaperPlane } from 'react-icons/fa';

const AutoClearTask = () => {
    const [text, setText] = useState("");
    const inputRef = useRef(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text.trim()) return;

        // Simulate submission
        const submittedValue = text;
        alert(`Submitted: ${submittedValue}`);

        // Clear state
        setText("");

        // Focus back using ref
        if (inputRef.current) {
            inputRef.current.focus();
        }
    };

    return (
        <div className="max-w-xl mx-auto animate-slide-up">
            <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">Auto-Clear & Focus</h2>

            <div className="p-8 bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-700">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <label className="block text-sm font-medium text-gray-600 dark:text-gray-400">
                        Enter Message (Submit to clear & focus)
                    </label>
                    <div className="flex gap-2">
                        <input
                            ref={inputRef}
                            type="text"
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            className="flex-1 px-4 py-2 border border-gray-300 dark:border-dark-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 dark:bg-dark-900 dark:text-white transition-all"
                            placeholder="Type here..."
                        />
                        <button
                            type="submit"
                            className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors flex items-center gap-2"
                        >
                            <FaPaperPlane /> Send
                        </button>
                    </div>
                </form>

                <p className="mt-4 text-xs text-gray-400">
                    Not only does `setText("")` clear the value, but `current.focus()` puts the cursor back for rapid entry.
                </p>
            </div>
        </div>
    );
};

export default AutoClearTask;
