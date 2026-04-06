import type { InputHTMLAttributes } from 'react';

interface SearchInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
}

export function SearchInput({
  label,
  id,
  className = '',
  ...props
}: SearchInputProps) {
  return (
    <div className={`search-field ${className}`.trim()}>
      <label htmlFor={id} className="visually-hidden">
        {label}
      </label>
      <span className="search-field__icon" aria-hidden>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path
            d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <input id={id} type="search" className="search-field__input" {...props} />
    </div>
  );
}
