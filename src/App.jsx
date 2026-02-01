import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Context Providers
import { ThemeProvider } from './context/ThemeContext';
import { GlobalProvider } from './context/GlobalContext';
import { AuthProvider } from './context/AuthContext';

// Layout
import MainLayout from './components/MainLayout';
// Dashboard removed

// Features (Simplified)
import Task2_GlobalCounter from './tasks/Task2_GlobalCounter';
import Task3_RemoteFocus from './tasks/Task3_RemoteFocus';
import Task4_AuthSystem from './tasks/Task4_AuthSystem';
import Task5_GlobalRender from './tasks/Task5_GlobalRender';
import Task6_InputHistory from './tasks/Task6_InputHistory';
import Task7_RefVsState from './tasks/Task7_RefVsState';
import Task8_AutoClear from './tasks/Task8_AutoClear';
import Task9_RenderCount from './tasks/Task9_RenderCount';
import Task10_Timer from './tasks/Task10_Timer';
import Task11_PrevSubmission from './tasks/Task11_PrevSubmission';
import Task12_EmailForm from './tasks/Task12_EmailForm';
import Task13_LoginRender from './tasks/Task13_LoginRender';
import Task14_Registration from './tasks/Task14_Registration';
import Task15_FeedbackTimer from './tasks/Task15_FeedbackTimer';
import Task16_PhoneDiff from './tasks/Task16_PhoneDiff';
import Task17_MultiFocus from './tasks/Task17_MultiFocus';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <GlobalProvider>
          <Routes>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<Navigate to="task-2" replace />} />
              <Route path="task-2" element={<Task2_GlobalCounter />} />
              <Route path="task-3" element={<Task3_RemoteFocus />} />
              <Route path="task-4" element={<Task4_AuthSystem />} />
              <Route path="task-5" element={<Task5_GlobalRender />} />
              <Route path="task-6" element={<Task6_InputHistory />} />
              <Route path="task-7" element={<Task7_RefVsState />} />
              <Route path="task-8" element={<Task8_AutoClear />} />
              <Route path="task-9" element={<Task9_RenderCount />} />
              <Route path="task-10" element={<Task10_Timer />} />
              <Route path="task-11" element={<Task11_PrevSubmission />} />
              <Route path="task-12" element={<Task12_EmailForm />} />
              <Route path="task-13" element={<Task13_LoginRender />} />
              <Route path="task-14" element={<Task14_Registration />} />
              <Route path="task-15" element={<Task15_FeedbackTimer />} />
              <Route path="task-16" element={<Task16_PhoneDiff />} />
              <Route path="task-17" element={<Task17_MultiFocus />} />
            </Route>
          </Routes>
        </GlobalProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
