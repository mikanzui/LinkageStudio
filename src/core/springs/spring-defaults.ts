import type { MechanismSpring } from '../../types';

type Parameters = Pick<MechanismSpring, 'stiffness' | 'damping' | 'restLength' | 'prestressDelta'>;

// Mechanism Playground: crank return, carriage dashpot and gripper torsion.
// Rest settings are deliberate presets, not the relaxed placement geometry.
export const SPRING_DEFAULTS: Readonly<Record<MechanismSpring['kind'], Readonly<Parameters>>> = Object.freeze({
  linear: Object.freeze({ stiffness: 1200, damping: 10, restLength: 50, prestressDelta: 0 }),
  damper: Object.freeze({ stiffness: 0, damping: 40, restLength: 0, prestressDelta: 0 }),
  torsional: Object.freeze({ stiffness: 8000, damping: 3000, restLength: 0.5, prestressDelta: 0 }),
});
