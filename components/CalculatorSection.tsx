'use client';

import React, { ReactNode } from 'react';

interface CalculatorSectionProps {
  title: string;
  emoji: string;
  children: ReactNode;
}

export default function CalculatorSection({
  title,
  emoji,
  children,
}: CalculatorSectionProps) {
  return (
    <div className="mb-8 p-6 bg-gray-100 rounded-lg border-l-4 border-blue-500">
      <h2 className="text-lg font-semibold text-blue-600 mb-4 uppercase tracking-wide">
        {emoji} {title}
      </h2>
      {children}
    </div>
  );
}
