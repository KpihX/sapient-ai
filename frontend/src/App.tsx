/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './components/Login';
import { DemoModeProvider } from './components/DemoModeContext';
import Home from './pages/Home';
import Inbox from './pages/Inbox';
import Tasks from './pages/Tasks';
import Calendar from './pages/Calendar';
import Settings from './pages/Settings';
import { AuthProvider, DemoAuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { GoogleCalendarProvider } from './contexts/GoogleCalendarContext';
import { TasksProvider } from './contexts/TasksContext';
import { SchedulePatchProvider } from './contexts/SchedulePatchContext';

function Gate() {
  const { user, loading, login } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-text-3 text-[13px]">
        Preparing your workspace…
      </div>
    );
  }
  if (!user) return <Login onLogin={login} />;
  return (
    <TasksProvider>
      <SchedulePatchProvider>
        <GoogleCalendarProvider>
          <Outlet />
        </GoogleCalendarProvider>
      </SchedulePatchProvider>
    </TasksProvider>
  );
}

/** Explicit /login target for demo-mode redirects. */
function LoginRoute() {
  const { user, loading, login } = useAuth();
  if (!loading && user) return <Navigate to="/" replace />;
  return <Login onLogin={login} />;
}

/** Public read-only workspace: static school data, no auth or backend required. */
function DemoApp() {
  return (
    <DemoAuthProvider>
      <TasksProvider>
        <SchedulePatchProvider>
          <GoogleCalendarProvider>
            <Outlet />
          </GoogleCalendarProvider>
        </SchedulePatchProvider>
      </TasksProvider>
    </DemoAuthProvider>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <DemoModeProvider>
          <Routes>
            <Route path="/demo" element={<DemoApp />}>
              <Route element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="inbox" element={<Inbox />} />
                <Route path="tasks" element={<Tasks />} />
                <Route path="calendar" element={<Calendar />} />
                <Route path="settings" element={<Settings />} />
                <Route path="*" element={<Navigate to="/demo" replace />} />
              </Route>
            </Route>
            <Route path="/login" element={<AuthProvider><LoginRoute /></AuthProvider>} />
            <Route path="/" element={<AuthProvider><Gate /></AuthProvider>}>
              <Route element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="inbox" element={<Inbox />} />
                <Route path="tasks" element={<Tasks />} />
                <Route path="calendar" element={<Calendar />} />
                <Route path="settings" element={<Settings />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Route>
          </Routes>
        </DemoModeProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}
