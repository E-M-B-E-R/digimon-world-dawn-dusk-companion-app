interface EvolutionTabNavigationProps {
  activeTab: 'evolutions' | 'dna';
  onTabChange: (tab: 'evolutions' | 'dna') => void;
  hasDnaData: boolean;
}

export function EvolutionTabNavigation({
  activeTab,
  onTabChange,
  hasDnaData,
}: EvolutionTabNavigationProps) {
  const tabClass = (tab: 'evolutions' | 'dna') =>
    `dw-modal-tab ${activeTab === tab ? 'is-active' : ''}`;

  return (
    <div className="dw-modal-tabs">
      <button onClick={() => onTabChange('evolutions')} className={tabClass('evolutions')}>
        Evolutions
      </button>
      <button
        onClick={() => onTabChange('dna')}
        disabled={!hasDnaData}
        className={tabClass('dna')}
      >
        DNA Evolution
      </button>
    </div>
  );
}
