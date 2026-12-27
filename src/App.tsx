import React, { useState } from 'react';
import { digimonData, evolutions } from './data/digimon-data';
import { EvolutionTreeGraph } from './components/EvolutionTreeGraph';
import { DigimonDetails } from './components/DigimonDetails';
import { VerticalEvolutionView } from './components/VerticalEvolutionView';
import { MyTeam } from './components/MyTeam';
import { useIsMobile } from './components/ui/use-mobile';
import { useDigimonSearch } from './hooks/useDigimonSearch';
import { DigimonSearchBar } from './components/shared/DigimonSearchBar';
import { AppHeader } from './components/shared/AppHeader';

const LIGHT_MODE_COLOR = '#F8AE5C'; // Orange
const DARK_MODE_COLOR = '#A398D3'; // Light purple

export default function App() {
  // `rootDigimonId` controls which digimon the tree is centered on (prevents redraw on modal open)
  // `modalDigimonId` is used only for showing the details modal
  const [rootDigimonId, setRootDigimonId] = useState<string>('agumon');
  const [modalDigimonId, setModalDigimonId] = useState<string | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const { query: searchQuery, suggestions, showSuggestions, setShowSuggestions, handleSearch, clear: clearSearch } = useDigimonSearch(digimonData);
  const [darkMode, setDarkMode] = useState(false);
  const [themeColor, setThemeColor] = useState(LIGHT_MODE_COLOR);
  const [userChangedColor, setUserChangedColor] = useState(false);
  const [currentView, setCurrentView] = useState<'evolution' | 'team'>('team');
  const isMobile = useIsMobile();

  // Seed the initial history entry and register the popstate listener once on mount.
  React.useEffect(() => {
    if (typeof window === 'undefined') return;
    const state = window.history.state;
    if (!state || !state.view) {
      window.history.replaceState(
        { view: 'team' },
        '',
        `${window.location.pathname}${window.location.search}#team`
      );
    }

    const handlePopState = (event: PopStateEvent) => {
      const view = event.state?.view as 'evolution' | 'team' | undefined;
      if (view === 'evolution' || view === 'team') {
        setCurrentView(view);
        // If a root digimon id was stored, restore it so the view matches the history entry
        if (event.state?.rootDigimonId) {
          setRootDigimonId(event.state.rootDigimonId as string);
        }
      } else {
        setCurrentView('team');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const pushViewState = (view: 'evolution' | 'team', extraState: Record<string, unknown> = {}) => {
    if (typeof window === 'undefined') return;
    window.history.pushState(
      { view, ...extraState },
      '',
      `${window.location.pathname}${window.location.search}#${view}`
    );
  };

  const handleDarkModeToggle = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    
    // Only auto-change color if user hasn't manually changed it
    if (!userChangedColor) {
      setThemeColor(newDarkMode ? DARK_MODE_COLOR : LIGHT_MODE_COLOR);
    }
  };

  const handleColorChange = (color: string) => {
    setThemeColor(color);
    setUserChangedColor(true);
  };

  // Open details modal without changing the tree root (prevents redraw)
  const handleDigimonClick = (id: string) => {
    const digimon = digimonData.find(d => d.id === id);
    if (digimon) {
      setModalDigimonId(id);
      setShowDetails(true);
    }
  };

  // Selecting from search navigates the tree to the chosen Digimon
  const handleSelectFromSearch = (id: string) => {
    pushViewState('evolution', { rootDigimonId: id });
    setRootDigimonId(id);
    clearSearch();
  };

  // Handle selecting a digimon from team (switch to evolution view)
  const handleTeamDigimonSelect = (id: string) => {
    pushViewState('evolution', { rootDigimonId: id });
    setRootDigimonId(id);
    setCurrentView('evolution');
  };

  const currentRootDigimon = digimonData.find(d => d.id === rootDigimonId);
  const modalDigimon = modalDigimonId ? digimonData.find(d => d.id === modalDigimonId) : null;

  const appClass = `dw-app min-h-screen ${
    darkMode ? 'dw-dark bg-[#272822]' : 'bg-gradient-to-br from-slate-100 via-slate-200 to-slate-300'
  }`;
  const appStyle = { '--accent': themeColor } as React.CSSProperties;

  const headerProps = {
    themeColor,
    onThemeColorChange: handleColorChange,
    darkMode,
    onToggleDarkMode: handleDarkModeToggle,
    currentView,
    onViewChange: setCurrentView,
  };

  const teamView = <MyTeam digimonData={digimonData} onSelectDigimon={handleTeamDigimonSelect} />;

  const detailsModal = showDetails && modalDigimon && (
    <div
      data-testid="modal-backdrop"
      className="fixed dw-backdrop"
      onClick={() => setShowDetails(false)}
    >
      <div onClick={(e) => e.stopPropagation()}>
        <DigimonDetails
          digimon={modalDigimon}
          onClose={() => { setShowDetails(false); setModalDigimonId(null); }}
          onDigimonClick={(newDigimon) => setModalDigimonId(newDigimon.id)}
        />
      </div>
    </div>
  );

  // If mobile, render full-screen vertical view
  if (isMobile) {
    return (
      <div className={appClass} style={appStyle}>
        {currentView === 'team' ? (
          <>
            <AppHeader title="Digimon Evolution" {...headerProps} />
            {teamView}
          </>
        ) : (
          <VerticalEvolutionView
            digimonData={digimonData}
            evolutions={evolutions}
            onDigimonClick={handleDigimonClick}
            headerProps={headerProps}
            darkMode={darkMode}
            lineColor={themeColor}
            initialRootDigimonId={rootDigimonId}
          />
        )}
        {detailsModal}
      </div>
    );
  }

  return (
    <div
      className={`${appClass} ${currentView === 'evolution' ? 'dw-fit-window' : ''}`}
      style={appStyle}
    >
      <AppHeader
        title="Digimon Evolution Tree"
        subtitle="Digimon World: Dusk & Dawn"
        {...headerProps}
      >
        {currentView === 'evolution' && (
          <DigimonSearchBar
            query={searchQuery}
            suggestions={suggestions}
            showSuggestions={showSuggestions}
            onSearch={handleSearch}
            onFocus={() => setShowSuggestions(true)}
            onSelect={d => handleSelectFromSearch(d.id)}
            placeholder="Search Digimon..."
            showType
            showExclusive
          />
        )}
      </AppHeader>

      {/* Main Content */}
      {currentView === 'team' ? (
        <main>{teamView}</main>
      ) : (
        <main className="dw-tree-main max-w-[95%] mx-auto p-4 md:p-6">
          <div className={`dw-tree-panel rounded-xl shadow-lg p-4 md:p-6 ${darkMode ? 'bg-[#3e3d32]' : 'bg-white'}`}>
            <EvolutionTreeGraph
              rootDigimonId={rootDigimonId}
              digimonData={digimonData}
              evolutions={evolutions}
              onDigimonClick={handleDigimonClick}
              darkMode={darkMode}
              lineColor={themeColor}
              digimonName={currentRootDigimon?.name}
              isMobile={isMobile}
            />
          </div>
        </main>
      )}

      {detailsModal}

      {/* Click overlay to close suggestions */}
      {showSuggestions && (
        <div
          className="fixed inset-0 z-30"
          onClick={() => setShowSuggestions(false)}
        />
      )}
    </div>
  );
}
