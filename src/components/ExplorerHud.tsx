import type { MutableRefObject } from 'react';
import { BookOpen, Compass, Music, Volume2, VolumeX } from 'lucide-react';
import type { ExplorerDayPeriod, ExplorerHudSnapshot, ShanHaiEntity } from '../types/atlas';
import { ExplorerMinimap } from './ExplorerMinimap';
import { ExplorerInspectCard } from './ExplorerInspectCard';

interface ExplorerHudProps {
  entities: readonly ShanHaiEntity[];
  discoveredIds: ReadonlySet<string>;
  explorerStateRef: MutableRefObject<ExplorerHudSnapshot>;
  nearestEntity: ShanHaiEntity | null;
  inspectEntity: ShanHaiEntity | null;
  quickInspectEntity: ShanHaiEntity | null;
  vehicle: 'foot' | 'boat';
  hitWorldEdge: boolean;
  dayPeriod: ExplorerDayPeriod;
  clockLabel: string;
  audioMuted: boolean;
  bgmEnabled: boolean;
  bgmVolume: number;
  kunpengStatus: 'dormant' | 'heard' | 'spotted';
  onToggleAudio: () => void;
  onToggleBgm: () => void;
  onChangeBgmVolume: (volume: number) => void;
  onInspectEntity: (entityId: string) => void;
  onOpenFullCard: (entityId: string) => void;
  onCloseQuickInspect: () => void;
  onOpenKunpengNote: () => void;
  onExitExplorer: () => void;
}

/**
 * Unobtrusive perimeter HUD for 3rd-person Explorer Mode.
 * Keeps the central 3D viewport clear with a bottom-right archival minimap,
 * bottom-left compact inspection card when inspecting, contextual proximity inspect prompt,
 * world-edge notice, and flat control hint with audio toggle.
 */
