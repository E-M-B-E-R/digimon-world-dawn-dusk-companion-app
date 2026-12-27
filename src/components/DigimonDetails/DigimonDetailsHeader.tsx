import { X } from 'lucide-react';
import { Digimon } from '../../types/digimon';
import { STAGE_GRADIENT_COLORS } from '../../constants/stageColors';
import { ExclusiveIcon } from '../shared/ExclusiveIcon';

interface DigimonDetailsHeaderProps {
  digimon: Digimon;
  onClose: () => void;
}

export function DigimonDetailsHeader({ digimon, onClose }: DigimonDetailsHeaderProps) {
  return (
    <div className={`dw-modal-header bg-gradient-to-r ${STAGE_GRADIENT_COLORS[digimon.stage]}`}>
      <button
        aria-label="Close"
        onClick={onClose}
        className="dw-modal-close dw-icon-button dw-cut-sm"
      >
        <X size={20} />
      </button>
      <div className="dw-portrait dw-cut">
        <img src={digimon.image} alt={digimon.name} />
      </div>
      <div>
        <div className="dw-name">
          <ExclusiveIcon exclusive={digimon.exclusive} />
          <h2>{digimon.name}</h2>
        </div>
        <div>{digimon.stage}</div>
        <div className="dw-chips">
          {digimon.type.map(type => (
            <span key={type}>{type}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
