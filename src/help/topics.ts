import type { AppMode, CreateTool, ToolType } from '../types';

export const helpTopics = {
  select: { title: 'Select objects', text: 'Select an object to edit its properties. Box and Lasso select groups; use Selection options to filter bodies.' },
  pan: { title: 'Move around the design', text: 'Drag empty space to pan. Zoom around the pointer, or use Fit to bring the mechanism into view.' },
  joints: { title: 'Build a linkage', text: 'Place pivot joints on the canvas. Join joints in an active body to form rigid links. Hold a joint to change its body membership.' },
  slider: { title: 'Place a slider', text: 'Choose two points in empty space for the rail. Its sliding joint is created at the midpoint and stays on the rail during simulation.' },
  collider: { title: 'Place a barrier', text: 'Choose two endpoints for the barrier. It acts as a one-sided stop during simulation.' },
  outline: { title: 'Draw an outline', text: 'Choose vertices, then Finish. Two points make an open sketch line; three or more make a closed outline. Shapes belong to the active body.' },
  rectangle: { title: 'Draw a rectangle', text: 'Drag between opposite corners. Enable Square for equal sides. The outline belongs to the active body.' },
  circle: { title: 'Draw a circle', text: 'Drag from the centre to the radius. The circle belongs to the active body and can be trimmed at sketch intersections.' },
  ngon: { title: 'Draw a polygon', text: 'Set the number of sides, then drag from the centre to the radius. The outline belongs to the active body.' },
  trim: { title: 'Trim a sketch', text: 'Power trim crosses the portion to remove. Trim to closest uses a tap. Intersections bound the cut; an isolated circle is removed whole. Extend lengthens open line endpoints.' },
  mirror: { title: 'Mirror geometry', text: 'Choose the scope and axis, then Apply. The preview line marks the mirror axis; the original geometry remains.' },
  spring: { title: 'Place a linear spring', text: 'Choose attachment A, then B. Snap to a joint or a point on a link; empty space makes a fixed world attachment. New springs use the Playground preset; adjust stiffness, damping and rest length in Properties.' },
  damper: { title: 'Place a damper', text: 'Choose attachment A, then B. A damper resists relative motion along its axis. Snap to joints or links, or use empty space for a fixed world attachment.' },
  torsion: { title: 'Place a torsion spring', text: 'Choose the shared pivot, then two different links meeting there. The arc preview shows the pair. New springs use the Playground preset; adjust rest angle, stiffness and damping in Properties.' },
  'force-sensor': { title: 'Place a force sensor', text: 'Tap a link, or choose Target and Attach. If links overlap, choose the body and endpoints you want. Measure opens the axial force reading in model units; the sensor does not apply a force. Use Properties for history.' },
  tracer: { title: 'Place a path plotter', text: 'Choose a point on an active body. Simulate to trace its path; its properties select the body and attachment position.' },
  image: { title: 'Place a reference image', text: 'Import an image, then move or resize it on the canvas. Image properties control its scale, rotation and opacity.' },
  simulate: { title: 'Explore the motion', text: 'Drag a joint or link to move the mechanism. Pause to inspect it. Return to Create to restore the design pose; sensor results are model estimates, not calibrated measurements.' },
} as const;

export type HelpTopic = keyof typeof helpTopics;
export function helpTopic(mode: AppMode, activeTool: ToolType, createTool: CreateTool): HelpTopic {
  if (mode === 'simulate') return 'simulate';
  if (activeTool === 'pan') return 'pan';
  if (activeTool === 'select') return 'select';
  return createTool in helpTopics ? createTool as HelpTopic : 'joints';
}
