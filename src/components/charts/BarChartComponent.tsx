// ============================================
// BAR CHART COMPONENT - FIXED tooltip payload readonly issue
// ============================================

import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  Legend,
} from 'recharts';
import type { ChartDataPoint } from '../../types';
import { CHART_PALETTE } from '../../utils/constants';

// ─── Tooltip Types ───────────────────────────

interface TooltipPayloadItem {
  color?: string;
  value?: number | string;
  name?: string | number;
  dataKey?: string | number;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: ReadonlyArray<TooltipPayloadItem>;
  label?: string | number;
}

// ─── Helpers ─────────────────────────────────

const toNumber = (value: number | string | undefined): number => {
  if (typeof value === 'number') return value;
  const parsed = Number(value ?? 0);
  return Number.isNaN(parsed) ? 0 : parsed;
};

// ─── Custom Tooltip ──────────────────────────

const CustomTooltip: React.FC<CustomTooltipProps> = ({
  active,
  payload,
  label,
}) => {
  if (!active || !payload?.length) return null;

  return (
    <div
      style={{
        background: 'var(--bg-primary)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--border-radius-sm)',
        padding: '12px 16px',
        boxShadow: 'var(--shadow-lg)',
      }}
    >
      <p
        style={{
          fontSize: '12px',
          color: 'var(--text-tertiary)',
          marginBottom: '6px',
        }}
      >
        {label !== undefined ? String(label) : ''}
      </p>

      {payload.map((entry, idx) => {
        const numericValue = toNumber(entry.value);

        return (
          <div
            key={idx}
            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <div
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '2px',
                background: entry.color ?? '#3b82f6',
              }}
            />
            <span
              style={{
                fontSize: '13px',
                fontWeight: 600,
                color: 'var(--text-primary)',
              }}
            >
              {numericValue.toLocaleString()}
            </span>
          </div>
        );
      })}
    </div>
  );
};

// ─── Component Props ─────────────────────────

interface BarChartComponentProps {
  data: ChartDataPoint[];
  dataKey: string;
  secondaryDataKey?: string;
  color?: string;
  secondaryColor?: string;
  height?: number;
  colorful?: boolean;
  title?: string;
  showLegend?: boolean;
  layout?: 'vertical' | 'horizontal';
}

// ─── Main Component ──────────────────────────

const BarChartComponent: React.FC<BarChartComponentProps> = ({
  data,
  dataKey,
  secondaryDataKey,
  color = '#3b82f6',
  secondaryColor = '#22c55e',
  height = 350,
  colorful = false,
  title,
  showLegend = false,
  layout = 'horizontal',
}) => {
  const isVertical = layout === 'vertical';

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
        <BarChart
          data={data}
          layout={isVertical ? 'vertical' : 'horizontal'}
          margin={{
            top: 5,
            right: 10,
            left: isVertical ? 40 : 0,
            bottom: 5,
          }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="var(--border-color)"
            horizontal={!isVertical}
            vertical={isVertical}
          />

          {isVertical ? (
            <>
              <XAxis
                type="number"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: 'var(--text-tertiary)' }}
              />
              <YAxis
                type="category"
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: 'var(--text-tertiary)' }}
                width={80}
              />
            </>
          ) : (
            <>
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: 'var(--text-tertiary)' }}
                dy={10}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: 'var(--text-tertiary)' }}
                dx={-10}
              />
            </>
          )}

          <Tooltip
            content={(props) => (
              <CustomTooltip
                active={props.active}
                payload={
                  props.payload as unknown as ReadonlyArray<TooltipPayloadItem>
                }
                label={props.label}
              />
            )}
            cursor={{ fill: 'var(--bg-hover)' }}
          />

          {showLegend && <Legend />}

          <Bar dataKey={dataKey} radius={[6, 6, 0, 0]} maxBarSize={50}>
            {colorful
              ? data.map((_, idx) => (
                  <Cell
                    key={`cell-${idx}`}
                    fill={CHART_PALETTE[idx % CHART_PALETTE.length]}
                  />
                ))
              : data.map((_, idx) => (
                  <Cell key={`cell-${idx}`} fill={color} />
                ))}
          </Bar>

          {secondaryDataKey && (
            <Bar
              dataKey={secondaryDataKey}
              fill={secondaryColor}
              radius={[6, 6, 0, 0]}
              maxBarSize={50}
            />
          )}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BarChartComponent;