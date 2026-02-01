/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useRef } from 'react';

const GlobalContext = createContext();

export const GlobalProvider = ({ children }) => {
    // Task 2: Global Counter
    const [globalCount, setGlobalCount] = useState(0);

    // Task 3: Shared Ref for Input Focus
    const focusInputRef = useRef(null);

    // Task 5: Global Render Count using Ref (persists without re-render)
    const renderCountRef = useRef(0);

    // Helper to increment render count (just for demonstration, usually tracked via effect)
    const incrementRenderCount = () => {
        renderCountRef.current += 1;
    };

    return (
        <GlobalContext.Provider
            value={{
                globalCount,
                setGlobalCount,
                focusInputRef,
                renderCountRef,
                incrementRenderCount
            }}
        >
            {children}
        </GlobalContext.Provider>
    );
};

export const useGlobal = () => {
    const context = useContext(GlobalContext);
    if (!context) {
        throw new Error('useGlobal must be used within a GlobalProvider');
    }
    return context;
};
