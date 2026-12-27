import { X, Plus } from 'lucide-react';
import { Digimon } from '../../types/digimon';
import { ExclusiveIcon } from '../shared/ExclusiveIcon';

interface TeamSlotProps {
  digimon: Digimon | null;
  index: number;
  isSelected: boolean;
  onSlotClick: () => void;
  onRemove: (e: React.MouseEvent) => void;
  onSwitch: (e: React.MouseEvent) => void;
}

export function TeamSlot({
  digimon,
  index,
  isSelected,
  onSlotClick,
  onRemove,
  onSwitch,
}: TeamSlotProps) {
  return (
    <div
      onClick={onSlotClick}
      className={`dw-slot dw-cut ${digimon ? 'is-filled' : ''} ${isSelected ? 'is-selected' : ''}`}
      data-stage={digimon?.stage}
      role="button"
      tabIndex={0}
      aria-label={digimon ? `Slot ${index + 1}: ${digimon.name}` : `Slot ${index + 1}: empty`}
      onKeyDown={e => {
        // Ignore keys pressed on the Switch / Remove buttons inside the slot
        if (e.target !== e.currentTarget) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSlotClick();
        }
      }}
    >
      <span className="dw-slot-index">{index + 1}</span>

      <div className="dw-slot-stage">
        {digimon ? <img src={digimon.image} alt={digimon.name} /> : <Plus size={36} />}
      </div>

      {digimon && (
        <>
          <div className="dw-slot-info">
            <div className="dw-name">
              <ExclusiveIcon exclusive={digimon.exclusive} />
              <span className="truncate">{digimon.name}</span>
            </div>
            <div className="dw-stage">{digimon.stage}</div>
          </div>
          <div className="dw-slot-actions">
            <button aria-label="Switch Digimon" onClick={onSwitch}>Switch</button>
            <button aria-label="Remove from team" onClick={onRemove}>
              <X size={18} />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
