import { ReactNode } from 'react';
import { Moon, Network, Palette, Sun, Users } from 'lucide-react';

type View = 'evolution' | 'team';

interface AppHeaderProps {
  title: string;
  subtitle?: string;
  themeColor: string;
  onThemeColorChange: (color: string) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  currentView: View;
  onViewChange: (view: View) => void;
  /** Search bar, when the current view has one */
  children?: ReactNode;
}

const TABS = [
  { view: 'evolution', label: 'Evolution Tree', Icon: Network },
  { view: 'team', label: 'My Team', Icon: Users },
] as const;

export function AppHeader({
  title,
  subtitle,
  themeColor,
  onThemeColorChange,
  darkMode,
  onToggleDarkMode,
  currentView,
  onViewChange,
  children,
}: AppHeaderProps) {
  return (
    <header className="dw-ui dw-header" style={{ backgroundColor: themeColor }}>
      <div className="dw-header-inner">
        <div className="dw-brand">
          <h1 className="dw-title">{title}</h1>
          {subtitle && <p className="dw-subtitle">{subtitle}</p>}
        </div>

        <nav className="dw-tabs dw-cut-sm">
          {TABS.map(({ view, label, Icon }) => (
            <button
              key={view}
              aria-current={currentView === view ? 'page' : undefined}
              onClick={() => onViewChange(view)}
              className={`dw-tab ${currentView === view ? 'bg-white/20' : ''}`}
            >
              <Icon size={18} aria-hidden="true" />
              {label}
            </button>
          ))}
        </nav>

        <div className="dw-controls">
          <label className="dw-icon-button dw-color-button dw-cut-sm" title="Theme color">
            <Palette size={20} aria-hidden="true" />
            <input
              type="color"
              aria-label="Theme color"
              value={themeColor}
              onChange={e => onThemeColorChange(e.target.value)}
            />
          </label>
          <button
            aria-label={darkMode ? 'Use light mode' : 'Use dark mode'}
            onClick={onToggleDarkMode}
            className="dw-icon-button dw-cut-sm"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        {children && <div className="dw-header-search">{children}</div>}
      </div>
    </header>
  );
}
