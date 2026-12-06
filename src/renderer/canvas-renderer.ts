import type { Joint, Link, Body, Outline, CanvasImage, SliderConstraint, ColliderConstraint, Tracer, Vec2, SimDragState, AppMode, ForceVector, CreateTool } from '../types';
import type { CameraState } from '../types';
import { applyCamera, resetCamera } from './camera';
import { drawMechanism, drawOutlineGhost, drawSliderGhost, drawColliderGhost, drawOutlineEditMode, drawTracers, drawTracerPaths } from './draw-mechanism';
import { drawImages } from './draw-images';
import { drawGrid, drawRulers, drawPathTraces, drawForceVectors, drawDragInteraction, drawModeBadge, drawHUD, clearCanvas, drawCOMMarkers } from './draw-overlays';
import { lerp } from '../core/math/vec2';
import { computeBodyTransform, localToWorld, polygonCentroid, polygonArea } from '../core/body-transform';
import type { MechanismSpring } from '../types';
import { drawSprings } from './draw-springs';
import type { ForceSensor, ForceAnalysisResult } from '../types';
import { drawLoads, drawSensors } from './draw-loads';
import { drawPlacement } from './draw-placement';
import type { PendingSpring } from './draw-placement';

export interface RenderState {
  forceSensors: Record<string, ForceSensor>;
  forceAnalysis?: ForceAnalysisResult;
  showLoads: boolean;
  showReactions: boolean;
  springs: Record<string, MechanismSpring>;
  springAnchor?: Vec2 | null;
  placementTool?: CreateTool | null;
  springPlacement?: PendingSpring;
  springSnapSteps?: number;
  sensorTargetLinkId?: string | null;
  joints: Record<string, Joint>;
  links: Record<string, Link>;
  bodies: Record<string, Body>;
  outlines: Record<string, Outline>;
  images: Record<string, CanvasImage>;
  sliders: Record<string, SliderConstraint>;
  colliders: Record<string, ColliderConstraint>;
  tracers: Record<string, Tracer>;
  tracerPaths: Map<string, Vec2[]>;
  selectedIds: Set<string>;
  hoveredId: string | null;
  camera: CameraState;
  hudBottomInset?: number;
  gridEnabled: boolean;
  gridSize: number;
  dof: number;
  cursorWorld: Vec2 | null;
  pathTraces: Map<string, Vec2[]>;
  simDrag: SimDragState | null;
  mode: AppMode;
  forceVectors: ForceVector[];
  showLinks: boolean;
  showVectors: boolean;
  showRulers: boolean;
  showForceUnits: boolean;
  createTool: CreateTool;
  outlinePoints: Vec2[];
  activeBodyColor: string;
  gravityEnabled: boolean;
  gravityStrength: number;
  baseBodyId: string;
  frozenOutlinePoints?: Map<string, Vec2[]>;
  sliderPointA?: Vec2 | null;
  colliderPointA?: Vec2 | null;
  editingOutlineId?: string | null;
  editingVertexIndex?: number | null;
  arcSelector?: { jointId: string | null; colliderId: string | null; tracerId: string | null; position: Vec2; showTime: number; collapseTime: number | null; createdBodyId: string | null } | null;
}

