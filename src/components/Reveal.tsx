import React from 'react';
import { useBidirectionalReveal } from '../hooks/useBidirectionalReveal';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  direction?: 'up' | 'down';
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delayMs = 0,
  direction = 'up',
}) => {
  const { ref, isVisible } = useBidirectionalReveal<HTMLDivElement>(0.12);

  return (
    <div
      ref={ref}
      data-visible={isVisible ? 'true' : 'false'}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`${
        direction === 'down' ? 'reveal-item-up' : 'reveal-item'
      } ${className}`}
    >
      {children}
    </div>
  );
};
