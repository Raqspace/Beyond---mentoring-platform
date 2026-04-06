import { useMemo, useState } from 'react';
import { trainingOpportunities } from '../data/training';
import { TrainingCard } from '../components/training/TrainingCard';
import { SearchInput } from '../components/ui/SearchInput';

export function Training() {
  const [query, setQuery] = useState('');

  const cities = useMemo(
    () =>
      [...new Set(trainingOpportunities.map((t) => t.city))].sort(),
    []
  );
  const [city, setCity] = useState<string | 'all'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return trainingOpportunities.filter((t) => {
      const matchesQ =
        !q ||
        t.programName.toLowerCase().includes(q) ||
        t.city.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        (t.venue && t.venue.toLowerCase().includes(q));
      const matchesCity = city === 'all' || t.city === city;
      return matchesQ && matchesCity;
    });
  }, [query, city]);

  return (
    <div className="page">
      <div className="container page-head">
        <p className="eyebrow">Near you</p>
        <h1 className="page-title">Training opportunities near you</h1>
        <p className="page-subtitle">
          In-person workshops and programs (mock data). Search or filter by
          city to see what is coming up.
        </p>
        <SearchInput
          id="training-search"
          label="Search training"
          placeholder="Search programs or venues…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="page-head__search"
        />
        <div className="city-filter">
          <label htmlFor="city-select" className="city-filter__label">
            City
          </label>
          <select
            id="city-select"
            className="city-select"
            value={city}
            onChange={(e) =>
              setCity(e.target.value === 'all' ? 'all' : e.target.value)
            }
          >
            <option value="all">All cities</option>
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="container">
        <p className="results-count" aria-live="polite">
          {filtered.length} program{filtered.length !== 1 ? 's' : ''}
        </p>
        <ul className="training-grid">
          {filtered.map((t) => (
            <li key={t.id}>
              <TrainingCard training={t} />
            </li>
          ))}
        </ul>
        {filtered.length === 0 && (
          <p className="empty-state">No programs match that search or city.</p>
        )}
      </div>
    </div>
  );
}
