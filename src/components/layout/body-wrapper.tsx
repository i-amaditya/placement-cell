'use client';

import type { ReactNode } from 'react';
import { useSettings } from '@/context/settings-context';
import { cn } from '@/lib/utils';

export function BodyWrapper({ children }: { children: ReactNode }) {
  const { textSizeMultiplier, highlightLinks } = useSettings();

  return (
    <div
      className="flex flex-col flex-grow" // Use flex-grow to ensure it fills space
      style={{ fontSize: `${textSizeMultiplier * 100}%` }} // Apply text size multiplier
      data-highlight-links={highlightLinks} // Apply link highlighting attribute
    >
      {children}
    </div>
  );
}
