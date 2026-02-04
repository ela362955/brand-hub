# Frontend Core Code Overview

This page documents the React/TSX components used to render the dynamic parts of the Soul Root quiz system.

## Components

### DynamicConcentricRadar.tsx
```tsx
import React from 'react';
import { Radar } from 'react-chartjs-2';

interface Props {
  scores: Record<string, number>; // e.g., { fire: 80, water: 60, ... }
}

const DynamicConcentricRadar: React.FC<Props> = ({ scores }) => {
  const data = {
    labels: Object.keys(scores),
    datasets: [
      {
        label: 'Element Scores',
        data: Object.values(scores),
        backgroundColor: 'rgba(255, 99, 132, 0.2)',
        borderColor: 'rgba(255, 99, 132, 1)',
        borderWidth: 2,
      },
    ],
  };
  const options = {
    scale: {
      ticks: { beginAtZero: true, max: 100 },
    },
    animation: { duration: 800 },
  };
  return <Radar data={data} options={options} />;
};

export default DynamicConcentricRadar;
```

### Result.tsx
```tsx
import React from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

interface Props {
  archetype: string;
  percentage: number; // 0-100
}

const Result: React.FC<Props> = ({ archetype, percentage }) => (
  <div style={{ width: 200, margin: '0 auto' }}>
    <CircularProgressbar
      value={percentage}
      text={archetype}
      styles={buildStyles({
        textSize: '16px',
        pathColor: `rgba(62, 152, 199, ${percentage / 100})`,
        trailColor: '#d6d6d6',
      })}
    />
  </div>
);

export default Result;
```

---

[Next: Appendix – Resource Paths](/WP_Page_6_Appendix_Resources_en.md)
