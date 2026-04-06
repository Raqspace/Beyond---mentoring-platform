import { Link } from 'react-router-dom';
import type { Mentor } from '../../types';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Tag } from '../ui/Tag';

interface MentorCardProps {
  mentor: Mentor;
}

export function MentorCard({ mentor }: MentorCardProps) {
  return (
    <Card className="mentor-card">
      <div className="mentor-card__top">
        <img
          src={mentor.photoUrl}
          alt=""
          className="mentor-card__avatar"
          width={72}
          height={72}
          loading="lazy"
        />
        <div className="mentor-card__head">
          <h3 className="mentor-card__name">{mentor.name}</h3>
          <p className="mentor-card__title">
            {mentor.title}
            {mentor.company ? ` · ${mentor.company}` : ''}
          </p>
        </div>
      </div>
      <p className="mentor-card__bio">{mentor.bio}</p>
      <div className="mentor-card__tags">
        {mentor.skills.slice(0, 3).map((s) => (
          <Tag key={s}>{s}</Tag>
        ))}
      </div>
      <p className="mentor-card__availability">
        <strong>Availability:</strong> {mentor.availability}
      </p>
      <div className="mentor-card__actions">
        <Link to={`/mentors/${mentor.id}`} className="mentor-card__profile-link">
          View profile
        </Link>
        <Button type="button" variant="primary">
          Connect
        </Button>
      </div>
    </Card>
  );
}