export function ExplorerHud({
  entities,
  discoveredIds,
  explorerStateRef,
  nearestEntity,
  inspectEntity,
  quickInspectEntity,
  vehicle,
  hitWorldEdge,
  dayPeriod,
  clockLabel,
  audioMuted,
  bgmEnabled,
  bgmVolume,
  kunpengStatus,
  onToggleAudio,
  onToggleBgm,
  onChangeBgmVolume,
  onInspectEntity,
  onOpenFullCard,
  onCloseQuickInspect,
  onOpenKunpengNote,
  onExitExplorer,
}: ExplorerHudProps) {
  const showInspectPrompt =
    inspectEntity !== null && quickInspectEntity?.id !== inspectEntity.id;
  const bgmPct = Math.round(bgmVolume * 100);
  const bgmOff = !bgmEnabled || bgmPct === 0;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-20"
      aria-label="Explorer mode interface"
      data-testid="explorer-hud"
    >
      {/* Top-center ephemeral Kunpeng sky whisper / sighting notice */}
      {kunpengStatus !== 'dormant' && (
        <div className="fixed top-16 right-0 left-0 z-20 flex justify-center px-4">
          {kunpengStatus === 'heard' ? (
            <div
              role="status"
              data-testid="kunpeng-sky-notice"
              data-kunpeng-hud="heard"
              className="flex items-center gap-2 rounded-md border border-[#3B6A7A]/55 bg-[#12202B]/90 px-3.5 py-1.5 text-xs text-[#E8EEF0] shadow-md"
            >
              <span className="font-classical text-sm text-[#E8C067]">北冥有鸣</span>
              <span aria-hidden="true" className="text-[#6F8F9C]">
                ·
              </span>
              <span>
                A faint cry drifts from the northern night sky — rush north &amp; look up (R)
              </span>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenKunpengNote}
              data-testid="kunpeng-sky-notice"
              data-kunpeng-hud="spotted"
              className="pointer-events-auto flex items-center gap-2.5 rounded-md border border-[#E8C067]/75 bg-[#142330]/94 px-4 py-1.5 text-xs text-[#F7F3EA] shadow-md transition-colors hover:border-[#F2D59B] hover:bg-[#192D3D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2D59B]"
            >
              <span className="font-classical text-sm font-semibold text-[#E8C067]">鲲鹏</span>
              <span>
                Spotted gliding across the northern stars · <em>Apocryphal Note</em>
              </span>
              <BookOpen className="h-3.5 w-3.5 text-[#E8C067]" aria-hidden="true" />
            </button>
          )}
        </div>
      )}
      {/* Bottom-left compact archival inspection card (source text, translation & link to full card) */}
      {quickInspectEntity && (
        <div className="fixed bottom-16 left-4 z-20">
          <ExplorerInspectCard
            entity={quickInspectEntity}
            onOpenFullCard={onOpenFullCard}
            onClose={onCloseQuickInspect}
          />
        </div>
      )}

      {/* Bottom-center contextual proximity inspect prompt + edge-of-world notice + flat control hint */}
      <div className="fixed right-0 bottom-4 left-0 flex flex-col items-center gap-2 px-4">
        {hitWorldEdge && (
          <div
            role="status"
            data-testid="world-edge-notice"
            className="rounded-md border border-[#A62B22]/60 bg-[#F7F3EA]/96 px-3.5 py-1.5 text-xs font-medium text-[#8E231B] shadow-md"
          >
            Edge of the World — The Four Seas end here · 四海之极
          </div>
        )}

        {showInspectPrompt && inspectEntity && (
          <button
            type="button"
            onClick={() => onInspectEntity(inspectEntity.id)}
            data-testid="explorer-inspect-prompt"
            className="pointer-events-auto flex items-center gap-2.5 rounded-md border border-[#C9BEA8] bg-[#F7F3EA]/96 px-4 py-2 text-xs font-medium text-[#1A1815] shadow-lg transition-colors hover:border-[#A62B22] hover:bg-[#FBF8F1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22]"
          >
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded border border-[#BFB29B] bg-[#EFE8D8] px-1 font-mono-tabular text-[11px] font-semibold text-[#1A1815]">
              E
            </span>
            <BookOpen className="h-3.5 w-3.5 text-[#A62B22]" aria-hidden="true" />
            <span>
              Inspect <strong>{inspectEntity.nameEn}</strong>{' '}
              <span className="font-classical text-[#A62B22]">{inspectEntity.nameZh}</span>
            </span>
          </button>
        )}

        {/* Single flat borderless control hint along bottom safe margin */}
        <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-md bg-[#1A1815]/80 px-3.5 py-1.5 text-[11px] text-[#F7F3EA] shadow-sm">
          <span>↑↓ / WS Move</span>
          <span aria-hidden="true" className="text-[#B8AB94]">
            ·
          </span>
          <span>←→ / AD Turn</span>
          <span aria-hidden="true" className="text-[#B8AB94]">
            ·
          </span>
          <span>R/F Look ↑↓</span>
          <span aria-hidden="true" className="text-[#B8AB94]">
            ·
          </span>
          <span>Shift Sprint</span>
          <span aria-hidden="true" className="text-[#B8AB94]">
            ·
          </span>
          <span>E Inspect</span>
          <button
            type="button"
            onClick={(e) => {
              e.currentTarget.blur();
              onToggleAudio();
            }}
            aria-label={audioMuted ? 'Unmute ambient sound' : 'Mute ambient sound'}
            aria-pressed={!audioMuted}
            data-testid="explorer-audio-toggle"
            className="pointer-events-auto ml-0.5 inline-flex items-center gap-1 border-l border-[#F7F3EA]/25 pl-2.5 text-[#F7F3EA] transition-colors hover:text-[#F2D59B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2D59B]"
          >
            {audioMuted ? (
              <VolumeX className="h-3.5 w-3.5 text-[#D5B5A8]" aria-hidden="true" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-[#C7DFD3]" aria-hidden="true" />
            )}
            <span className="sr-only sm:not-sr-only">{audioMuted ? 'Muted' : 'Sound'}</span>
          </button>
          <div
            className="pointer-events-auto inline-flex items-center gap-1.5 border-l border-[#F7F3EA]/25 pl-2.5"
            role="group"
            aria-label="Background music controls"
          >
            <button
              type="button"
              onClick={(e) => {
                e.currentTarget.blur();
                onToggleBgm();
              }}
              aria-pressed={!bgmOff}
              aria-label={bgmOff ? 'Turn on background music' : 'Turn off background music'}
              data-testid="explorer-bgm-toggle"
              className="inline-flex items-center gap-1 text-[#F7F3EA] transition-colors hover:text-[#F2D59B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2D59B]"
            >
              {bgmOff ? (
                <VolumeX className="h-3.5 w-3.5 text-[#D5B5A8]" aria-hidden="true" />
              ) : (
                <Music className="h-3.5 w-3.5 text-[#F2D59B]" aria-hidden="true" />
              )}
              <span className="sr-only sm:not-sr-only">{bgmOff ? 'BGM Off' : 'BGM'}</span>
            </button>
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={bgmOff ? 0 : bgmPct}
              onChange={(e) => onChangeBgmVolume(Number(e.target.value) / 100)}
              aria-label="Background music volume"
              data-testid="explorer-bgm-volume-slider"
              className="h-1.5 w-14 cursor-pointer accent-[#F2D59B]"
            />
          </div>
          <button
            type="button"
            onClick={onExitExplorer}
            className="pointer-events-auto inline-flex items-center gap-1 border-l border-[#F7F3EA]/25 pl-2.5 font-medium text-[#F2D59B] transition-colors hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2D59B]"
          >
            <Compass className="h-3 w-3" aria-hidden="true" />
            <span>Atlas View</span>
          </button>
        </div>
      </div>

      {/* Bottom-right archival cartographic minimap */}
      <div className="fixed right-4 bottom-4">
        <ExplorerMinimap
          entities={entities}
          discoveredIds={discoveredIds}
          explorerStateRef={explorerStateRef}
          nearestEntity={nearestEntity}
          vehicle={vehicle}
          hitWorldEdge={hitWorldEdge}
          dayPeriod={dayPeriod}
          clockLabel={clockLabel}
        />
      </div>
    </div>
  );
}
