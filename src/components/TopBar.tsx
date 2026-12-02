import type { DrawerTab } from '../types/atlas';

interface TopBarProps {
  activeDrawer: DrawerTab | null;
  favoriteCount: number;
  discoveredCount: number;
  totalCount: number;
  onSelectAtlas: () => void;
  onOpenDrawer: (tab: DrawerTab) => void;
  onExploreNext: () => void;
}

/**
 * Strict 3-zone Top Bar Contract:
 * [Single-line Brand Wordmark] — [4 clean single-line nav links] — [1 primary CTA]
 * Solid archival silk surface (no backdrop-blur over WebGL).
 */
export function TopBar({
  activeDrawer,
  favoriteCount,
  discoveredCount,
  totalCount,
  onSelectAtlas,
  onOpenDrawer,
  onExploreNext,
}: TopBarProps) {
  const allDiscovered = discoveredCount >= totalCount && totalCount > 0;

  return (
    <header className="fixed top-0 right-0 left-0 z-30 border-b border-[#D8CEBC] bg-[#F7F3EA]/96">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-3 px-3 sm:gap-8 sm:px-6">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={onSelectAtlas}
          className="font-display text-base font-semibold tracking-tight text-[#1A1815] whitespace-nowrap shrink-0 transition-colors hover:text-[#A62B22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22] sm:text-xl"
        >
          Shan Hai Jing<span className="hidden sm:inline"> · </span>
          <span className="hidden font-classical font-semibold sm:inline">山海經</span>
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-3 overflow-x-auto text-xs font-medium text-[#5A5247] sm:gap-7 sm:text-sm"
        >
          <button
            type="button"
            onClick={onSelectAtlas}
            aria-current={activeDrawer === null ? 'page' : undefined}
            className={`whitespace-nowrap shrink-0 border-b-2 py-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22] ${
              activeDrawer === null
                ? 'border-[#A62B22] text-[#1A1815]'
                : 'border-transparent hover:border-[#C5B8A0] hover:text-[#1A1815]'
            }`}
          >
            Atlas
          </button>

          <button
            type="button"
            onClick={() => onOpenDrawer('index')}
            aria-current={activeDrawer === 'index' ? 'page' : undefined}
            className={`whitespace-nowrap shrink-0 border-b-2 py-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22] ${
              activeDrawer === 'index'
                ? 'border-[#A62B22] text-[#1A1815]'
                : 'border-transparent hover:border-[#C5B8A0] hover:text-[#1A1815]'
            }`}
          >
            Index
          </button>

          <button
            type="button"
            onClick={() => onOpenDrawer('library')}
            aria-current={activeDrawer === 'library' ? 'page' : undefined}
            className={`whitespace-nowrap shrink-0 border-b-2 py-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22] ${
              activeDrawer === 'library'
                ? 'border-[#A62B22] text-[#1A1815]'
                : 'border-transparent hover:border-[#C5B8A0] hover:text-[#1A1815]'
            }`}
          >
            Library{' '}
            <span className="font-mono-tabular text-[11px] text-[#7A7164] sm:text-xs">
              ({favoriteCount})
            </span>
          </button>

          <button
            type="button"
            onClick={() => onOpenDrawer('progress')}
            aria-current={activeDrawer === 'progress' ? 'page' : undefined}
            className={`whitespace-nowrap shrink-0 border-b-2 py-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22] ${
              activeDrawer === 'progress'
                ? 'border-[#A62B22] text-[#1A1815]'
                : 'border-transparent hover:border-[#C5B8A0] hover:text-[#1A1815]'
            }`}
          >
            Progress
          </button>
        </nav>

        {/* Zone 3: Single primary action CTA */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={allDiscovered ? () => onOpenDrawer('progress') : onExploreNext}
            className="rounded-md bg-[#A62B22] px-3 py-2 text-xs font-medium text-[#FBF8F1] whitespace-nowrap shrink-0 transition-colors hover:bg-[#88211A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22] sm:px-4"
          >
            {allDiscovered ? 'View Progress' : 'Next Uncharted'}
          </button>
        </div>
      </div>
    </header>
  );
}
