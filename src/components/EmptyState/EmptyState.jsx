import React from 'react';
import './EmptyState.css';
import Button from '../Button/Button';

const EmptyState = ({
  icon,
  title = 'No Items Found',
  description = 'It looks like we couldn\'t find what you were looking for.',
  actionLabel,
  onAction,
}) => {
  return (
    <div className="empty-state animate-fade-in">
      <div className="empty-icon">
        {icon || (
          <svg
            width="36"
            height="36"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="8" y1="12" x2="16" y2="12" />
          </svg>
        )}
      </div>
      <h3 className="empty-title">{title}</h3>
      <p className="empty-desc">{description}</p>
      {actionLabel && onAction && (
        <Button variant="primary" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

export default EmptyState;
