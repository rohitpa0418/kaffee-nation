/* ============================================================
   THE KAFFEE NATION — DARK MODE JS
   Theme Toggle & Persistence
   ============================================================ */

'use strict';

class DarkMode {
  constructor() {
    this.toggle = document.getElementById('themeToggle');
    this.key = 'kn_theme';
    this.current = this.getSaved() || this.getSystemPref();
    this.apply(this.current, false);
    if (this.toggle) this.toggle.addEventListener('click', () => this.toggleTheme());
  }

  getSaved() {
    return localStorage.getItem(this.key);
  }

  getSystemPref() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  apply(theme, animate = true) {
    document.documentElement.setAttribute('data-theme', theme);
    document.body.setAttribute('data-theme', theme);
    this.current = theme;
    if (animate) {
      document.documentElement.style.transition = 'background-color 300ms ease, color 300ms ease';
      setTimeout(() => document.documentElement.style.transition = '', 300);
    }
    // Update meta theme-color
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === 'dark' ? '#0D0805' : '#FAF7F2';
  }

  toggleTheme() {
    const next = this.current === 'dark' ? 'light' : 'dark';
    this.apply(next);
    localStorage.setItem(this.key, next);
  }
}

// Init on DOM ready
document.addEventListener('DOMContentLoaded', () => new DarkMode());

// Listen for system preference changes
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
  if (!localStorage.getItem('kn_theme')) {
    const theme = e.matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    document.body.setAttribute('data-theme', theme);
  }
});
