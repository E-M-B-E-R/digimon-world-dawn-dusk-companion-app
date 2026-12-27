import { Sun, Moon } from 'lucide-react';

/** Sun for Dawn exclusives, moon for Dusk exclusives, nothing otherwise. */
export function ExclusiveIcon({ exclusive }: { exclusive?: 'Dawn' | 'Dusk' }) {
  if (!exclusive) return null;
  const Icon = exclusive === 'Dawn' ? Sun : Moon;
  return (
    <Icon
      aria-label={`${exclusive} exclusive`}
      role="img"
      fill="currentColor"
      className={`dw-exclusive ${exclusive === 'Dawn' ? 'dw-exclusive-dawn' : 'dw-exclusive-dusk'}`}
    />
  );
}
