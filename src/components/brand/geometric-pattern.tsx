"use client";

import React from "react";

interface PatternProps {
  className?: string;
  opacity?: number;
}

export function NotumGeometricPattern({ className = "", opacity = 0.06 }: PatternProps) {
  return (
    <div
      className={`absolute inset-0 pointer-events-none overflow-hidden select-none mask-radial-fade ${className}`}
      aria-hidden="true"
    >
      <div
        className="w-full h-full"
        style={{
          opacity: Math.min(opacity, 0.08),
          backgroundImage: "url('/pattern-3.png')",
          backgroundRepeat: "repeat",
          backgroundSize: "260px auto",
        }}
      />
    </div>
  );
}

export function TechnicalGridOverlay({ className = "" }: { className?: string }) {
  return (
    <div
      className={`absolute inset-0 pointer-events-none bg-grid-tech mask-radial-fade opacity-60 ${className}`}
      aria-hidden="true"
    />
  );
}
