import type { Resource } from '../../types';
import { resourceCategoryLabels } from '../../data/resources';
import { Card } from '../ui/Card';
import { Tag } from '../ui/Tag';

interface ResourceCardProps {
  resource: Resource;
}

export function ResourceCard({ resource }: ResourceCardProps) {
  return (
    <Card className="resource-card">
      <p className="resource-card__category">
        {resourceCategoryLabels[resource.category]}
      </p>
      <h3 className="resource-card__title">{resource.title}</h3>
      <p className="resource-card__desc">{resource.description}</p>
      <div className="resource-card__footer">
        {resource.tag ? <Tag>{resource.tag}</Tag> : null}
        <a href={resource.url} className="resource-card__link">
          Open resource
          <span aria-hidden> →</span>
        </a>
      </div>
    </Card>
  );
}
