import { useRef } from 'react';
import { Search } from 'lucide-react';
import { Digimon } from '../../types/digimon';
import { ExclusiveIcon } from './ExclusiveIcon';

interface DigimonSearchBarProps {
  query: string;
  suggestions: Digimon[];
  showSuggestions: boolean;
  onSearch: (q: string) => void;
  onFocus?: () => void;
  onSelect: (digimon: Digimon) => void;
  placeholder?: string;
  disabled?: boolean;
  inputRef?: React.RefObject<HTMLInputElement>;
  /** Show stage • type subtitle in suggestions */
  showType?: boolean;
  /** Show Dawn/Dusk exclusive icon in suggestions */
  showExclusive?: boolean;
  /** Prevent input from losing focus when clicking a suggestion (needed for MyTeam) */
  keepFocusOnSelect?: boolean;
}

export function DigimonSearchBar({
  query,
  suggestions,
  showSuggestions,
  onSearch,
  onFocus,
  onSelect,
  placeholder = 'Search Digimon...',
  disabled = false,
  inputRef,
  showType = false,
  showExclusive = false,
  keepFocusOnSelect = false,
}: DigimonSearchBarProps) {
  const internalRef = useRef<HTMLInputElement>(null);
  const ref = (inputRef || internalRef) as React.RefObject<HTMLInputElement>;

  return (
    <div className="dw-search">
      <Search className="dw-search-icon" size={18} aria-hidden="true" />
      <input
        ref={ref}
        type="text"
        placeholder={placeholder}
        value={query}
        onChange={e => onSearch(e.target.value)}
        onFocus={() => query && onFocus?.()}
        disabled={disabled}
        className="dw-search-input dw-cut-sm"
      />

      {showSuggestions && suggestions.length > 0 && (
        <div
          data-testid="search-suggestions"
          className="dw-suggestions"
          onMouseDown={keepFocusOnSelect ? e => e.preventDefault() : undefined}
        >
          {suggestions.map(d => (
            <button
              key={d.id}
              onPointerDown={
                keepFocusOnSelect
                  ? e => {
                      e.preventDefault();
                      e.stopPropagation();
                    }
                  : undefined
              }
              onClick={e => {
                if (keepFocusOnSelect) {
                  e.preventDefault();
                  e.stopPropagation();
                }
                onSelect(d);
              }}
              className="dw-suggestion"
            >
              <span className="dw-sprite">
                <img src={d.image} alt={d.name} />
              </span>
              <span>
                <span className="dw-name">
                  {showExclusive && <ExclusiveIcon exclusive={d.exclusive} />}
                  <span>{d.name}</span>
                </span>
                <span className="dw-meta">
                  {d.stage}
                  {showType ? ` • ${d.type.join(', ')}` : ''}
                </span>
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
