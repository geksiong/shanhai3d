import { useEffect, useState } from 'react';
import {
  ArrowUpLeft,
  Bookmark,
  BookmarkCheck,
  ChevronLeft,
  ChevronRight,
  Compass,
  Layers,
  PenLine,
  X,
} from 'lucide-react';
import type { LoreReadingMode, ShanHaiEntity } from '../types/atlas';
import { REALM_LOOKUP } from '../data/shanhaijing';
import { PACK_LOOKUP } from '../data/expansionRegistry';
import { ClassicalEmblemPlate } from './ClassicalEmblemPlate';

interface LoreModalProps {
  entity: ShanHaiEntity;
  isFavorite: boolean;
  personalNote: string;
  currentIndex: number;
  totalEntities: number;
  nestedChildren?: readonly ShanHaiEntity[];
  parentHub?: ShanHaiEntity | null;
  discoveredIds?: ReadonlySet<string>;
  onClose: () => void;
  onToggleFavorite: (entityId: string) => void;
  onSaveNote: (entityId: string, note: string) => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  onFocusMap: (entity: ShanHaiEntity) => void;
  onDiveHub?: (hub: ShanHaiEntity) => void;
  onSelectEntity?: (entityId: string) => void;
}

/**
 * Museum-grade pop-up lore entry monograph featuring original Classical Chinese text,
 * aligned English translation, historical commentary, nested realm exploration, and library controls.
 */
