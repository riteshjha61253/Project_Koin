import React from "react";

interface SkeletonProps {
  className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({ className = "" }) => (
  <div className={`skeleton ${className}`} />
);

export const CardSkeleton: React.FC = () => (
  <div className="card-skeleton">
    <Skeleton className="sk-title" />
    <div className="sk-grid">
      {Array.from({ length: 9 }).map((_, i) => (
        <Skeleton key={i} className="sk-cell" />
      ))}
    </div>
    <Skeleton className="sk-total" />
  </div>
);