import type { TrainingOpportunity } from '../../types';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

interface TrainingCardProps {
  training: TrainingOpportunity;
}

function formatDate(iso: string) {
  try {
    return new Intl.DateTimeFormat('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(iso + 'T12:00:00'));
  } catch {
    return iso;
  }
}

export function TrainingCard({ training }: TrainingCardProps) {
  return (
    <Card className="training-card">
      <h3 className="training-card__name">{training.programName}</h3>
      <p className="training-card__location">
        {training.city}
        {training.venue ? ` · ${training.venue}` : ''}
      </p>
      <p className="training-card__date">
        <time dateTime={training.date}>{formatDate(training.date)}</time>
      </p>
      <p className="training-card__desc">{training.description}</p>
      <Button
        variant="secondary"
        type="button"
        onClick={() => window.alert('Signup flow would open here (demo).')}
      >
        Sign up
      </Button>
    </Card>
  );
}
