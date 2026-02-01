import React, { useState, useRef, useEffect } from 'react';

const PhoneDiffTask = () => {
    const [phone, setPhone] = useState("");
    const prevPhoneRef = useRef("");
    const [status, setStatus] = useState("Waiting...");

    useEffect(() => {
        if (prevPhoneRef.current === phone) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setStatus("Same as previous");
        } else {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setStatus("Value changed");
        }

        prevPhoneRef.current = phone;
    }, [phone]);

    return (
        <div className="max-w-md mx-auto animate-slide-up">
            <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">Phone Comparator</h2>

            <div className="p-8 bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-700">
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Phone Number</label>
                <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 text-lg border border-gray-300 dark:border-dark-600 rounded-xl focus:ring-2 focus:ring-brand-500 dark:bg-dark-900 dark:text-white mb-6"
                    placeholder="123-456-7890"
                />

                <div className={`p-4 rounded-xl border ${status === "Value changed"
                        ? "bg-yellow-50 dark:bg-yellow-900/20 border-yellow-100 dark:border-yellow-800 text-yellow-700 dark:text-yellow-400"
                        : "bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400"
                    }`}>
                    <div className="text-xs font-semibold uppercase tracking-wider mb-1">Status</div>
                    <div className="font-bold">{status}</div>
                </div>
            </div>
        </div>
    );
};

export default PhoneDiffTask;
