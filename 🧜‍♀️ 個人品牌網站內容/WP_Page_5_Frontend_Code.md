# WP Page 5: 前端核心程式碼

本頁面說明用於渲染 Soul Root 測驗系統動態部分的 React/TSX 元件。

## 元件說明

### DynamicConcentricRadar.tsx (動態同心雷達圖)
此元件用於顯示五大元素的得分分佈。

```tsx
import React from 'react';
import { Radar } from 'react-chartjs-2';

interface Props {
  scores: Record<string, number>; // 例如：{ fire: 80, water: 60, ... }
}

const DynamicConcentricRadar: React.FC<Props> = ({ scores }) => {
  const data = {
    labels: Object.keys(scores),
    datasets: [
      {
        label: '元素得分',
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

### Result.tsx (結果展示)
此元件用於顯示最終確定的靈魂原型與百分比。

```tsx
import React from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

interface Props {
  archetype: string; // 原型名稱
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

**下一步**: [WP Page 6: 附錄：資源路徑](WP_Page_6_Appendix_Resources.md)
