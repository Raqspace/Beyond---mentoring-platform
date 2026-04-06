import { useMemo, useState } from 'react';
import {
  resources,
  resourceCategoryLabels,
} from '../data/resources';
import type { ResourceCategory } from '../types';
import { ResourceCard } from '../components/resource/ResourceCard';
import { SearchInput } from '../components/ui/SearchInput';

const categories: ResourceCategory[] = [
  'career growth',
  'leadership',
  'networking',
  'scholarships',
  'community support',
];

export function Resources() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ResourceCategory | 'all'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return resources.filter((r) => {
      const matchesQ =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q);
      const matchesCat = category === 'all' || r.category === category;
      return matchesQ && matchesCat;
    });
  }, [query, category]);

  return (
    <div className="page">
      <div className="container page-head">
        <p className="eyebrow">Grow with intention</p>
        <h1 className="page-title">Resources</h1>
        <p className="page-subtitle">
          Curated picks for career growth, leadership, networking, scholarships,
          and community support.
        </p>
        <SearchInput
          id="resource-search"
          label="Search resources"
          placeholder="Search resources…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="page-head__search"
        />
        <div className="resource-tabs" role="tablist" aria-label="Categories">
          <button
            type="button"
            role="tab"
            aria-selected={category === 'all'}
            className={`resource-tab${category === 'all' ? ' resource-tab--active' : ''}`}
            onClick={() => setCategory('all')}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={category === c}
              className={`resource-tab${category === c ? ' resource-tab--active' : ''}`}
              onClick={() => setCategory(c)}
            >
              {resourceCategoryLabels[c]}
            </button>
          ))}
        </div>
      </div>

      <div className="container">
        <ul className="resources-grid">
          {filtered.map((r) => (
            <li key={r.id}>
              <ResourceCard resource={r} />
            </li>
          ))}
        </ul>
        {filtered.length === 0 && (
          <p className="empty-state">No resources match that search.</p>
        )}
      </div>
    </div>
  );
}
