import { useMemo, useState } from 'react';
import { internships } from '../data/internships';
import type { InternshipType } from '../types';
import { InternshipCard } from '../components/internship/InternshipCard';
import { SearchInput } from '../components/ui/SearchInput';

const types: (InternshipType | 'all')[] = ['all', 'Remote', 'Hybrid', 'On-site'];

export function Internships() {
  const [query, setQuery] = useState('');
  const [type, setType] = useState<InternshipType | 'all'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return internships.filter((i) => {
      const matchesQ =
        !q ||
        i.title.toLowerCase().includes(q) ||
        i.company.toLowerCase().includes(q) ||
        i.location.toLowerCase().includes(q) ||
        i.description.toLowerCase().includes(q) ||
        i.tags.some((t) => t.toLowerCase().includes(q));
      const matchesType = type === 'all' || i.type === type;
      return matchesQ && matchesType;
    });
  }, [query, type]);

  return (
    <div className="page">
      <div className="container page-head">
        <p className="eyebrow">Early career</p>
        <h1 className="page-title">Internships Available</h1>
        <p className="page-subtitle">
          Sample openings to explore — filter by work arrangement or search by
          role, company, or location.
        </p>
        <SearchInput
          id="internship-search"
          label="Search internships"
          placeholder="Search by title, company, or keyword…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="page-head__search"
        />
        <div className="internship-type-filters">
          {types.map((t) => (
            <button
              key={t}
              type="button"
              className={`type-pill${type === t ? ' type-pill--active' : ''}`}
              aria-pressed={type === t}
              onClick={() => setType(t)}
            >
              {t === 'all' ? 'All types' : t}
            </button>
          ))}
        </div>
      </div>

      <div className="container">
        <p className="results-count" aria-live="polite">
          {filtered.length} listing{filtered.length !== 1 ? 's' : ''}
        </p>
        <ul className="internships-grid">
          {filtered.map((i) => (
            <li key={i.id}>
              <InternshipCard internship={i} />
            </li>
          ))}
        </ul>
        {filtered.length === 0 && (
          <p className="empty-state">No internships match those filters.</p>
        )}
      </div>
    </div>
  );
}
