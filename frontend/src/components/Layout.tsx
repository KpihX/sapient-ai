import { useEffect, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutGrid,
  Inbox,
  CheckSquare,
  Calendar as CalendarIcon,
  Settings as SettingsIcon,
  LogOut,
  Eye,
  ArrowRight,
} from 'lucide-react';
import { DEMO_ROUTE } from '../config/runtime';
import { useAuth } from '../contexts/AuthContext';
import { useDemoMode } from './DemoModeContext';
import ThemeToggle from './ThemeToggle';
import SchedulePatchDialog from './SchedulePatchDialog';
import LiveEventToast from './LiveEventToast';
import LiveDebugPanel from './LiveDebugPanel';

export default function Layout() {
  const { user, logout } = useAuth();
  const { isDemo, signIn } = useDemoMode();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setDrawerOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  const base = isDemo ? DEMO_ROUTE : '';
  const navItems = [
    { to: `${base}/`, icon: LayoutGrid, label: 'Home', end: true },
    { to: `${base}/inbox`, icon: Inbox, label: 'Inbox', end: false },
    { to: `${base}/tasks`, icon: CheckSquare, label: 'To-do', end: false },
    { to: `${base}/calendar`, icon: CalendarIcon, label: 'Calendar', end: false },
    { to: `${base}/settings`, icon: SettingsIcon, label: 'Settings', end: false },
  ];

  const initials = user
    ? `${user.first_name?.[0] || user.login[0] || ''}${user.last_name?.[0] || ''}`.toUpperCase()
    : '';

  function handleLogout() {
    setMenuOpen(false);
    if (isDemo) {
      signIn();
      return;
    }
    logout();
    navigate('/', { replace: true });
  }

  return (
    <div className="flex flex-col min-h-screen">
      <div className="sticky top-0 z-20">
        <nav className="bg-surface border-b-[0.5px] border-border-strong flex items-center px-6 h-[52px] sapient-navbar">
          <div className="flex items-center gap-3 mr-8 shrink-0">
            <a href={base || '/'} className="flex items-center gap-3" aria-label="Sapient-AI home">
              <img
                src="/sapient-ai-logo.png"
                alt="Sapient-AI"
                className="h-8 w-8 rounded-[4px] object-contain"
              />
              <span className="font-display text-[20px] text-text-main tracking-[-0.3px]">Sapient-AI</span>
            </a>
          </div>

          <div className="flex gap-[2px] flex-1 sapient-desktop-nav">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `px-[14px] py-[6px] rounded-[4px] text-[13px] font-medium flex items-center gap-[6px] transition-colors duration-150 ${
                    isActive
                      ? 'bg-bg text-text-main font-semibold'
                      : 'text-text-2 hover:bg-bg hover:text-text-main'
                  }`
                }
              >
                <item.icon className="w-[15px] h-[15px] shrink-0" strokeWidth={1.5} />
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-[10px] ml-auto relative">
            <ThemeToggle />
            <span className="text-[11px] px-[9px] py-[3px] rounded-full bg-brand-teal-bg text-brand-teal-text font-medium capitalize sapient-role">
              {user?.role || 'guest'}
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="w-[30px] h-[30px] rounded-[4px] bg-brand-purple-bg text-brand-purple-text text-[12px] font-semibold flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity sapient-user-menu"
              aria-label="User menu"
            >
              {initials}
            </button>
            <button
              type="button"
              className="sapient-drawer-toggle"
              aria-label={drawerOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen((open) => !open)}
            >
              {drawerOpen ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
              )}
            </button>
            {menuOpen && (
              <div className="absolute right-0 top-[38px] w-[230px] bg-surface border-[0.5px] border-border-strong rounded-xl shadow-card z-30 p-2">
                <div className="px-2 py-2 border-b-[0.5px] border-border-light mb-1">
                  <div className="text-[13px] font-semibold text-text-main">
                    {user?.first_name || user?.login}
                    {user?.last_name ? ` ${user.last_name}` : ''}
                  </div>
                  <div className="text-[11px] text-text-3 truncate">{user?.login}</div>
                  {user?.google_email && (
                    <div className="text-[11px] text-text-3 truncate mt-1">{user.google_email}</div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    navigate(`${base}/settings`);
                  }}
                  className="w-full text-left px-2 py-2 rounded-lg text-[12.5px] text-text-2 hover:bg-bg transition-colors"
                >
                  Settings
                </button>
                {isDemo ? (
                  <a
                    href="/login"
                    onClick={() => setMenuOpen(false)}
                    className="w-full text-left px-2 py-2 rounded-lg text-[12.5px] text-brand-teal-text hover:bg-brand-teal-bg transition-colors flex items-center gap-2"
                  >
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                    Sign in
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full text-left px-2 py-2 rounded-lg text-[12.5px] text-brand-red-text hover:bg-brand-red-bg transition-colors flex items-center gap-2"
                  >
                    <LogOut className="w-3.5 h-3.5" strokeWidth={1.6} />
                    Log out
                  </button>
                )}
              </div>
            )}
          </div>
        </nav>

        {isDemo && (
          <div className="demo-banner" role="note" aria-label="Demo mode notice">
            <Eye className="w-[13px] h-[13px] text-brand-teal shrink-0" strokeWidth={1.7} aria-hidden="true" />
            <span className="font-semibold text-text-2">Demo Mode (Read-only)</span>
            <span className="text-text-3" aria-hidden="true">·</span>
            <span className="hidden sm:inline text-text-3">Explore with sample school data.</span>
            <a href="/login" className="demo-banner-signin">
              Sign in <ArrowRight className="w-[12px] h-[12px]" strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>
        )}
      </div>

      <main className="flex-1 p-5 px-6 max-w-[1400px] mx-auto w-full">
        <Outlet />
      </main>
      <div className="pb-4 text-center text-[10.5px] uppercase tracking-[0.22em] text-text-3">
        lightweight by design
      </div>
      <div
        className="sapient-drawer-backdrop"
        data-open={String(drawerOpen)}
        onClick={() => setDrawerOpen(false)}
      />
      <aside
        className="sapient-drawer"
        data-open={String(drawerOpen)}
        aria-label="Mobile navigation"
      >
        <div className="sapient-drawer-head">
          <a href={base || '/'} onClick={() => setDrawerOpen(false)} className="font-display text-[16px] text-text-main">Sapient-AI</a>
          <button
            type="button"
            className="sapient-drawer-close"
            aria-label="Close navigation"
            onClick={() => setDrawerOpen(false)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </div>
        <nav className="sapient-drawer-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setDrawerOpen(false)}
              className={({ isActive }) =>
                `sapient-drawer-link${isActive ? ' active' : ''}`
              }
            >
              <item.icon className="w-[15px] h-[15px] shrink-0" strokeWidth={1.5} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        {user && (isDemo ? (
          <a href="/login" className="sapient-drawer-link sapient-drawer-logout">
            <ArrowRight className="w-[15px] h-[15px] shrink-0" strokeWidth={1.5} />
            <span>Sign in</span>
          </a>
        ) : (
          <button
            type="button"
            className="sapient-drawer-link sapient-drawer-logout"
            onClick={handleLogout}
          >
            <LogOut className="w-[15px] h-[15px] shrink-0" strokeWidth={1.5} />
            <span>Log out</span>
          </button>
        ))}
      </aside>
      <LiveEventToast />
      <SchedulePatchDialog />
      <LiveDebugPanel />
    </div>
  );
}
