import React, { useCallback, useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import type { NodeStatus } from '../engine/Pipe';

export interface ConnectorEdge {
  id: string;
  fromNodeId: string;
  toNodeId: string;
  insertIndex: number;
  fromStatus: NodeStatus;
}

interface ComputedSegment {
  edge: ConnectorEdge;
  path: string;
  arrowPoints: string;
  midX: number;
  midY: number;
}

interface ConnectorLayerProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
  nodeRefs: React.MutableRefObject<Map<string, HTMLDivElement>>;
  edges: ConnectorEdge[];
  hoveredNodeId: string | null;
  pulseDirection: 'forward' | 'backward' | null;
  layoutKey: string;
  onInsertAt: (insertIndex: number) => void;
}

function buildRoundedOrthogonalPath(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  isVertical: boolean,
): { path: string; arrowPoints: string; midX: number; midY: number } {
  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2;

  if (!isVertical) {
    // Horizontal flow: left -> right
    const dx = x2 - x1;
    const dy = y2 - y1;
    const endX = x2 - 6; // leave room for arrowhead

    if (Math.abs(dy) < 1.5) {
      return {
        path: `M ${x1} ${y1} L ${endX} ${y2}`,
        arrowPoints: `${x2},${y2} ${x2 - 7},${y2 - 4} ${x2 - 7},${y2 + 4}`,
        midX,
        midY,
      };
    }

    const r = Math.min(12, Math.abs(dx) / 2 - 2, Math.abs(dy) / 2);
    const signY = dy > 0 ? 1 : -1;
    const signX = dx >= 0 ? 1 : -1;
    const path = [
      `M ${x1} ${y1}`,
      `L ${midX - signX * r} ${y1}`,
      `Q ${midX} ${y1} ${midX} ${y1 + signY * r}`,
      `L ${midX} ${y2 - signY * r}`,
      `Q ${midX} ${y2} ${midX + signX * r} ${y2}`,
      `L ${endX} ${y2}`,
    ].join(' ');

    return {
      path,
      arrowPoints: `${x2},${y2} ${x2 - 7},${y2 - 4} ${x2 - 7},${y2 + 4}`,
      midX,
      midY,
    };
  }

  // Vertical flow (< 900px): top -> bottom
  const dx = x2 - x1;
  const dy = y2 - y1;
  const endY = y2 - 6;

  if (Math.abs(dx) < 1.5) {
    return {
      path: `M ${x1} ${y1} L ${x2} ${endY}`,
      arrowPoints: `${x2},${y2} ${x2 - 4},${y2 - 7} ${x2 + 4},${y2 - 7}`,
      midX,
      midY,
    };
  }

  const r = Math.min(12, Math.abs(dy) / 2 - 2, Math.abs(dx) / 2);
  const signX = dx > 0 ? 1 : -1;
  const signY = dy >= 0 ? 1 : -1;
  const path = [
    `M ${x1} ${y1}`,
    `L ${x1} ${midY - signY * r}`,
    `Q ${x1} ${midY} ${x1 + signX * r} ${midY}`,
    `L ${x2 - signX * r} ${midY}`,
    `Q ${x2} ${midY} ${x2} ${midY + signY * r}`,
    `L ${x2} ${endY}`,
  ].join(' ');

  return {
    path,
    arrowPoints: `${x2},${y2} ${x2 - 4},${y2 - 7} ${x2 + 4},${y2 - 7}`,
    midX,
    midY,
  };
}

