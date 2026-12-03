import { ArrowUpRight, BookOpen, X } from 'lucide-react';
import { REALM_LOOKUP } from '../data/shanhaijing';
import type { ShanHaiEntity } from '../types/atlas';

interface ExplorerInspectCardProps {
  entity: ShanHaiEntity;
  onOpenFullCard: (entityId: string) => void;
  onClose: () => void;
}

/**
 * Compact archival inspection card shown in Explorer Mode upon inspecting a landmark.
 * Displays the classical Shan Hai Jing source text, English translation, and a direct link
 * to open the full interactive 3D detail card without blocking the 3D scene center.
 */
export function ExplorerInspectCard({
  entity,
  onOpenFullCard,
  onClose,
}: ExplorerInspectCardProps) {
  const realmMeta = REALM_LOOKUP[entity.realm];

  return (
    <aside
      aria-label={`Quick inspection: ${entity.nameEn}`}
      data-testid="explorer-inspect-card"
      className="pointer-events-auto flex max-h-[58vh] w-[min(92vw,376px)] flex-col overflow-hidden rounded-lg border border-[#C9BEA8] bg-[#FBF8F1]/97 text-[#1A1815] shadow-xl"
    >
      {/* Compact Header */}
      <div className="flex items-start justify-between gap-3 border-b border-[#E4DBCA] bg-[#F4EFE3] px-4 py-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-[11px] font-medium tracking-wide text-[#736A5D] uppercase">
            <span>{realmMeta.nameEn}</span>
            <span aria-hidden="true">·</span>
            <span>{entity.category}</span>
          </div>
          <div className="mt-0.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <h2 className="font-display text-base font-semibold leading-snug text-[#1A1815]">
              {entity.nameEn}
            </h2>
            <span className="font-classical text-base font-semibold text-[#A62B22]">
              {entity.nameZh}
            </span>
          </div>
          <p className="text-[11px] text-[#7A7164]">
            {entity.pinyin} · {entity.chapterZh} ({entity.chapterEn})
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close inspection card"
          data-testid="close-compact-card-btn"
          className="rounded-md p-1.5 text-[#5A5247] transition-colors hover:bg-[#E7DFCE] hover:text-[#1A1815] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Classical Source Text & English Translation */}
      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-3.5">
        <div>
          <div className="mb-1.5 text-[10px] font-semibold tracking-wider text-[#8C8273] uppercase">
            Source Text · 原文
          </div>
          <blockquote
            data-testid="compact-source-text"
            className="border-l-2 border-[#A62B22] pl-3 font-classical text-[15px] leading-relaxed text-[#1A1815]"
          >
            {entity.originalChinese}
          </blockquote>
        </div>

        <div className="border-t border-[#ECE4D6] pt-2.5">
          <div className="mb-1 text-[10px] font-semibold tracking-wider text-[#8C8273] uppercase">
            Translation
          </div>
          <p
            data-testid="compact-translation-text"
            className="text-[13px] leading-relaxed text-[#38332C]"
          >
            {entity.englishTranslation}
          </p>
        </div>
      </div>

      {/* Footer Link to Full Detail Card */}
      <div className="border-t border-[#E4DBCA] bg-[#F4EFE3] px-4 py-2.5">
        <button
          type="button"
          onClick={() => onOpenFullCard(entity.id)}
          data-testid="open-full-card-btn"
          className="flex w-full items-center justify-between rounded-md bg-[#1A1815] px-3.5 py-2 text-xs font-medium text-[#FBF8F1] transition-colors hover:bg-[#A62B22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22]"
        >
          <span className="inline-flex items-center gap-2">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Open Full Detail Card</span>
          </span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}
