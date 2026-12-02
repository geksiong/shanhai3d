import { ArrowLeft, Layers } from 'lucide-react';
import type { ShanHaiEntity } from '../types/atlas';
import { REALM_LOOKUP } from '../data/shanhaijing';

interface DiveBreadcrumbBarProps {
  activeHub: ShanHaiEntity;
  nestedCount: number;
  discoveredNestedCount: number;
  onInspectHub: (hubId: string) => void;
  onExitDive: () => void;
}

/**
 * Clean single-row archival breadcrumb bar displayed only when the user has zoomed
 * or dived into a landmark hub's nested realm. Solid archival silk surface (no backdrop-blur).
 */
export function DiveBreadcrumbBar({
  activeHub,
  nestedCount,
  discoveredNestedCount,
  onInspectHub,
  onExitDive,
}: DiveBreadcrumbBarProps) {
  const realmMeta = REALM_LOOKUP[activeHub.realm];

  return (
    <div
      role="navigation"
      aria-label="Nested realm navigation"
      data-testid="dive-breadcrumb-bar"
      className="pointer-events-none fixed top-16 right-0 left-0 z-20 flex justify-center px-3"
    >
      <div className="pointer-events-auto flex max-w-[min(780px,94vw)] items-center gap-3 rounded-md border border-[#CFC4AE] bg-[#F7F3EA]/96 px-3.5 py-1.5 shadow-md">
        <div className="flex min-w-0 items-center gap-1.5 text-xs text-[#5A5247]">
          <Layers className="h-3.5 w-3.5 shrink-0 text-[#A62B22]" aria-hidden="true" />
          <span className="hidden sm:inline">World Atlas</span>
          <span className="hidden text-[#9B9080] sm:inline" aria-hidden="true">
            /
          </span>
          <span className="hidden truncate md:inline">{realmMeta?.nameEn ?? activeHub.realm}</span>
          <span className="hidden text-[#9B9080] md:inline" aria-hidden="true">
            /
          </span>
          <button
            type="button"
            onClick={() => onInspectHub(activeHub.id)}
            className="flex min-w-0 items-baseline gap-1.5 font-medium text-[#1A1815] transition-colors hover:text-[#A62B22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22]"
          >
            <span className="truncate font-display text-sm font-semibold">{activeHub.nameEn}</span>
            <span className="font-classical text-xs text-[#A62B22]">{activeHub.nameZh}</span>
          </button>
          <span className="text-[#9B9080]" aria-hidden="true">
            ·
          </span>
          <span className="font-mono-tabular whitespace-nowrap text-[11px] text-[#6A6154]">
            {discoveredNestedCount}/{nestedCount} nested
          </span>
        </div>

        <button
          type="button"
          onClick={onExitDive}
          data-testid="exit-dive-button"
          className="flex shrink-0 items-center gap-1 rounded border border-[#CFC4AE] bg-[#FBF8F1] px-2.5 py-1 text-xs font-medium text-[#2A2520] whitespace-nowrap transition-colors hover:border-[#A62B22] hover:text-[#A62B22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Exit Dive</span>
        </button>
      </div>
    </div>
  );
}
