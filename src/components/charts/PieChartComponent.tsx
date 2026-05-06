// ============================================
// PIE CHART COMPONENT - FIXED tooltip payload readonly issue
// ============================================

import React, { useState } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Sector,
} from 'recharts';
import type { ChartDataPoint } from '../../types';
import { CHART_PALETTE } from '../../utils/constants';

// ─── Tooltip Types ───────────────────────────

interface TooltipPayloadItem {
  name?: string | number;
  value?: number | string;
  color?: string;
  payload?: { fill?: string };
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: ReadonlyArray<TooltipPayloadItem>;
}

// ─── Helpers ─────────────────────────────────

const toNumber = (value: number | string | undefined): number => {
  if (typeof value === 'number') return value;
  const parsed = Number(value ?? 0);
  return Number.isNaN(parsed) ? 0 : parsed;
};

// ─── Custom Tooltip ──────────────────────────

const CustomTooltip: React.FC<CustomTooltipProps> = ({ active, payload }) => {
  if (!active || !payload?.length) return null;

  const data = payload[0];
  const numericValue = toNumber(data.value);

  return (
    <div
      style={{
        background: 'var(--bg-primary)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--border-radius-sm)',
        padding: '10px 14px',
        boxShadow: 'var(--shadow-lg)',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
      }}
    >
      <div
        style={{
          width: '10px',
          height: '10px',
          borderRadius: '2px',
          background: data.payload?.fill ?? data.color ?? '#3b82f6',
        }}
      />
      <div>
        <p
          style={{
            fontSize: '12px',
            color: 'var(--text-tertiary)',
            marginBottom: '2px',
          }}
        >
          {data.name !== undefined ? String(data.name) : ''}
        </p>
        <p
          style={{
            fontSize: '14px',
            fontWeight: 600,
            color: 'var(--text-primary)',
          }}
        >
          {numericValue.toLocaleString()}
        </p>
      </div>
    </div>
  );
};

// ─── Active Shape Types ──────────────────────

interface ActiveShapeProps {
  cx?: number;
  cy?: number;
  innerRadius?: number;
  outerRadius?: number;
  startAngle?: number;
  endAngle?: number;
  fill?: string;
  payload?: { name: string };
  value?: number;
  percent?: number;
}

// ─── Active Shape Renderer ───────────────────

const renderActiveShape = (props: ActiveShapeProps): React.ReactElement => {
  const {
    cx = 0,
    cy = 0,
    innerRadius = 0,
    outerRadius = 0,
    startAngle = 0,
    endAngle = 0,
    fill = '#3b82f6',
    payload,
    value = 0,
    percent = 0,
  } = props;

  return (
    <g>
      <text
        x={cx}
        y={cy - 10}
        textAnchor="middle"
        fill="var(--text-primary)"
        style={{ fontSize: '16px', fontWeight: 700 }}
      >
        {payload?.name ?? ''}
      </text>

      <text
        x={cx}
        y={cy + 14}
        textAnchor="middle"
        fill="var(--text-tertiary)"
        style={{ fontSize: '13px' }}
      >
        {value.toLocaleString()} ({(percent * 100).toFixed(1)}%)
      </text>

      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 8}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
      />

      <Sector
        cx={cx}
        cy={cy}
        startAngle={startAngle}
        endAngle={endAngle}
        innerRadius={outerRadius + 12}
        outerRadius={outerRadius + 16}
        fill={fill}
      />
    </g>
  );
};

// ─── Component Props ─────────────────────────

interface PieChartComponentProps {
  data: ChartDataPoint[];
  height?: number;
  innerRadius?: number;
  outerRadius?: number;
  title?: string;
  showLegend?: boolean;
}

// ─── Internal chart entry type ───────────────

interface ChartEntry {
  name: string;
  value?: number;
  [key: string]: string | number | undefined;
}

// ─── Main Component ──────────────────────────

const PieChartComponent: React.FC<PieChartComponentProps> = ({
  data,
  height = 350,
  innerRadius = 70,
  outerRadius = 120,
  title,
  showLegend = true,
}) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const handleMouseEnter = (_: unknown, index: number): void => {
    setActiveIndex(index);
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const PieAny = Pie as any;

  return (
    <div>
      {title && (
        <h4
          style={{
            fontSize: '16px',
            fontWeight: 600,
            color: 'var(--text-primary)',
            marginBottom: '20px',
          }}
        >
          {title}
        </h4>
      )}

      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <PieAny
            data={data as ChartEntry[]}
            cx="50%"
            cy="50%"
            innerRadius={innerRadius}
            outerRadius={outerRadius}
            dataKey="value"
            activeIndex={activeIndex}
            activeShape={renderActiveShape}
            onMouseEnter={handleMouseEnter}
            strokeWidth={2}
            stroke="var(--bg-primary)"
          >
            {data.map((_, idx) => (
              <Cell
                key={`cell-${idx}`}
                fill={CHART_PALETTE[idx % CHART_PALETTE.length]}
              />
            ))}
          </PieAny>

          <Tooltip
            content={(props) => (
              <CustomTooltip
                active={props.active}
                payload={
                  props.payload as unknown as ReadonlyArray<TooltipPayloadItem>
                }
              />
            )}
          />
        </PieChart>
      </ResponsiveContainer>

      {showLegend && (
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '16px',
            marginTop: '16px',
          }}
        >
          {data.map((entry, idx) => (
            <div
              key={entry.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                cursor: 'pointer',
                opacity: activeIndex === idx ? 1 : 0.65,
                transition: 'var(--transition-fast)',
              }}
              onMouseEnter={() => setActiveIndex(idx)}
            >
              <div
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '3px',
                  background: CHART_PALETTE[idx % CHART_PALETTE.length],
                }}
              />
              <span
                style={{
                  fontSize: '12px',
                  color: 'var(--text-secondary)',
                  fontWeight: 500,
                }}
              >
                {entry.name}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PieChartComponent;