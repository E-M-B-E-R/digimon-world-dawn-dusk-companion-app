import { useState } from 'react';
import { Digimon } from '../../types/digimon';
import { evolutions } from '../../data/digimon-data';
import rawDnaData from '../../evolution_data/evo_dna.json';
import { useEvolutionRequirements } from '../../hooks/useEvolutionRequirements';
import { DigimonDetailsHeader } from './DigimonDetailsHeader';
import { EvolutionTabNavigation } from './EvolutionTabNavigation';
import { EvolutionPathSection } from './EvolutionPathSection';
import { DnaPartnerDisplay } from './DnaPartnerDisplay';
import { DnaRequirementsBox } from './DnaRequirementsBox';

interface DigimonDetailsProps {
  digimon: Digimon;
  onClose: () => void;
  onDigimonClick?: (digimon: Digimon) => void;
}

export function DigimonDetails({ digimon, onClose, onDigimonClick }: DigimonDetailsProps) {
  const [activeTab, setActiveTab] = useState<'evolutions' | 'dna'>('evolutions');
  const { formatRequirements } = useEvolutionRequirements();

  const evolvesFrom = evolutions.filter(evo => evo.to === digimon.id);
  const evolvesTo = evolutions.filter(evo => evo.from === digimon.id);

  const dnaEntry = (rawDnaData as Record<string, any>)[digimon.name];
  const dnaReqs = dnaEntry?.dnaReqs;
  const possibleDigimon = dnaReqs?.possibleDigimon as any[] | undefined;
  const dnaEvoReqs = dnaReqs?.evoReqs as Record<string, any> | undefined;

  const hasDnaData = !!dnaReqs;
  const hasEvolutionData = evolvesFrom.length > 0 || evolvesTo.length > 0;
  const formattedDnaReqs = formatRequirements(dnaEvoReqs);

  return (
    <div className="dw-ui dw-modal dw-cut">
      <DigimonDetailsHeader digimon={digimon} onClose={onClose} />

      <EvolutionTabNavigation
        activeTab={activeTab}
        onTabChange={setActiveTab}
        hasDnaData={hasDnaData}
      />

      <div className="dw-modal-body">
        {activeTab === 'evolutions' && (
          <>
            <EvolutionPathSection
              title="Evolves From"
              evolutions={evolvesFrom}
              onDigimonClick={onDigimonClick}
            />
            <EvolutionPathSection
              title="Evolves To"
              evolutions={evolvesTo}
              onDigimonClick={onDigimonClick}
            />
            {!hasEvolutionData && (
              <div className="dw-none">
                No evolution data available
              </div>
            )}
          </>
        )}

        {activeTab === 'dna' && (
          <>
            {dnaReqs ? (
              <div>
                <h3>Evolves From</h3>
                <div className="dw-list">
                  {Array.isArray(possibleDigimon) && possibleDigimon.length > 0 && (
                    <DnaPartnerDisplay
                      possibleDigimon={possibleDigimon}
                      onDigimonClick={onDigimonClick}
                    />
                  )}
                  <DnaRequirementsBox formattedReqs={formattedDnaReqs} />
                </div>
              </div>
            ) : (
              <div className="dw-none">
                No DNA evolution data available
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
