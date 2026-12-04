import { ChevronDown, ChevronUp, Compass, Eye, EyeOff, RotateCcw } from 'lucide-react';
import type { EntityArchetype, RealmId } from '../types/atlas';

interface ControlDockProps {
  activeRealm: RealmId | 'all';
  activeArchetype: EntityArchetype | 'all';
  showLabels: boolean;
  isCollapsed: boolean;
  discoveredCount: number;
  totalCount: number;
  onSelectRealm: (realm: RealmId | 'all') => void;
  onSelectArchetype: (archetype: EntityArchetype | 'all') => void;
  onToggleLabels: () => void;
  onResetCamera: () => void;
  onToggleCollapse: () => void;
  onOpenProgress: () => void;
}

const REALM_OPTIONS: ReadonlyArray<{ id: RealmId | 'all'; label: string }> = [
  { id: 'all', label: 'All Directions' },
  { id: 'west', label: 'West' },
  { id: 'south', label: 'South' },
  { id: 'east', label: 'East' },
  { id: 'north', label: 'North' },
  { id: 'central', label: 'Central' },
];

const ARCHETYPE_OPTIONS: ReadonlyArray<{ id: EntityArchetype | 'all'; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'deity', label: 'Deities' },
  { id: 'beast', label: 'Beasts' },
  { id: 'location', label: 'Lands' },
  { id: 'water', label: 'Waters' },
];

/**
 * Collapsible bottom-center control dock keeping the 3D viewport center 100% unobstructed.
 * Solid archival silk fill (no backdrop-filter over WebGL).
 */
export function ControlDock({
  activeRealm,
  activeArchetype,
  showLabels,
  isCollapsed,
  discoveredCount,
  totalCount,
  onSelectRealm,
  onSelectArchetype,
  onToggleLabels,
  onResetCamera,
  onToggleCollapse,
  onOpenProgress,
}: ControlDockProps) {
  const pct = totalCount === 0 ? 0 : Math.round((discoveredCount / totalCount) * 100);

  return (
    <div className="pointer-events-none fixed right-0 bottom-4 left-0 z-20 flex flex-col items-center px-3">
      {/* Collapse / Expand toggle handle attached to top edge of dock */}
      <button
        type="button"
        onClick={onToggleCollapse}
        aria-expanded={!isCollapsed}
        aria-label={isCollapsed ? 'Show map controls' : 'Hide map controls'}
        className="pointer-events-auto mb-1.5 flex items-center gap-1.5 rounded-md border border-[#D8CEBC] bg-[#F7F3EA]/96 px-3 py-1 text-xs font-medium text-[#4A433A] shadow-sm transition-colors hover:border-[#B5A78F] hover:text-[#1A1815] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22]"
      >
        {isCollapsed ? (
          <>
            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="whitespace-nowrap">Show Controls</span>
          </>
        ) : (
          <>
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="whitespace-nowrap">Hide Controls</span>
          </>
        )}
      </button>

      {/* Unified bottom control dock */}
      {!isCollapsed && (
        <div
          role="region"
          aria-label="3D Atlas Controls"
          className="pointer-events-auto flex max-w-[min(1160px,96vw)] flex-wrap items-center justify-center gap-x-2.5 gap-y-2 rounded-lg border border-[#D8CEBC] bg-[#F7F3EA]/96 px-3 py-2 shadow-lg xl:flex-nowrap"
        >
          {/* Cardinal Direction Camera Jump Presets */}
          <div className="flex items-center gap-0.5 overflow-x-auto" role="group" aria-label="Jump to cardinal direction">
            <Compass className="mr-1 hidden h-4 w-4 shrink-0 text-[#7A7164] sm:block" aria-hidden="true" />
            {REALM_OPTIONS.map((r) => {
              const isActive = activeRealm === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => onSelectRealm(r.id)}
                  aria-pressed={isActive}
                  className={`rounded px-2 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22] ${
                    isActive
                      ? 'bg-[#1A1815] text-[#FBF8F1]'
                      : 'text-[#5A5247] hover:bg-[#EAE2D0] hover:text-[#1A1815]'
                  }`}
                >
                  {r.label}
                </button>
              );
            })}
          </div>

          <div className="hidden h-5 w-px bg-[#D8CEBC] sm:block" aria-hidden="true" />

          {/* Mythic Archetype Segmented Filter */}
          <div
            className="flex items-center gap-0.5 rounded-md bg-[#EAE2D0] p-0.5"
            role="group"
            aria-label="Filter map markers by mythic archetype"
          >
            {ARCHETYPE_OPTIONS.map((a) => {
              const isActive = activeArchetype === a.id;
              return (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => onSelectArchetype(a.id)}
                  aria-pressed={isActive}
                  className={`rounded px-2 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22] ${
                    isActive
                      ? 'bg-[#FBF8F1] text-[#1A1815] shadow-xs'
                      : 'text-[#5A5247] hover:text-[#1A1815]'
                  }`}
                >
                  {a.label}
                </button>
              );
            })}
          </div>

          <div className="hidden h-5 w-px bg-[#D8CEBC] sm:block" aria-hidden="true" />

          {/* Utility Controls & Inline Progress */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleLabels}
              aria-pressed={showLabels}
              aria-label={showLabels ? 'Hide landmark labels' : 'Show landmark labels'}
              className="flex items-center gap-1.5 rounded border border-[#D8CEBC] bg-[#FBF8F1] px-2.5 py-1.5 text-xs font-medium text-[#3D3730] whitespace-nowrap shrink-0 transition-colors hover:border-[#A62B22] hover:text-[#1A1815] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22]"
            >
              {showLabels ? (
                <Eye className="h-3.5 w-3.5 text-[#2E5E4E]" aria-hidden="true" />
              ) : (
                <EyeOff className="h-3.5 w-3.5 text-[#7A7164]" aria-hidden="true" />
              )}
              <span>Labels</span>
            </button>

            <button
              type="button"
              onClick={onResetCamera}
              aria-label="Reset camera view"
              className="flex items-center gap-1.5 rounded border border-[#D8CEBC] bg-[#FBF8F1] px-2.5 py-1.5 text-xs font-medium text-[#3D3730] whitespace-nowrap shrink-0 transition-colors hover:border-[#A62B22] hover:text-[#1A1815] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22]"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#5A5247]" aria-hidden="true" />
              <span>Reset View</span>
            </button>

            <button
              type="button"
              onClick={onOpenProgress}
              aria-label={`Exploration progress: ${discoveredCount} of ${totalCount} discovered`}
              className="hidden items-center gap-2 rounded px-2 py-1 text-left transition-colors hover:bg-[#EAE2D0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22] md:flex"
            >
              <div className="w-16">
                <div className="flex items-baseline justify-between text-[11px] font-mono-tabular text-[#4A433A]">
                  <span>
                    {discoveredCount}/{totalCount}
                  </span>
                  <span className="text-[#7A7164]">{pct}%</span>
                </div>
                <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-[#DDD4C1]">
                  <div
                    className="h-full bg-[#A62B22] transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
