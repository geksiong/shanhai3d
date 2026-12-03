import { useEffect, useRef } from 'react';
import type { MutableRefObject } from 'react';
import { Moon, Sun, Sunrise, Sunset } from 'lucide-react';
import type { ExplorerDayPeriod, ExplorerHudSnapshot, ShanHaiEntity } from '../types/atlas';
import { getTerrainColor, getTerrainHeight } from '../world/terrainMath';
import { projectWorldToMinimap, WORLD_EDGE_RADIUS } from '../world/explorerMath';

interface ExplorerMinimapProps {
  entities: readonly ShanHaiEntity[];
  discoveredIds: ReadonlySet<string>;
  explorerStateRef: MutableRefObject<ExplorerHudSnapshot>;
  nearestEntity: ShanHaiEntity | null;
  vehicle: 'foot' | 'boat';
  hitWorldEdge: boolean;
  dayPeriod: ExplorerDayPeriod;
  clockLabel: string;
}

const MAP_PX = 184;
const MAP_PAD = 12;

/**
 * Archival Qinglu Shanshui cartographic minimap rendered once to an offscreen terrain bitmap
 * with a live 60fps ref-driven traveler marker, camera gaze cone, and clickable/clear landmark spots.
 * Solid parchment silk framing (zero backdrop-filter over WebGL).
 */
