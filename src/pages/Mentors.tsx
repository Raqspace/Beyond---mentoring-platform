import { useMemo, useState, useCallback } from 'react';
import {
  mentors,
  allMentorSkills,
  allMentorInterests,
} from '../data/mentors';
import { MentorCard } from '../components/mentor/MentorCard';
import { FilterChipGroup } from '../components/mentor/FilterChipGroup';
import { SearchInput } from '../components/ui/SearchInput';

function toggleInList(list: string[], value: string): string[] {
  return list.includes(value)
    ? list.filter((x) => x !== value)
    : [...list, value];
}

export function Mentors() {
  const [query, setQuery] = useState('');
  const [skillFilter, setSkillFilter] = useState<string[]>([]);
  const [interestFilter, setInterestFilter] = useState<string[]>([]);

  const onSkillToggle = useCallback((v: string) => {
    setSkillFilter((prev) => toggleInList(prev, v));
  }, []);
  const onInterestToggle = useCallback((v: string) => {
    setInterestFilter((prev) => toggleInList(prev, v));
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return mentors.filter((m) => {
      const matchesQuery =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.bio.toLowerCase().includes(q) ||
        m.skills.some((s) => s.toLowerCase().includes(q)) ||
        m.interests.some((i) => i.toLowerCase().includes(q));

      const matchesSkills =
        skillFilter.length === 0 ||
        skillFilter.some((s) => m.skills.includes(s));

      const matchesInterests =
        interestFilter.length === 0 ||
        interestFilter.some((i) => m.interests.includes(i));

      return matchesQuery && matchesSkills && matchesInterests;
    });
  }, [query, skillFilter, interestFilter]);

  return (
    <div className="page page--mentors">
      <div className="container page-head">
        <p className="eyebrow">Directory</p>
        <h1 className="page-title">Mentors</h1>
        <p className="page-subtitle">
          Filter by skills and interests, or search by name and keywords.
        </p>
        <SearchInput
          id="mentor-search"
          label="Search mentors"
          placeholder="Search by name, skill, or topic…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="page-head__search"
        />
      </div>

      <div className="container mentors-layout">
        <aside className="mentors-sidebar" aria-label="Filters">
          <FilterChipGroup
            label="Skills"
            options={allMentorSkills}
            selected={skillFilter}
            onToggle={onSkillToggle}
          />
          <FilterChipGroup
            label="Interests"
            options={allMentorInterests}
            selected={interestFilter}
            onToggle={onInterestToggle}
          />
          {(skillFilter.length > 0 || interestFilter.length > 0) && (
            <button
              type="button"
              className="btn btn--ghost filters-clear"
              onClick={() => {
                setSkillFilter([]);
                setInterestFilter([]);
              }}
            >
              Clear filters
            </button>
          )}
        </aside>
        <div className="mentors-grid-wrap">
          <p className="results-count" aria-live="polite">
            Showing {filtered.length} mentor{filtered.length !== 1 ? 's' : ''}
          </p>
          <ul className="mentors-grid">
            {filtered.map((m) => (
              <li key={m.id}>
                <MentorCard mentor={m} />
              </li>
            ))}
          </ul>
          {filtered.length === 0 && (
            <p className="empty-state">
              No mentors match those filters. Try clearing a filter or
              broadening your search.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
