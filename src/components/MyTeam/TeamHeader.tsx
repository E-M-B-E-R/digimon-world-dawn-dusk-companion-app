import { Pencil } from 'lucide-react';

interface TeamHeaderProps {
  teamName: string;
  isEditing: boolean;
  tempName: string;
  onTempNameChange: (name: string) => void;
  onStartEdit: () => void;
  onSave: () => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
  nameInputRef: React.RefObject<HTMLInputElement>;
  filledCount: number;
  teamSize: number;
}

export function TeamHeader({
  teamName,
  isEditing,
  tempName,
  onTempNameChange,
  onStartEdit,
  onSave,
  onKeyDown,
  nameInputRef,
  filledCount,
  teamSize,
}: TeamHeaderProps) {
  return (
    <div className="dw-team-header">
      {isEditing ? (
        <input
          ref={nameInputRef}
          type="text"
          aria-label="Team name"
          value={tempName}
          onChange={e => onTempNameChange(e.target.value)}
          onKeyDown={onKeyDown}
          onBlur={onSave}
          className="dw-team-name-input"
        />
      ) : (
        <div className="dw-team-title">
          <h2 className="dw-team-name" onClick={onStartEdit} title="Click to rename your team">
            {teamName}
          </h2>
          <button aria-label="Rename team" onClick={onStartEdit} className="dw-team-rename">
            <Pencil size={16} />
          </button>
        </div>
      )}
      <div className="dw-team-count">
        <span className="dw-team-meter" aria-hidden="true">
          {Array.from({ length: teamSize }, (_, i) => (
            <i key={i} className={i < filledCount ? 'is-on' : ''} />
          ))}
        </span>
        <span>{filledCount}/{teamSize}</span>
      </div>
    </div>
  );
}