export function ExplorerMinimap({
  entities,
  discoveredIds,
  explorerStateRef,
  nearestEntity,
  vehicle,
  hitWorldEdge,
  dayPeriod,
  clockLabel,
}: ExplorerMinimapProps) {
  const terrainCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const playerGroupRef = useRef<SVGGElement | null>(null);
  const fovConeRef = useRef<SVGPathElement | null>(null);
  const coordsTextRef = useRef<HTMLSpanElement | null>(null);

  // Bake real sculpted terrain + Four Seas + Inland Seas + Outer Islands once onto the minimap canvas
  useEffect(() => {
    const canvas = terrainCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const imgData = ctx.createImageData(MAP_PX, MAP_PX);
    const data = imgData.data;
    const center = MAP_PX * 0.5;
    const usableRadius = center - MAP_PAD;

    for (let py = 0; py < MAP_PX; py++) {
      for (let px = 0; px < MAP_PX; px++) {
        const dx = px - center;
        const dy = py - center;
        const distPx = Math.hypot(dx, dy);
        const idx = (py * MAP_PX + px) * 4;

        if (distPx > center - 1) {
          data[idx + 3] = 0;
          continue;
        }

        const wx = (dx / usableRadius) * WORLD_EDGE_RADIUS;
        const wz = (dy / usableRadius) * WORLD_EDGE_RADIUS;
        const h = getTerrainHeight(wx, wz);

        let r: number;
        let g: number;
        let b: number;

        if (h < 0.04) {
          // Deep mineral turquoise sea with subtle bathymetric darkening beyond world edge
          const outerDim = distPx > usableRadius ? 0.78 : 1.0;
          const depthT = Math.min(1, Math.abs(h) / 2.4);
          r = Math.round((48 - depthT * 14) * outerDim);
          g = Math.round((108 - depthT * 24) * outerDim);
          b = Math.round((116 - depthT * 22) * outerDim);
        } else {
          const [cr, cg, cb] = getTerrainColor(wx, wz, h);
          // Gently brighten mineral pigments so land continents read crisply on small minimap
          r = Math.min(255, Math.round((cr * 1.18 + 0.08) * 255));
          g = Math.min(255, Math.round((cg * 1.18 + 0.08) * 255));
          b = Math.min(255, Math.round((cb * 1.12 + 0.05) * 255));
        }

        data[idx] = r;
        data[idx + 1] = g;
        data[idx + 2] = b;
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(imgData, 0, 0);
  }, []);

  // Imperatively animate traveler arrow & camera look cone at display refresh without React re-renders
  useEffect(() => {
    let rafId = 0;
    const syncMarker = () => {
      const s = explorerStateRef.current;
      const { mx, my } = projectWorldToMinimap(s.x, s.z, MAP_PX, WORLD_EDGE_RADIUS, MAP_PAD);

      if (playerGroupRef.current) {
        // Yaw 0 = +Z (down on minimap), Math.PI = -Z (up on minimap)
        // Arrow path points UP (-Y / North) in local SVG coords, so rotate by 180 - yawDeg
        const deg = 180 - (s.yaw * 180) / Math.PI;
        playerGroupRef.current.setAttribute(
          'transform',
          `translate(${mx.toFixed(1)}, ${my.toFixed(1)}) rotate(${deg.toFixed(1)})`,
        );
      }

      if (fovConeRef.current) {
        // Camera looks in direction (-sin(cameraYaw), -cos(cameraYaw))
        const lookAngle = Math.atan2(-Math.cos(s.cameraYaw), -Math.sin(s.cameraYaw));
        const halfSpread = 0.44;
        const coneLen = 22;
        const x1 = mx + Math.cos(lookAngle - halfSpread) * coneLen;
        const y1 = my + Math.sin(lookAngle - halfSpread) * coneLen;
        const x2 = mx + Math.cos(lookAngle + halfSpread) * coneLen;
        const y2 = my + Math.sin(lookAngle + halfSpread) * coneLen;
        fovConeRef.current.setAttribute(
          'd',
          `M ${mx.toFixed(1)} ${my.toFixed(1)} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${coneLen} ${coneLen} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`,
        );
      }

      if (coordsTextRef.current) {
        const rx = Math.round(s.x);
        const rz = Math.round(s.z);
        coordsTextRef.current.textContent = `${rx >= 0 ? `+${rx}` : rx}, ${rz >= 0 ? `+${rz}` : rz}`;
      }

      rafId = requestAnimationFrame(syncMarker);
    };
    rafId = requestAnimationFrame(syncMarker);
    return () => cancelAnimationFrame(rafId);
  }, [explorerStateRef]);

  // Show primary world, sea, and river spots on the minimap (nested appear around parent hubs)
  const mapSpots = entities.filter((e) => e.placementMode !== 'nested');
  const usableRadius = MAP_PX * 0.5 - MAP_PAD;

  return (
    <aside
      aria-label="Explorer Minimap"
      data-testid="explorer-minimap"
      className="pointer-events-auto flex flex-col items-center rounded-lg border border-[#C9BEA8] bg-[#F7F3EA]/96 p-2.5 shadow-lg select-none"
    >
      {/* Circular cartographic dial */}
      <div
        className="relative overflow-hidden rounded-full border-2 border-[#B59B69] bg-[#1F474E] shadow-inner"
        style={{ width: MAP_PX, height: MAP_PX }}
      >
        <canvas
          ref={terrainCanvasRef}
          width={MAP_PX}
          height={MAP_PX}
          className="block h-full w-full"
          aria-hidden="true"
        />

        {/* Vector overlay: world edge ring, spot dots, FOV cone, traveler arrow */}
        <svg
          width={MAP_PX}
          height={MAP_PX}
          viewBox={`0 0 ${MAP_PX} ${MAP_PX}`}
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
        >
          {/* Outer navigable edge-of-world boundary ring */}
          <circle
            cx={MAP_PX * 0.5}
            cy={MAP_PX * 0.5}
            r={usableRadius}
            fill="none"
            stroke={hitWorldEdge ? '#D9534F' : 'rgba(235, 214, 165, 0.78)'}
            strokeWidth={hitWorldEdge ? 1.8 : 1.1}
            strokeDasharray="4 3"
          />

          {/* Subtle cardinal hairlines */}
          <line
            x1={MAP_PX * 0.5}
            y1={MAP_PAD}
            x2={MAP_PX * 0.5}
            y2={MAP_PX - MAP_PAD}
            stroke="rgba(244, 232, 200, 0.14)"
            strokeWidth="0.75"
          />
          <line
            x1={MAP_PAD}
            y1={MAP_PX * 0.5}
            x2={MAP_PX - MAP_PAD}
            y2={MAP_PX * 0.5}
            stroke="rgba(244, 232, 200, 0.14)"
            strokeWidth="0.75"
          />

          {/* Landmark, creature, river & sea spots */}
          {mapSpots.map((spot) => {
            const { mx, my } = projectWorldToMinimap(
              spot.coordinates.x,
              spot.coordinates.z,
              MAP_PX,
              WORLD_EDGE_RADIUS,
              MAP_PAD,
            );
            const isDisc = discoveredIds.has(spot.id);
            const isNearest = nearestEntity?.id === spot.id;
            const fill = isDisc
              ? '#E6B95C'
              : spot.placementMode === 'sea'
                ? '#7FE0DF'
                : spot.placementMode === 'waterway'
                  ? '#7EC4E8'
                  : '#F26B5B';

            return (
              <g key={spot.id}>
                {isNearest && (
                  <circle
                    cx={mx}
                    cy={my}
                    r={5.2}
                    fill="none"
                    stroke="#FBF8F1"
                    strokeWidth="1.2"
                  />
                )}
                <circle
                  cx={mx}
                  cy={my}
                  r={isNearest ? 2.7 : 2.0}
                  fill={fill}
                  stroke="#1A1815"
                  strokeWidth="0.6"
                />
              </g>
            );
          })}

          {/* Camera forward sight cone */}
          <path ref={fovConeRef} d="" fill="rgba(251, 248, 241, 0.22)" />

          {/* Live traveler directional arrowhead */}
          <g ref={playerGroupRef} transform={`translate(${MAP_PX * 0.5}, ${MAP_PX * 0.5})`}>
            <path
              d="M 0 -6.5 L 4.4 5 L 0 2.6 L -4.4 5 Z"
              fill={vehicle === 'boat' ? '#F5E8C8' : '#A62B22'}
              stroke="#FBF8F1"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </g>
        </svg>

        {/* Cardinal compass letters */}
        <span className="pointer-events-none absolute top-1 left-1/2 -translate-x-1/2 font-display text-[9px] font-semibold text-[#F7F0DE]">
          N
        </span>
        <span className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 font-display text-[9px] font-semibold text-[#F7F0DE]">
          S
        </span>
        <span className="pointer-events-none absolute top-1/2 left-1.5 -translate-y-1/2 font-display text-[9px] font-semibold text-[#F7F0DE]">
          W
        </span>
        <span className="pointer-events-none absolute top-1/2 right-1.5 -translate-y-1/2 font-display text-[9px] font-semibold text-[#F7F0DE]">
          E
        </span>
      </div>

      {/* Compact archival status footer below minimap */}
      <div className="mt-2 flex w-full items-center justify-between gap-2 text-[11px] text-[#4A433A]">
        <span className="font-medium text-[#1A1815]">
          {vehicle === 'boat' ? 'Sailing · 舟行' : 'On Foot · 步行'}
        </span>
        <span className="inline-flex items-center gap-1 font-mono-tabular text-[10px] text-[#5A5247]">
          {dayPeriod === 'night' ? (
            <Moon className="h-3 w-3 text-[#415C85]" aria-hidden="true" />
          ) : dayPeriod === 'dawn' ? (
            <Sunrise className="h-3 w-3 text-[#C27838]" aria-hidden="true" />
          ) : dayPeriod === 'dusk' ? (
            <Sunset className="h-3 w-3 text-[#B85A34]" aria-hidden="true" />
          ) : (
            <Sun className="h-3 w-3 text-[#B8892D]" aria-hidden="true" />
          )}
          <span>{clockLabel}</span>
          <span className="text-[#9A8F7E]" aria-hidden="true">
            ·
          </span>
          <span ref={coordsTextRef} className="text-[#7A7164]">
            +6, +19
          </span>
        </span>
      </div>

      {/* Nearest spot guidance readout */}
      <div className="mt-1 w-full truncate border-t border-[#E1D8C7] pt-1 text-center text-[11px] text-[#5A5247]">
        {hitWorldEdge ? (
          <span className="font-medium text-[#A62B22]">Edge of the World · 四海之极</span>
        ) : nearestEntity ? (
          <span>
            Near: <strong className="font-medium text-[#1A1815]">{nearestEntity.nameEn}</strong>
          </span>
        ) : (
          <span>Explore the Realms</span>
        )}
      </div>
    </aside>
  );
}
