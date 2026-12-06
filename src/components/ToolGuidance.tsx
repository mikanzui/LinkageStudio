import { useEffect, useRef, useState } from 'react';
import { CircleHelp, RotateCcw, X } from 'lucide-react';
import { useEditorStore } from '../store/editor-store';
import { helpTopic, helpTopics } from '../help/topics';
import type { HelpTopic } from '../help/topics';
import { useHelpPreferences } from '../help/preferences';
import './ToolGuidance.css';

export function ToolHelpButton() {
  return <button type="button" className="top-bar-btn" aria-label="Tool help" title="Tool help" onClick={() => useHelpPreferences.getState().show()}><CircleHelp size={16}/></button>;
}

export function ToolGuidance() {
  const mode = useEditorStore(s => s.mode), tool = useEditorStore(s => s.activeTool), createTool = useEditorStore(s => s.createTool);
  const rightCollapsed = useEditorStore(s => s.rightCollapsed), leftCollapsed = useEditorStore(s => s.leftCollapsed);
  const topic = helpTopic(mode, tool, createTool);
  const [viewport, setViewport] = useState(() => ({ width: innerWidth, height: window.visualViewport?.height ?? innerHeight }));
  useEffect(() => {
    const update = () => setViewport({ width: innerWidth, height: window.visualViewport?.height ?? innerHeight });
    window.addEventListener('resize', update); window.visualViewport?.addEventListener('resize', update);
    return () => { window.removeEventListener('resize', update); window.visualViewport?.removeEventListener('resize', update); };
  }, []);
  return <GuidanceCard key={topic} topic={topic} automatic={viewport.width >= 700 && viewport.height >= 700 && (viewport.width >= 1100 || (leftCollapsed && rightCollapsed))}/>;
}

function GuidanceCard({ topic, automatic }: { topic: HelpTopic; automatic: boolean }) {
  const toolbarHeight = useEditorStore(s => s.viewportToolbarHeight), prefs = useHelpPreferences();
  const [permanent, setPermanent] = useState(() => prefs.hidden.has(topic));
  const header = useRef<HTMLHeadingElement>(null), copy = helpTopics[topic];
  useEffect(() => { if (prefs.requested) header.current?.focus(); }, [prefs.requested]);
  const visible = prefs.requested || (automatic && !prefs.hidden.has(topic) && !prefs.dismissed.has(topic));
  const close = () => { prefs.dismiss(topic, permanent); if (prefs.requested) document.querySelector<HTMLButtonElement>('button[aria-label="Tool help"]')?.focus(); };
  if (!visible) return prefs.notice ? <div className="tool-help-notice" role="status">{prefs.notice}</div> : null;
  return <aside className="tool-guidance" aria-label="Tool guidance" data-tool-help="true" data-topic={topic} data-requested={prefs.requested} style={{ bottom: toolbarHeight + 26 }}
    onKeyDown={event => { if (event.key === 'Escape') { event.stopPropagation(); close(); } }}>
    <header><CircleHelp size={16}/><h2 ref={header} tabIndex={-1}>{copy.title}</h2>
      <button type="button" aria-label="Restore all tool tips" title="Restore all tool tips" onClick={() => { setPermanent(false); prefs.restore(); }}><RotateCcw size={15}/></button>
      <button type="button" aria-label="Dismiss tool tip" title="Dismiss tool tip" onClick={close}><X size={16}/></button></header>
    <p>{copy.text}</p>
    <label><input type="checkbox" aria-label="Do not show this tool tip again" checked={permanent} onChange={event => setPermanent(event.target.checked)}/>Do not show again</label>
    {prefs.notice && <div role="status">{prefs.notice}</div>}
  </aside>;
}
