// ============================================
// AREA CHART COMPONENT - FIXED tooltip payload readonly issue
// ============================================

import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import type { ChartDataPoint } from '../../types';
import { formatCurrency } from '../../utils/formatters';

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
  isCurrency?: boolean;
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
  isCurrency,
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
          marginBottom: '8px',
          fontWeight: 500,
        }}
      >
        {label !== undefined ? String(label) : ''}
      </p>

      {payload.map((entry, idx) => {
        const numericValue = toNumber(entry.value);

        return (
          <div
            key={idx}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginBottom: idx < payload.length - 1 ? '4px' : 0,
            }}
          >
            <div
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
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
              {isCurrency
                ? formatCurrency(numericValue)
                : numericValue.toLocaleString()}
            </span>
          </div>
        );
      })}
    </div>
  );
};

// ─── Component Props ─────────────────────────

interface AreaChartComponentProps {
  data: ChartDataPoint[];
  dataKey: string;
  secondaryDataKey?: string;
  color?: string;
  secondaryColor?: string;
  height?: number;
  showGrid?: boolean;
  isCurrency?: boolean;
  title?: string;
}

// ─── Main Component ──────────────────────────

const AreaChartComponent: React.FC<AreaChartComponentProps> = ({
  data,
  dataKey,
  secondaryDataKey,
  color = '#3b82f6',
  secondaryColor = '#8b5cf6',
  height = 350,
  showGrid = true,
  isCurrency = false,
  title,
}) => {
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
        <AreaChart
          data={data}
          margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient
              id={`gradient-${dataKey}`}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" stopColor={color} stopOpacity={0.3} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>

            {secondaryDataKey && (
              <linearGradient
                id={`gradient-${secondaryDataKey}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor={secondaryColor}
                  stopOpacity={0.3}
                />
                <stop
                  offset="100%"
                  stopColor={secondaryColor}
                  stopOpacity={0}
                />
              </linearGradient>
            )}
          </defs>

          {showGrid && (
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="var(--border-color)"
              vertical={false}
            />
          )}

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
            tickFormatter={(val: number) =>
              isCurrency
                ? `$${(val / 1000).toFixed(0)}k`
                : val.toLocaleString()
            }
            dx={-10}
          />

          <Tooltip
            content={(props) => (
              <CustomTooltip
                active={props.active}
                payload={
                  props.payload as unknown as ReadonlyArray<TooltipPayloadItem>
                }
                label={props.label}
                isCurrency={isCurrency}
              />
            )}
          />

          <Area
            type="monotone"
            dataKey={dataKey}
            stroke={color}
            strokeWidth={2.5}
            fill={`url(#gradient-${dataKey})`}
            dot={false}
            activeDot={{
              r: 5,
              fill: color,
              stroke: '#fff',
              strokeWidth: 2,
            }}
          />

          {secondaryDataKey && (
            <Area
              type="monotone"
              dataKey={secondaryDataKey}
              stroke={secondaryColor}
              strokeWidth={2.5}
              fill={`url(#gradient-${secondaryDataKey})`}
              dot={false}
              activeDot={{
                r: 5,
                fill: secondaryColor,
                stroke: '#fff',
                strokeWidth: 2,
              }}
            />
          )}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AreaChartComponent;