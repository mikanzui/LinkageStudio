import type { ForceAnalysisResult, ForceSensor } from '../types';

const forceNumber = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1, useGrouping: false });

export function formatSensorForce(value: number | null | undefined): string {
  if (typeof value !== 'number' || !Number.isFinite(value)) return '--';
  if (value === 0) return '0';
  if (Math.abs(value) < .05) return '~0';
  if (Math.abs(value) >= 1e12) return value < 0 ? '-1T+' : '1T+';
  return forceNumber.format(value);
}

export function sensorReading(sensor: ForceSensor, analysis: ForceAnalysisResult | undefined, playing: boolean, hasFrame: boolean, error: string | null) {
  const raw = sensor.enabled ? analysis?.linkForces.get(sensor.linkId)?.axialForce : null;
  const value = typeof raw === 'number' && Number.isFinite(raw) ? raw : null;
  const status = !sensor.enabled ? 'Disabled'
    : error ? value === null ? 'Stopped - no reading' : 'Stopped - last reading'
    : value !== null ? playing ? 'Live' : 'Paused'
    : !hasFrame && playing ? 'Awaiting reading' : 'Unavailable';
  return { value, status, partial: !!analysis && !analysis.complete };
}
