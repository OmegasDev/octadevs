import React from "react";

interface OctaIconProps {
  children: React.ReactNode;
  size?: number;
}

export function OctaIcon({ children, size = 56 }: OctaIconProps) {
  return (
    <div
      style={{ width: size, height: size }}
      className="flex items-center justify-center rounded-2xl 
      bg-gradient-to-br from-primary/20 to-accent/40 
      border border-primary/20 shadow-lg backdrop-blur-md"
    >
      <div className="text-primary">{children}</div>
    </div>
  );
}