import { useState, useRef, useEffect } from 'react';
import { Digimon } from '../../types/digimon';
import { useTeamStorage } from '../../hooks/useTeamStorage';
import { useDigimonSearch } from '../../hooks/useDigimonSearch';
import { TeamHeader } from './TeamHeader';
import { TeamSlot } from './TeamSlot';
import { DigimonSearchBar } from '../shared/DigimonSearchBar';

interface MyTeamProps {
  digimonData: Digimon[];
  onSelectDigimon: (id: string) => void;
}

const TEAM_NAME_STORAGE_KEY = 'digimon-team-name';
const MAX_TEAM_SIZE = 6;

export function MyTeam({ digimonData, onSelectDigimon }: MyTeamProps) {
  const { team, addToTeam, removeFromTeam, isFull } = useTeamStorage();
  const { query, suggestions, showSuggestions, setShowSuggestions, handleSearch, clear } =
    useDigimonSearch(digimonData);

  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);
  const [teamName, setTeamName] = useState(
    () => localStorage.getItem(TEAM_NAME_STORAGE_KEY) || 'My Team'
  );
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState('');

  const inputRef = useRef<HTMLInputElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    localStorage.setItem(TEAM_NAME_STORAGE_KEY, teamName);
  }, [teamName]);

  const handleAddToTeam = (digimon: Digimon) => {
    addToTeam(digimon.id, selectedSlot);
    setSelectedSlot(null);
    clear();
  };

  const handleSlotClick = (index: number) => {
    if (team[index]) {
      onSelectDigimon(team[index]!);
    } else {
      setSelectedSlot(index);
      clear();
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  };

  const handleSwitch = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedSlot(index);
    clear();
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const startEditingName = () => {
    setTempName(teamName);
    setIsEditingName(true);
    setTimeout(() => nameInputRef.current?.select(), 0);
  };

  const saveName = () => {
    setTeamName(tempName.trim() || 'My Team');
    setIsEditingName(false);
  };

  const handleNameKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') saveName();
    else if (e.key === 'Escape') setIsEditingName(false);
  };

  const slots = Array.from({ length: MAX_TEAM_SIZE }, (_, i) => ({
    index: i,
    digimon: team[i] ? digimonData.find(d => d.id === team[i]) ?? null : null,
  }));

  const filledCount = slots.filter(slot => slot.digimon).length;

  return (
    <div className="dw-ui dw-team">
      <div className="dw-team-panel dw-cut">
        <TeamHeader
          teamName={teamName}
          isEditing={isEditingName}
          tempName={tempName}
          onTempNameChange={setTempName}
          onStartEdit={startEditingName}
          onSave={saveName}
          onKeyDown={handleNameKeyDown}
          nameInputRef={nameInputRef}
          filledCount={filledCount}
          teamSize={MAX_TEAM_SIZE}
        />

        <DigimonSearchBar
          query={query}
          suggestions={suggestions}
          showSuggestions={showSuggestions}
          onSearch={handleSearch}
          onFocus={() => setShowSuggestions(true)}
          onSelect={handleAddToTeam}
          placeholder={
            selectedSlot !== null
              ? `Select Digimon for slot ${selectedSlot + 1}...`
              : 'Search to add Digimon...'
          }
          disabled={isFull && selectedSlot === null}
          inputRef={inputRef}
          keepFocusOnSelect
        />

        <div className="dw-team-grid">
          {slots.map(({ index, digimon }) => (
            <TeamSlot
              key={index}
              digimon={digimon}
              index={index}
              isSelected={selectedSlot === index}
              onSlotClick={() => handleSlotClick(index)}
              onRemove={e => { e.stopPropagation(); removeFromTeam(index); }}
              onSwitch={e => handleSwitch(index, e)}
            />
          ))}
        </div>

        {filledCount === 0 && (
          <p className="dw-team-empty">
            Your team is empty. Click the + buttons above to add Digimon!
          </p>
        )}
      </div>

      {showSuggestions && (
        <div
          className="fixed inset-0 z-30"
          onClick={() => {
            setShowSuggestions(false);
            setSelectedSlot(null);
          }}
        />
      )}
    </div>
  );
}
