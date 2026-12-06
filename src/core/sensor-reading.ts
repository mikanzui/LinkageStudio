import type { ForceAnalysisResult, ForceSensor } from '../types';

export function sensorReading(sensor: ForceSensor, analysis: ForceAnalysisResult | undefined, playing: boolean, hasFrame: boolean, error: string | null) {
  const raw = sensor.enabled ? analysis?.linkForces.get(sensor.linkId)?.axialForce : null;
  const value = typeof raw === 'number' && Number.isFinite(raw) ? raw : null;
  const status = !sensor.enabled ? 'Disabled'
    : error ? value === null ? 'Stopped - no reading' : 'Stopped - last reading'
    : value !== null ? playing ? 'Live' : 'Paused'
    : !hasFrame && playing ? 'Awaiting reading' : 'Unavailable';
  return { value, status, partial: !!analysis && !analysis.complete };
}