export function LoreModal({
  entity,
  isFavorite,
  personalNote,
  currentIndex,
  totalEntities,
  nestedChildren,
  parentHub,
  discoveredIds,
  onClose,
  onToggleFavorite,
  onSaveNote,
  onNavigate,
  onFocusMap,
  onDiveHub,
  onSelectEntity,
}: LoreModalProps) {
  const [readingMode, setReadingMode] = useState<LoreReadingMode>('parallel');
  const [imgFailed, setImgFailed] = useState(false);
  const [noteDraft, setNoteDraft] = useState(personalNote);
  const [noteSavedNotice, setNoteSavedNotice] = useState(false);
  const [showNoteEditor, setShowNoteEditor] = useState(personalNote.trim().length > 0);

  useEffect(() => {
    setImgFailed(false);
    setNoteDraft(personalNote);
    setShowNoteEditor(personalNote.trim().length > 0);
    setNoteSavedNotice(false);
  }, [entity.id, personalNote]);

  const realmMeta = REALM_LOOKUP[entity.realm];
  const packMeta = PACK_LOOKUP[entity.packId];
  const hasNestedChildren = Boolean(nestedChildren && nestedChildren.length > 0);

  const categoryTitle =
    entity.category === 'creature'
      ? 'Mythical Creature'
      : entity.category === 'water'
        ? 'Sacred Waters & Seas'
        : 'Legendary Location';

  const geographyHeading =
    entity.category === 'creature'
      ? 'Iconography'
      : entity.category === 'water'
        ? 'Hydrography'
        : 'Topography';

  const handleNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveNote(entity.id, noteDraft);
    setNoteSavedNotice(true);
    window.setTimeout(() => setNoteSavedNotice(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#1A1815]/55 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lore-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-[#D8CEBC] bg-[#F7F3EA] shadow-2xl">
        {/* Top monograph bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#D8CEBC] bg-[#EFE8D8] px-5 py-3.5 sm:px-7">
          <div className="flex min-w-0 items-center gap-2 text-xs text-[#5A5247]">
            <span className="font-mono-tabular font-medium text-[#1A1815]">
              {entity.catalogNumber}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{realmMeta?.nameEn ?? entity.realm}</span>
            <span aria-hidden="true">·</span>
            <span className="whitespace-nowrap">{categoryTitle}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden font-mono-tabular text-xs text-[#7A7164] sm:inline">
              {currentIndex + 1} / {totalEntities}
            </span>
            <button
              type="button"
              onClick={() => onNavigate('prev')}
              aria-label="Previous lore entry"
              className="flex h-8 w-8 items-center justify-center rounded border border-[#D8CEBC] bg-[#F7F3EA] text-[#4A433A] transition-colors hover:border-[#A62B22] hover:text-[#1A1815] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('next')}
              aria-label="Next lore entry"
              className="flex h-8 w-8 items-center justify-center rounded border border-[#D8CEBC] bg-[#F7F3EA] text-[#4A433A] transition-colors hover:border-[#A62B22] hover:text-[#1A1815] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lore entry"
              className="ml-1 flex h-8 w-8 items-center justify-center rounded border border-[#D8CEBC] bg-[#F7F3EA] text-[#4A433A] transition-colors hover:border-[#1A1815] hover:text-[#1A1815] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable editorial body */}
        <div className="archival-scroll overflow-y-auto px-5 py-6 sm:px-8 sm:py-7">
          {/* Header split: Plate + Title & Primary Actions */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5">
              {entity.illustrationPath && !imgFailed ? (
                <figure>
                  <div className="overflow-hidden border border-[#D8CEBC] bg-[#EAE2D0]">
                    <img
                      src={entity.illustrationPath}
                      alt={`${entity.nameEn} (${entity.nameZh}) classical silk painting`}
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed(true)}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                  {entity.illustrationCaption && (
                    <figcaption className="mt-2 font-display text-xs italic text-[#6A6154]">
                      {entity.illustrationCaption}
                    </figcaption>
                  )}
                </figure>
              ) : (
                <ClassicalEmblemPlate entity={entity} />
              )}
            </div>

            <div className="flex flex-col justify-between md:col-span-7">
              <div>
                {parentHub && onSelectEntity && (
                  <button
                    type="button"
                    onClick={() => onSelectEntity(parentHub.id)}
                    className="mb-1.5 inline-flex items-center gap-1 text-xs font-medium text-[#2E5E4E] underline-offset-4 hover:text-[#A62B22] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22]"
                  >
                    <ArrowUpLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      Part of {parentHub.nameEn} ({parentHub.nameZh})
                    </span>
                  </button>
                )}

                <p className="text-xs text-[#7A7164]">
                  {entity.chapterEn} · <span className="font-classical">{entity.chapterZh}</span>
                </p>

                <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h2
                    id="lore-modal-title"
                    className="font-display text-3xl font-semibold tracking-tight text-[#1A1815] sm:text-4xl"
                  >
                    {entity.nameEn}
                  </h2>
                  <span className="font-classical text-2xl font-semibold text-[#A62B22] sm:text-3xl">
                    {entity.nameZh}
                  </span>
                </div>

                <p className="mt-1 font-display text-base italic text-[#5A5247]">
                  {entity.pinyin} — {entity.omenOrNature}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#35302A]">{entity.summary}</p>
              </div>

              {/* Action controls */}
              <div className="mt-5 flex flex-wrap items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => onToggleFavorite(entity.id)}
                  aria-pressed={isFavorite}
                  className={`flex items-center gap-2 rounded-md px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22] ${
                    isFavorite
                      ? 'bg-[#A62B22] text-[#FBF8F1] hover:bg-[#88211A]'
                      : 'border border-[#1A1815] bg-[#1A1815] text-[#FBF8F1] hover:bg-[#35302A]'
                  }`}
                >
                  {isFavorite ? (
                    <>
                      <BookmarkCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Saved in Library</span>
                    </>
                  ) : (
                    <>
                      <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Save to Library</span>
                    </>
                  )}
                </button>

                {hasNestedChildren && onDiveHub && (
                  <button
                    type="button"
                    onClick={() => onDiveHub(entity)}
                    data-testid="explore-nested-realm-button"
                    className="flex items-center gap-1.5 rounded-md border border-[#2E5E4E] bg-[#2E5E4E] px-3.5 py-2 text-xs font-medium text-[#FBF8F1] whitespace-nowrap transition-colors hover:bg-[#234A3D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22]"
                  >
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Explore Nested Realm ({nestedChildren?.length})</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => onFocusMap(entity)}
                  className="flex items-center gap-1.5 rounded-md border border-[#C9BEA8] bg-[#FBF8F1] px-3.5 py-2 text-xs font-medium text-[#2A2520] whitespace-nowrap transition-colors hover:border-[#A62B22] hover:text-[#1A1815] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22]"
                >
                  <Compass className="h-3.5 w-3.5 text-[#2E5E4E]" aria-hidden="true" />
                  <span>Focus on 3D Map</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowNoteEditor((prev) => !prev)}
                  aria-expanded={showNoteEditor}
                  className="flex items-center gap-1.5 rounded-md border border-[#C9BEA8] bg-transparent px-3 py-2 text-xs font-medium text-[#5A5247] whitespace-nowrap transition-colors hover:border-[#8C806C] hover:text-[#1A1815] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22]"
                >
                  <PenLine className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{personalNote ? 'Edit Note' : 'Add Note'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Primary Classical Text (原文) & English Translation (译文) */}
          <section
            aria-label="Original Classical Chinese Text and English Translation"
            className="mt-7 border-t border-b border-[#D8CEBC] py-6"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-lg font-semibold text-[#1A1815]">
                Classical Source Text &amp; Translation
              </h3>

              <div
                className="flex items-center gap-0.5 rounded-md bg-[#EAE2D0] p-0.5"
                role="group"
                aria-label="Reading layout"
              >
                {(
                  [
                    { id: 'parallel', label: 'Parallel' },
                    { id: 'chinese', label: 'Original 原文' },
                    { id: 'english', label: 'Translation' },
                  ] as const
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setReadingMode(mode.id)}
                    aria-pressed={readingMode === mode.id}
                    className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22] ${
                      readingMode === mode.id
                        ? 'bg-[#FBF8F1] text-[#1A1815] shadow-xs'
                        : 'text-[#5A5247] hover:text-[#1A1815]'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>

            <div
              className={`grid grid-cols-1 gap-6 ${
                readingMode === 'parallel' ? 'md:grid-cols-2' : ''
              }`}
            >
              {(readingMode === 'parallel' || readingMode === 'chinese') && (
                <div className="rounded border border-[#DFD6C3] bg-[#FBF8F1] p-5">
                  <p className="text-xs text-[#7A7164]">
                    Original Classical Chinese · <span className="font-classical">山海經原文</span>
                  </p>
                  <blockquote
                    lang="zh-Hant"
                    className="mt-3 font-classical text-lg leading-[1.95] tracking-[0.04em] text-[#1A1815]"
                  >
                    「{entity.originalChinese}」
                  </blockquote>
                </div>
              )}

              {(readingMode === 'parallel' || readingMode === 'english') && (
                <div className="rounded border border-[#DFD6C3] bg-[#FBF8F1] p-5">
                  <p className="text-xs text-[#7A7164]">English Translation</p>
                  <blockquote className="mt-3 font-display text-lg leading-relaxed italic text-[#2B2620]">
                    “{entity.englishTranslation}”
                  </blockquote>
                </div>
              )}
            </div>
          </section>

          {/* Nested Realm Directory (for Expandable Landmark Hubs) */}
          {hasNestedChildren && nestedChildren && onSelectEntity && (
            <section
              aria-label="Nested entries within this landmark realm"
              className="mt-6 border-b border-[#D8CEBC] pb-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-xl font-semibold text-[#1A1815]">
                  Within This Realm
                </h3>
                <span className="text-xs text-[#6A6154]">
                  Zoom closely into {entity.nameEn} on the 3D map or select an entry below
                </span>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {nestedChildren.map((child) => {
                  const childDiscovered = discoveredIds?.has(child.id) ?? false;
                  return (
                    <button
                      key={child.id}
                      type="button"
                      onClick={() => onSelectEntity(child.id)}
                      className="group flex flex-col rounded border border-[#DFD6C3] bg-[#FBF8F1] p-3.5 text-left transition-colors hover:border-[#A62B22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22]"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <div className="flex flex-wrap items-baseline gap-1.5">
                          <span className="font-display text-base font-semibold text-[#1A1815] group-hover:text-[#A62B22]">
                            {child.nameEn}
                          </span>
                          <span className="font-classical text-sm text-[#A62B22]">
                            {child.nameZh}
                          </span>
                        </div>
                        <span
                          className={`text-[11px] ${
                            childDiscovered ? 'text-[#2E5E4E]' : 'text-[#7A7164]'
                          }`}
                        >
                          {childDiscovered ? 'Discovered' : 'Uncharted'}
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#4A433A]">
                        {child.summary}
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* Historical & Mythological Commentary + Accession Grid */}
          <div className="mt-6 grid grid-cols-1 gap-7 md:grid-cols-12">
            <section className="md:col-span-7" aria-label="Historical commentary">
              <h3 className="font-display text-xl font-semibold text-[#1A1815]">
                Historical &amp; Mythological Context
              </h3>
              <div className="mt-3 space-y-3.5 text-[15px] leading-[1.72] text-[#35302A]">
                {entity.historicalDescription.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </section>

            <aside className="md:col-span-5" aria-label="Archival record">
              <h3 className="font-display text-xl font-semibold text-[#1A1815]">
                Archival Record
              </h3>
              <dl className="mt-3 divide-y divide-[#DFD6C3] border-t border-b border-[#DFD6C3] text-sm">
                <div className="py-2.5">
                  <dt className="text-xs text-[#7A7164]">Realm &amp; Direction</dt>
                  <dd className="mt-0.5 text-[#1A1815]">
                    {realmMeta?.nameEn} ({realmMeta?.nameZh}) · {realmMeta?.directionLabel}
                  </dd>
                </div>
                {packMeta && (
                  <div className="py-2.5">
                    <dt className="text-xs text-[#7A7164]">Expansion Pack</dt>
                    <dd className="mt-0.5 text-[#1A1815]">
                      {packMeta.nameEn} · <span className="font-classical">{packMeta.nameZh}</span>
                    </dd>
                  </div>
                )}
                <div className="py-2.5">
                  <dt className="text-xs text-[#7A7164]">{geographyHeading}</dt>
                  <dd className="mt-0.5 text-[#35302A]">{entity.appearanceOrGeography}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs text-[#7A7164]">Historical Significance</dt>
                  <dd className="mt-0.5 text-[#35302A]">{entity.culturalSignificance}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs text-[#7A7164]">Atlas Coordinates</dt>
                  <dd className="mt-0.5 font-mono-tabular text-xs text-[#35302A]">
                    X {entity.coordinates.x >= 0 ? `+${entity.coordinates.x}` : entity.coordinates.x}{' '}
                    / Z {entity.coordinates.z >= 0 ? `+${entity.coordinates.z}` : entity.coordinates.z}
                  </dd>
                </div>
              </dl>
            </aside>
          </div>

          {/* Optional Personal Scholar's Note Editor */}
          {showNoteEditor && (
            <form
              onSubmit={handleNoteSubmit}
              className="mt-6 rounded border border-[#D8CEBC] bg-[#EFE8D8]/70 p-4"
            >
              <label
                htmlFor="lore-personal-note"
                className="block text-xs font-medium text-[#4A433A]"
              >
                Personal Field Note (saved in your local library)
              </label>
              <textarea
                id="lore-personal-note"
                rows={2}
                maxLength={600}
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                placeholder="Record observations, cross-references, or translations..."
                className="mt-2 w-full rounded border border-[#CFC4AE] bg-[#FBF8F1] px-3 py-2 text-sm text-[#1A1815] placeholder:text-[#8F8575] focus:border-[#A62B22] focus:outline-none"
              />
              <div className="mt-2.5 flex items-center justify-between gap-3">
                <span className="text-xs text-[#6B6256]">
                  {noteSavedNotice ? 'Note saved to your library.' : 'Stored locally in this browser.'}
                </span>
                <button
                  type="submit"
                  className="rounded bg-[#1A1815] px-3.5 py-1.5 text-xs font-medium text-[#FBF8F1] transition-colors hover:bg-[#35302A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22]"
                >
                  Save Note
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
