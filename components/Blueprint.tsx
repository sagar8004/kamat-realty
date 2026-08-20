import React from 'react';

type BlueprintProps = {
  cols?: number;
  rows?: number;
  showTicks?: boolean;
  className?: string;
  style?: React.CSSProperties;
};

export default function Blueprint({ cols = 6, rows = 3, showTicks = true, className = '', style }: BlueprintProps) {
  const vLines = [];
  const hLines = [];

  for (let i = 1; i < cols; i++) {
    const x = (1000 / cols) * i;
    vLines.push(
      <React.Fragment key={`v-${i}`}>
        <line x1={x} y1={0} x2={x} y2={600} />
        {showTicks && (
          <text x={x + 6} y={16} className="tick">
            {String(i).padStart(2, '0')}
          </text>
        )}
      </React.Fragment>
    );
  }

  for (let j = 1; j < rows; j++) {
    const y = (600 / rows) * j;
    hLines.push(<line key={`h-${j}`} x1={0} y1={y} x2={1000} y2={y} />);
  }

  return (
    <div className={`blueprint ${className}`} style={style}>
      <svg viewBox="0 0 1000 600" preserveAspectRatio="none">
        {vLines}
        {hLines}
      </svg>
    </div>
  );
}
