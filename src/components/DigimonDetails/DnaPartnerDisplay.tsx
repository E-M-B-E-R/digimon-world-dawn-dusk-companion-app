import { Digimon } from '../../types/digimon';
import { digimonData } from '../../data/digimon-data';
import { ExclusiveIcon } from '../shared/ExclusiveIcon';

interface DnaPartnerDisplayProps {
  possibleDigimon: any[];
  onDigimonClick?: (digimon: Digimon) => void;
}

const normalizeId = (name: string) => name?.toLowerCase().replace(/\s+/g, '') || '';

const getByNameOrId = (name: string): Digimon | undefined => {
  const byName = digimonData.find(d => d.name === name);
  if (byName) return byName;
  const id = normalizeId(name);
  return digimonData.find(d => d.id === id);
};

function Partner({ name, onDigimonClick }: { name: string; onDigimonClick?: (digimon: Digimon) => void }) {
  const digimon = name ? getByNameOrId(name) : undefined;
  return (
    <button
      className="dw-partner"
      disabled={!digimon}
      onClick={() => digimon && onDigimonClick?.(digimon)}
    >
      {digimon && (
        <span className="dw-sprite">
          <img src={digimon.image} alt="" />
        </span>
      )}
      <ExclusiveIcon exclusive={digimon?.exclusive} />
      <span>{name}</span>
    </button>
  );
}

export function DnaPartnerDisplay({ possibleDigimon, onDigimonClick }: DnaPartnerDisplayProps) {
  return (
    <div className="dw-box dw-cut-sm">
      <h4>Possible Partners</h4>
      {possibleDigimon.map((entry, i) => {
        if (typeof entry === 'string') {
          return (
            <div key={i} className="dw-pair">
              <Partner name={entry} onDigimonClick={onDigimonClick} />
            </div>
          );
        }

        if (entry && typeof entry === 'object') {
          return (
            <div key={i} className="dw-pair">
              <Partner name={entry.digi1 || entry.digimon || entry[0]} onDigimonClick={onDigimonClick} />
              <span>+</span>
              <Partner name={entry.digi2 || entry[1]} onDigimonClick={onDigimonClick} />
            </div>
          );
        }

        return null;
      })}
    </div>
  );
}
