import { SHAN_HAI_ENTITIES } from '../data/expansionRegistry';

interface AboutPageProps {
  onReturnAtlas: () => void;
  onEnterExplorer: () => void;
}

const WOODBLOCK_EDITION_IMAGE =
  '/src/assets/images/shanhai_woodblock_plate_1796488484340.jpg';

/**
 * Single-column museum editorial page introducing the Classic of Mountains and Seas
 * (山海經) with a woodblock-edition plate and creator attribution.
 */
export function AboutPage({ onReturnAtlas, onEnterExplorer }: AboutPageProps) {
  const totalEntities = SHAN_HAI_ENTITIES.length;

  return (
    <section
      aria-label="About Shan Hai Jing Atlas"
      data-testid="about-page"
      className="fixed inset-x-0 top-14 bottom-0 z-25 overflow-y-auto bg-[#F7F3EA] text-[#1A1815] archival-scroll"
    >
      <div className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
        {/* Top Archive Metadata Line & Back Action */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D8CEBC] pb-5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-tabular text-[11px] tracking-[0.18em] text-[#7A7164] uppercase">
            <span>Archival Monograph</span>
            <span aria-hidden="true">·</span>
            <span className="font-classical tracking-[0.12em] text-[#5A5247]">
              山海經十八卷
            </span>
          </div>

          <button
            type="button"
            onClick={onReturnAtlas}
            className="text-xs font-medium text-[#5A5247] underline decoration-[#C5B8A0] underline-offset-4 transition-colors hover:text-[#A62B22] hover:decoration-[#A62B22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22]"
          >
            Return to 3D Atlas
          </button>
        </div>

        {/* Masthead Title Block */}
        <header className="border-b border-[#D8CEBC] py-9 sm:py-12">
          <p className="flex flex-wrap items-center gap-2.5 text-base text-[#A62B22] sm:text-lg">
            <span className="font-classical tracking-[0.22em]">山海經</span>
            <span aria-hidden="true" className="text-[#C5B8A0]">
              ·
            </span>
            <span className="font-display italic tracking-[0.06em] text-[#88211A]">
              Shan Hai Jing
            </span>
          </p>
          <h1
            className="mt-3 font-display text-4xl leading-[1.12] font-semibold tracking-tight text-[#1A1815] sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            The Classic of Mountains and Seas
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#5A5247] sm:text-lg">
            An ancient Chinese cosmographical compendium of sacred ranges, encircling seas,
            ancestral deities, and mythic fauna—reimagined as a living three-dimensional relief
            atlas.
          </p>
        </header>

        {/* Single-Column Editorial Essay & Woodblock Edition Plate */}
        <article className="space-y-8 py-10 text-[16px] leading-[1.82] text-[#2F2A24]">
          <section>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[#1A1815]">
              Origins &amp; Cosmographical Vision
            </h2>
            <p className="mt-3">
              <span className="float-left mr-3 mt-1 font-display text-5xl leading-[0.82] font-semibold text-[#A62B22]">
                C
              </span>
              ompiled across the Warring States period through the early Western Han dynasty (circa
              4th–1st century BCE) and later edited by imperial bibliographers Liu Xiang and Liu
              Xin, the <em className="font-display text-lg">Shan Hai Jing</em> preserves some of the
              earliest written records of Chinese sacred geography and pre-imperial mythology.
            </p>
            <p className="mt-4">
              Rather than separating natural history from ritual imagination, the text charts a
              unified cosmos. Across eighteen scrolls—grouped into the{' '}
              <em className="font-display text-lg">Classic of Mountains</em>,{' '}
              <em className="font-display text-lg">Classic of the Seas</em>, and{' '}
              <em className="font-display text-lg">Great Wilderness</em>—peaks carry mineral veins,
              medicinal herbs, and guardian spirits; rivers issue toward the Four Seas; and distant
              kingdoms along the outer horizons mark the cyclical paths of the sun, moon, and stars.
            </p>
          </section>

          <section className="border-t border-[#E4DCCB] pt-7">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[#1A1815]">
              From Lost Illustrations to Living Relief
            </h2>
            <p className="mt-3">
              Classical scholars such as Guo Pu (276–324 CE) and Tao Yuanming admired the text
              alongside its paired pictorial scrolls—the{' '}
              <em className="font-display text-lg">Shan Hai Tu</em>—whose original maps have long
              perished. Later Ming and Qing woodblock editions reconstructed those lost plates as
              imaginative ink engravings.
            </p>

            {/* Woodblock Edition Illustration */}
            <figure className="my-7 border border-[#D8CEBC] bg-[#EFE8D8] p-3 sm:p-4">
              <div className="overflow-hidden border border-[#CFC4AE] bg-[#F5EFE1] p-2">
                <img
                  src={WOODBLOCK_EDITION_IMAGE}
                  alt="Woodblock print illustration in the style of Ming and Qing editions of the Shan Hai Jing, depicting mythic creatures among sacred peaks and swirling sea waves"
                  className="block w-full object-contain mix-blend-multiply"
                />
              </div>
              <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-3 text-xs text-[#6B6256]">
                <span>
                  Woodblock print in the tradition of Ming and Qing{' '}
                  <em className="font-display text-sm text-[#4B443B]">Shan Hai Jing</em> editions
                </span>
                <span className="shrink-0 whitespace-nowrap font-classical">
                  山海經木刻版畫
                </span>
              </figcaption>
            </figure>

            <p>
              This interactive atlas renders that cosmography in blue-and-green mineral relief (
              <span className="font-classical">青綠山水</span>). Across the Five Cardinal Realms,{' '}
              <span className="font-mono-tabular">{totalEntities}</span> curated entries bring
              together mountains, rivers, deities, and creatures under a rotating night sky charted
              with traditional Chinese star mansions (
              <span className="font-classical">星官</span>).
            </p>
          </section>

          <blockquote className="border-y border-[#D8CEBC] py-5 font-display text-xl leading-snug italic text-[#3B342C]">
            “Tracing the Five Cardinal Ranges across inner earth, the Four Seas at its shore, and
            the Great Wilderness beyond—where heaven turns above Kunlun.”
          </blockquote>
        </article>

        {/* Creator Attribution & Launch Actions */}
        <footer className="py-10">
          <div className="flex flex-col gap-6 border border-[#D8CEBC] bg-[#EFE8D8]/70 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <p className="max-w-lg text-sm leading-relaxed text-[#4B443B]">
              Created by <strong className="font-semibold text-[#1A1815]">Gek Siong Low</strong> to
              make the spatial poetry, waterways, creatures, deities, and starlore of the{' '}
              <em className="font-display text-base">Shan Hai Jing</em> tangible to explore in
              three-dimensional relief and on foot.
            </p>

            <div className="flex shrink-0 flex-col gap-3">
              <button
                type="button"
                onClick={onReturnAtlas}
                className="inline-flex items-center justify-center rounded-md bg-[#A62B22] px-5 py-2.5 text-sm font-medium text-[#FBF8F1] whitespace-nowrap transition-colors hover:bg-[#88211A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22] sm:w-52"
              >
                Explore the 3D Atlas
              </button>
              <button
                type="button"
                onClick={onEnterExplorer}
                className="inline-flex items-center justify-center rounded-md border border-[#1A1815] bg-[#FBF8F1] px-5 py-2.5 text-sm font-medium text-[#1A1815] whitespace-nowrap transition-colors hover:bg-[#1A1815] hover:text-[#FBF8F1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62B22] sm:w-52"
              >
                Enter Explorer Mode
              </button>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}