export function render(
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  state: RenderState,
  surface = { width: canvas.width, height: canvas.height, pixelRatio: 1 },
) {
  const { width: w, height: h, pixelRatio } = surface;

  clearCanvas(ctx, w, h, pixelRatio);
  applyCamera(ctx, state.camera, pixelRatio);

  if (state.gridEnabled) {
    drawGrid(ctx, state.camera, w, h, state.gridSize);
  }

  // Draw images behind mechanism
  drawImages(ctx, state.images, state.camera.zoom, state.selectedIds);

  // When editing an outline, exclude it from frozen points so it renders from live data
  let frozenPts = state.frozenOutlinePoints;
  if (state.editingOutlineId && frozenPts && frozenPts.has(state.editingOutlineId)) {
    frozenPts = new Map(frozenPts);
    frozenPts.delete(state.editingOutlineId);
  }
  drawMechanism(ctx, state.joints, state.links, state.bodies, state.outlines, state.sliders, state.colliders, state.selectedIds, state.hoveredId, state.camera.zoom, state.showLinks, state.baseBodyId, frozenPts);
  drawSprings(ctx, state.springs, state.joints, state.links, state.camera.zoom, state.selectedIds);
  drawLoads(ctx, state.forceAnalysis, state.joints, state.links, state.camera.zoom, state.showLoads, state.showReactions, state.showForceUnits);
  drawSensors(ctx, state.forceSensors, state.links, state.joints, state.camera.zoom, state.selectedIds);
  drawPlacement(ctx, state.placementTool ?? null, state.springPlacement ?? null, state.cursorWorld, state.joints, state.links, state.camera.zoom, state.springSnapSteps ?? 10, state.sensorTargetLinkId);

  drawPathTraces(ctx, state.pathTraces, state.camera.zoom);

  // Draw tracer paths and markers
  drawTracerPaths(ctx, state.tracerPaths, state.tracers, state.bodies, state.camera.zoom);
  drawTracers(ctx, state.tracers, state.bodies, state.joints, state.camera.zoom, state.selectedIds);

  // Outline edit mode overlay
  if (state.mode === 'create' && state.editingOutlineId) {
    const outline = state.outlines[state.editingOutlineId];
    if (outline) {
      const body = state.bodies[outline.bodyId];
      if (body && outline.points.length >= 2) {
        const transform = computeBodyTransform(body, state.joints);
        const worldPts = outline.points.map((p) => localToWorld(p, transform));
        drawOutlineEditMode(ctx, worldPts, state.camera.zoom, state.editingVertexIndex ?? null, outline.closed !== false);
      }
    }
  }

  // Outline ghost (in-progress drawing)
  if (state.mode === 'create' && state.createTool === 'outline' && state.outlinePoints.length > 0) {
    drawOutlineGhost(ctx, state.outlinePoints, state.cursorWorld, state.activeBodyColor, state.camera.zoom);
  }

  // Slider ghost (placing second point)
  if (state.mode === 'create' && state.createTool === 'slider' && state.sliderPointA) {
    drawSliderGhost(ctx, state.sliderPointA, state.cursorWorld, state.camera.zoom);
  }

  // Collider ghost (placing second point)
  if (state.mode === 'create' && state.createTool === 'collider' && state.colliderPointA) {
    drawColliderGhost(ctx, state.colliderPointA, state.cursorWorld, state.camera.zoom);
  }

  if (state.mode === 'simulate' && state.forceVectors.length > 0 && state.showVectors) {
    drawForceVectors(ctx, state.forceVectors, state.camera.zoom, state.showForceUnits);
  }

  // Draw CoM markers for bodies with useOutlineCOM enabled (both modes)
  if (state.showVectors) {
    const comPositions: { pos: Vec2; color: string; gravityForce: Vec2 | null }[] = [];
    for (const body of Object.values(state.bodies)) {
      if (!body.useOutlineCOM) continue;
      const bodyOutlines = Object.values(state.outlines).filter((o) => o.bodyId === body.id && o.points.length >= 3 && o.closed !== false);
      if (bodyOutlines.length === 0) continue;
      const transform = computeBodyTransform(body, state.joints);
      // Area-weighted centroid across all outlines for this body
      let totalArea = 0, comX = 0, comY = 0;
      for (const outline of bodyOutlines) {
        const worldPts = outline.points.map((p) => localToWorld(p, transform));
        const a = polygonArea(worldPts);
        const c = polygonCentroid(worldPts);
        totalArea += a;
        comX += c.x * a;
        comY += c.y * a;
      }
      const com = totalArea > 1e-10 ? { x: comX / totalArea, y: comY / totalArea } : polygonCentroid(bodyOutlines[0].points.map((p) => localToWorld(p, transform)));
      let gravityForce: Vec2 | null = null;
      if (state.gravityEnabled) {
        const area = totalArea;
        const massMult = Math.max(0.1, area / 5000);
        gravityForce = { x: 0, y: state.gravityStrength * massMult * 0.005 };
      }
      comPositions.push({ pos: com, color: body.color, gravityForce });
    }
    if (comPositions.length > 0) {
      drawCOMMarkers(ctx, comPositions, state.camera.zoom);
    }
  }

  if (state.simDrag && state.simDrag.active) {
    let grabWorldPos: Vec2 = state.simDrag.grabPoint;
    if (state.simDrag.linkId) {
      const link = state.links[state.simDrag.linkId];
      if (link) {
        const jA = state.joints[link.jointIds[0]];
        const jB = state.joints[link.jointIds[1]];
        if (jA && jB) grabWorldPos = lerp(jA.position, jB.position, state.simDrag.grabT);
      }
    }
    drawDragInteraction(ctx, state.simDrag, grabWorldPos, state.camera.zoom);
  }

  resetCamera(ctx, pixelRatio);

  // Rulers are drawn in screen-space, pinned to viewport edges
  if (state.showRulers) {
    drawRulers(ctx, state.camera, w, h, pixelRatio);
  }

  drawHUD(ctx, w, h - Math.max(70, state.hudBottomInset ?? 70), state.dof, state.cursorWorld);
  drawModeBadge(ctx, w, state.mode);

}
