"use client";
import { useTheme } from './ThemeProvider';

export default function ThemeToggle() {
  const { dark, toggle } = useTheme();
  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="theme-toggle"
      title={dark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      <span className="theme-toggle-track">
        <span className="theme-toggle-thumb" />
      </span>
      <span className="theme-toggle-icon">{dark ? '🌙' : '☀️'}</span>
      <style dangerouslySetInnerHTML={{__html:`
        .theme-toggle {
          display: flex;
          align-items: center;
          gap: 8px;
          background: transparent;
          border: 1px solid var(--border);
          border-radius: 50px;
          padding: 6px 12px;
          cursor: pointer;
          transition: border-color 0.2s;
          color: var(--text-1);
          font-size: 13px;
          font-family: inherit;
        }
        .theme-toggle:hover { border-color: rgba(59,130,246,0.5); }

        .theme-toggle-track {
          width: 36px;
          height: 20px;
          border-radius: 50px;
          background: ${dark ? 'rgba(59,130,246,0.3)' : 'rgba(245,158,11,0.3)'};
          border: 1px solid ${dark ? 'rgba(59,130,246,0.5)' : 'rgba(245,158,11,0.5)'};
          position: relative;
          display: block;
          transition: background 0.3s, border-color 0.3s;
          flex-shrink: 0;
        }
        .theme-toggle-thumb {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: ${dark ? '#60a5fa' : '#fbbf24'};
          position: absolute;
          top: 2px;
          left: ${dark ? '18px' : '2px'};
          transition: left 0.3s, background 0.3s;
        }
        .theme-toggle-icon { font-size: 15px; }
      `}} />
    </button>
  );
}
