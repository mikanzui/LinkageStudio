import { Check } from 'lucide-react';

export function PlacementSteps({ steps, current }: { steps: string[]; current: number }) {
  return <ol className="placement-steps" aria-label="Placement steps">{steps.map((step, index) => <li key={step} className={index < current ? 'complete' : ''} aria-current={index === current ? 'step' : undefined}>
    <span className="placement-step-number">{index < current ? <Check size={12}/> : index + 1}</span><span>{step}</span>
  </li>)}</ol>;
}