export const ConnectorLayer: React.FC<ConnectorLayerProps> = ({
  containerRef,
  nodeRefs,
  edges,
  hoveredNodeId,
  pulseDirection,
  layoutKey,
  onInsertAt,
}) => {
  const [segments, setSegments] = useState<ComputedSegment[]>([]);
  const [svgSize, setSvgSize] = useState({ width: 0, height: 0 });

  const recompute = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const cRect = container.getBoundingClientRect();
    const isVertical = window.innerWidth < 900;
    const nextSegments: ComputedSegment[] = [];

    for (const edge of edges) {
      const fromEl = nodeRefs.current.get(edge.fromNodeId);
      const toEl = nodeRefs.current.get(edge.toNodeId);
      if (!fromEl || !toEl) continue;

      const fromPort = fromEl.querySelector('[data-port="out"]') as HTMLElement | null;
      const toPort = toEl.querySelector('[data-port="in"]') as HTMLElement | null;
      const fRect = (fromPort ?? fromEl).getBoundingClientRect();
      const tRect = (toPort ?? toEl).getBoundingClientRect();

      const x1 = fRect.left - cRect.left + fRect.width / 2;
      const y1 = fRect.top - cRect.top + fRect.height / 2;
      const x2 = tRect.left - cRect.left + tRect.width / 2;
      const y2 = tRect.top - cRect.top + tRect.height / 2;

      const geom = buildRoundedOrthogonalPath(x1, y1, x2, y2, isVertical);
      nextSegments.push({ edge, ...geom });
    }

    setSvgSize({
      width: Math.max(container.scrollWidth, container.clientWidth),
      height: Math.max(container.scrollHeight, container.clientHeight),
    });
    setSegments(nextSegments);
  }, [containerRef, nodeRefs, edges]);

  useEffect(() => {
    recompute();
    const raf = requestAnimationFrame(recompute);

    const observer = new ResizeObserver(() => {
      recompute();
    });
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    for (const el of nodeRefs.current.values()) {
      observer.observe(el);
    }
    window.addEventListener('resize', recompute);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener('resize', recompute);
    };
  }, [recompute, layoutKey, containerRef, nodeRefs]);

  return (
    <>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-0 overflow-visible"
        width={svgSize.width}
        height={svgSize.height}
      >
        {segments.map(({ edge, path, arrowPoints }) => {
          const isHighlighted =
            hoveredNodeId === edge.fromNodeId || hoveredNodeId === edge.toNodeId;
          const isErrorChain = edge.fromStatus === 'error' || edge.fromStatus === 'waiting';

          const strokeColor = isErrorChain
            ? 'var(--connector-error)'
            : isHighlighted
              ? 'var(--connector-highlight)'
              : 'var(--connector-stroke)';

          return (
            <g key={edge.id}>
              <path
                d={path}
                fill="none"
                stroke={strokeColor}
                strokeWidth={isHighlighted ? 2 : 1.5}
                strokeLinecap="round"
                strokeDasharray={isErrorChain ? '5 5' : undefined}
              />
              {pulseDirection && !isErrorChain && (
                <path
                  d={path}
                  fill="none"
                  stroke="var(--connector-highlight)"
                  strokeWidth={2}
                  strokeLinecap="round"
                  opacity={0.75}
                  className={
                    pulseDirection === 'forward'
                      ? 'connector-pulse-forward'
                      : 'connector-pulse-backward'
                  }
                />
              )}
              <polygon points={arrowPoints} fill={strokeColor} />
            </g>
          );
        })}
      </svg>

      {/* Midpoint '+' insert buttons */}
      {segments.map(({ edge, midX, midY }) => (
        <div
          key={`btn-${edge.id}`}
          style={{ left: `${midX}px`, top: `${midY}px` }}
          className="group/insert absolute z-20 -translate-x-1/2 -translate-y-1/2"
        >
          <button
            type="button"
            onClick={() => onInsertAt(edge.insertIndex)}
            aria-label={`Insert encoder at position ${edge.insertIndex + 1}`}
            title="Insert encoder here"
            className="flex h-6 w-6 items-center justify-center rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--text-secondary)] opacity-0 shadow-sm transition-all hover:scale-110 hover:border-blue-600 hover:text-blue-600 focus:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 group-hover/insert:opacity-100 [@media(hover:none)]:opacity-100"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      ))}
    </>
  );
};
