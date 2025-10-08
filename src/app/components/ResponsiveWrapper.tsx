'use client';

import React, { ReactNode } from 'react';

interface ResponsiveWrapperProps {
  children: ReactNode;
}

export default function ResponsiveWrapper({ children }: ResponsiveWrapperProps) {
  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
      {children}
    </div>
  );
}
