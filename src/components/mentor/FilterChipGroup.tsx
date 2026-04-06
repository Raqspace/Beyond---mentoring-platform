interface FilterChipGroupProps {
  label: string;
  options: string[];
  selected: string[];
  onToggle: (value: string) => void;
}

export function FilterChipGroup({
  label,
  options,
  selected,
  onToggle,
}: FilterChipGroupProps) {
  return (
    <fieldset className="filter-group">
      <legend className="filter-group__legend">{label}</legend>
      <ul className="filter-group__chips">
        {options.map((opt) => {
          const isOn = selected.includes(opt);
          return (
            <li key={opt}>
              <button
                type="button"
                className={`filter-chip${isOn ? ' filter-chip--active' : ''}`}
                aria-pressed={isOn}
                onClick={() => onToggle(opt)}
              >
                {opt}
              </button>
            </li>
          );
        })}
      </ul>
    </fieldset>
  );
}
