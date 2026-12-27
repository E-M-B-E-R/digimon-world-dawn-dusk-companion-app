import { Digimon, Evolution } from '../../types/digimon';
import { digimonData } from '../../data/digimon-data';

interface EvolutionPathSectionProps {
  title: 'Evolves From' | 'Evolves To';
  evolutions: Evolution[];
  onDigimonClick?: (digimon: Digimon) => void;
}

export function EvolutionPathSection({
  title,
  evolutions,
  onDigimonClick,
}: EvolutionPathSectionProps) {
  if (evolutions.length === 0) return null;

  return (
    <div>
      <h3>{title}</h3>
      <div className="dw-list">
        {evolutions.map(evo => {
          const targetId = title === 'Evolves From' ? evo.from : evo.to;
          const targetDigimon = digimonData.find(d => d.id === targetId);
          if (!targetDigimon) return null;

          return (
            <button
              key={targetId}
              onClick={() => onDigimonClick?.(targetDigimon)}
              className="dw-row dw-cut-sm"
            >
              <span className="dw-sprite">
                <img src={targetDigimon.image} alt="" />
              </span>
              <span>
                <span className="dw-name">{targetDigimon.name}</span>
                {(evo.requirements || 'No requirements').split('\n').map((line, i) => (
                  <span key={i} className="dw-meta">{line}</span>
                ))}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
