import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { DEMO_ROUTE } from '../config/runtime';

interface DemoModeContextType {
  isDemo: boolean;
  signIn: () => void;
}

const LOGIN_URL = '/login';
const DEMO_ALLOW = 'data-demo-allow';

const DemoModeContext = createContext<DemoModeContextType>({
  isDemo: false,
  signIn: () => window.location.assign(LOGIN_URL),
});

export const useDemoMode = () => useContext(DemoModeContext);

/** Every interactive surface in the product (including clickable divs). */
const INTERACTIVE_SELECTOR = [
  'a',
  'button',
  'input',
  'select',
  'textarea',
  'label',
  '[role="button"]',
  '[role="tab"]',
  '[role="link"]',
  '[role="menuitem"]',
  '[role="checkbox"]',
  '[tabindex]',
  '[data-demo-write]',
  '[data-demo-interactive]',
  '[onclick]',
  '.cursor-pointer',
].join(', ');

function isThemeToggle(element: Element): boolean {
  return Boolean(element.closest(`.theme-toggle, [${DEMO_ALLOW}]`));
}

function isInteractive(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  const control = target.closest(INTERACTIVE_SELECTOR);
  return Boolean(control) && !isThemeToggle(control);
}

/**
 * Pure static preview guard: on /demo, any click, change, input or submit on an
 * interactive element is stopped in the capture phase and redirected to /login.
 * No modals, filters, replies, toggles, edits or API calls can ever run.
 */
export function DemoModeProvider({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const redirecting = useRef(false);

  const isDemo =
    location.pathname === DEMO_ROUTE || location.pathname.startsWith(`${DEMO_ROUTE}/`);

  const signIn = useCallback(() => {
    if (redirecting.current) return;
    redirecting.current = true;
    window.location.assign(LOGIN_URL);
  }, []);

  useEffect(() => {
    if (!isDemo) return;
    redirecting.current = false;

    const blockAndRedirect = (event: Event) => {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      signIn();
    };

    const interceptClick = (event: MouseEvent) => {
      if (!isInteractive(event.target)) return;
      blockAndRedirect(event);
    };

    const interceptKeyboard = (event: KeyboardEvent) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      if (!isInteractive(event.target)) return;
      blockAndRedirect(event);
    };

    const interceptFormEvent = (event: Event) => {
      const target = event.target;
      if (target instanceof Element && isThemeToggle(target)) return;
      blockAndRedirect(event);
    };

    document.addEventListener('pointerdown', interceptClick, true);
    document.addEventListener('click', interceptClick, true);
    document.addEventListener('change', interceptFormEvent, true);
    document.addEventListener('input', interceptFormEvent, true);
    document.addEventListener('submit', interceptFormEvent, true);
    document.addEventListener('keydown', interceptKeyboard, true);

    return () => {
      document.removeEventListener('pointerdown', interceptClick, true);
      document.removeEventListener('click', interceptClick, true);
      document.removeEventListener('change', interceptFormEvent, true);
      document.removeEventListener('input', interceptFormEvent, true);
      document.removeEventListener('submit', interceptFormEvent, true);
      document.removeEventListener('keydown', interceptKeyboard, true);
    };
  }, [isDemo, signIn]);

  const value = useMemo(() => ({ isDemo, signIn }), [isDemo, signIn]);

  return <DemoModeContext.Provider value={value}>{children}</DemoModeContext.Provider>;
}
