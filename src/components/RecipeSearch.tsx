import { useMemo, useRef, useState } from 'react';

export interface RecipeCardData {
  href: string;
  title: string;
  summary: string;
  image?: { src: string; width: number; height: number };
  origin?: string;
  prepTime: number;
  totalTime: number;
}

interface Props {
  cards: RecipeCardData[];
  searchPlaceholder: string;
  noResults: string;
  minutes: string;
  prep: string;
  total: string;
  recipeHeading: string;
  clearSearch: string;
  locale: string;
}

/** Substring match scores 2, subsequence (fuzzy) match scores 1, otherwise 0. */
function matchScore(text: string, q: string, locale: string): number {
  const t = (text || '').toLocaleLowerCase(locale);
  const query = (q || '').trim().toLocaleLowerCase(locale);
  if (!query) return 1;
  if (t.includes(query)) return 2;
  let ti = 0;
  for (let qi = 0; qi < query.length; qi++) {
    const idx = t.indexOf(query[qi], ti);
    if (idx === -1) return 0;
    ti = idx + 1;
  }
  return 1;
}

export default function RecipeSearch({ cards, searchPlaceholder, noResults, minutes, prep, total, recipeHeading, clearSearch, locale }: Props) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const clear = () => { setQuery(''); inputRef.current?.focus(); };

  const results = useMemo(() => {
    return cards
      .map((card) => ({
        card,
        score: Math.max(matchScore(card.title, query, locale), matchScore(card.summary, query, locale)),
      }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score || a.card.title.localeCompare(b.card.title, locale))
      .map((x) => x.card);
  }, [cards, query, locale]);

  return (
    <section id="recipes" className="recipe-collection" aria-labelledby="recipes-heading">
      <div className="collection-toolbar">
        <h2 id="recipes-heading">{recipeHeading} <span className="recipe-count" role="status">({results.length})</span></h2>
        <div className="recipe-search">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" />
          </svg>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Escape') clear(); }}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            aria-controls="recipe-results"
          />
          {query && <button type="button" onClick={clear} aria-label={clearSearch}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6" /></svg>
          </button>}
        </div>
      </div>
      <div id="recipe-results">
        {results.length === 0 ? (
          <div className="search-empty">
            <p>{noResults}</p>
            <button type="button" onClick={clear}>{clearSearch}</button>
          </div>
        ) : (
          <div className="recipe-grid">
            {results.map((card) => (
              <a key={card.href} href={card.href} className="recipe-card">
                <div className="card-picture">
                  {card.image ? (
                    <img src={card.image.src} alt="" width={card.image.width} height={card.image.height} loading="lazy" />
                  ) : <span className="font-heading">{card.title}</span>}
                </div>
                <div className="card-copy">
                  <h3>{card.title}</h3>
                  <p>{card.summary}</p>
                  <div className="card-meta">
                    {card.origin && <span className="card-origin">{card.origin}</span>}
                    <span>{prep}: {card.prepTime} {minutes}</span>
                    <span>
                      <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><circle cx="10" cy="10" r="7" /><path d="M10 6v4l2.5 1.5" /></svg>
                      {total}: {card.totalTime} {minutes}
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
