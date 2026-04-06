import type { Internship } from '../../types';
import { Card } from '../ui/Card';
import { Tag } from '../ui/Tag';

interface InternshipCardProps {
  internship: Internship;
}

export function InternshipCard({ internship }: InternshipCardProps) {
  return (
    <Card className="internship-card">
      <div className="internship-card__header">
        <h3 className="internship-card__title">{internship.title}</h3>
        <p className="internship-card__company">{internship.company}</p>
      </div>
      <div className="internship-card__meta">
        <span>{internship.location}</span>
        <span className="internship-card__type">{internship.type}</span>
      </div>
      <p className="internship-card__desc">{internship.description}</p>
      <div className="internship-card__tags">
        {internship.tags.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>
      <a
        href={internship.applyUrl}
        className="btn btn--secondary"
        onClick={(e) => {
          e.preventDefault();
          window.alert('Apply flow would open here (demo).');
        }}
      >
        Apply
      </a>
    </Card>
  );
}
