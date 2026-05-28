import React from 'react';

interface WireframeBoxProps {
  children?: React.ReactNode;
  className?: string;
  dashed?: boolean;
}

export function WireframeBox({ children, className = '', dashed = false }: WireframeBoxProps) {
  return (
    <div className={`border-2 ${dashed ? 'border-dashed' : 'border-solid'} border-black bg-white p-4 ${className}`}>
      {children}
    </div>
  );
}

export function PlaceholderImage({ className = '' }: { className?: string }) {
  return (
    <div className={`relative border-2 border-black bg-gray-50 overflow-hidden ${className}`}>
      <div className="absolute inset-0 flex items-center justify-center">
        <svg className="w-full h-full text-gray-200" viewBox="0 0 100 100" preserveAspectRatio="none">
          <line x1="0" y1="0" x2="100" y2="100" stroke="black" strokeWidth="0.5" />
          <line x1="100" y1="0" x2="0" y2="100" stroke="black" strokeWidth="0.5" />
        </svg>
      </div>
    </div>
  );
}
