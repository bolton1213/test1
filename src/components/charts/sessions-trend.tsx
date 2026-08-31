"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { number, type WeeklyPoint } from "@/lib/mock-data";

/**
 * 축 눈금 축약. 2,500을 "3k"로 반올림하면 눈금이 거짓말을 하므로
 * 필요한 자리까지만 소수를 남깁니다.
 */
function compact(value: number) {
  if (Math.abs(value) < 1000) return number.format(value);
  const k = value / 1000;
  return `${number.format(Number(k.toFixed(1)))}k`;
}

/**
 * 단일 시계열. 시리즈가 하나뿐이라 범례를 두지 않고 카드 제목이 계열을 설명합니다.
 * 시리즈를 추가하는 순간 범례를 반드시 같이 넣으세요(색만으로 구분 금지).
 */
export function SessionsTrend({ data }: { data: WeeklyPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
        <defs>
          <linearGradient id="sessionsFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.18} />
            <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} />
          </linearGradient>
        </defs>

        {/* 격자는 뒤로 물러나야 합니다 — 가로선만, 보더 색으로. */}
        <CartesianGrid
          vertical={false}
          stroke="var(--border)"
          strokeDasharray="3 3"
        />
        <XAxis
          dataKey="week"
          tickLine={false}
          axisLine={false}
          tickMargin={10}
          tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
        />
        <YAxis
          width={52}
          tickLine={false}
          axisLine={false}
          tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
          tickFormatter={compact}
        />
        <Tooltip
          cursor={{ stroke: "var(--border)", strokeWidth: 1 }}
          content={({ active, payload, label }) => {
            if (!active || !payload?.length) return null;
            return (
              <div className="rounded-lg border border-border bg-popover px-3 py-2 text-xs shadow-md">
                <p className="text-muted-foreground">{label}</p>
                <p className="tabular mt-0.5 font-medium">
                  세션 {number.format(Number(payload[0].value))}
                </p>
              </div>
            );
          }}
        />
        <Area
          type="monotone"
          dataKey="sessions"
          stroke="var(--chart-1)"
          strokeWidth={2}
          fill="url(#sessionsFill)"
          activeDot={{ r: 4, strokeWidth: 2, stroke: "var(--background)" }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
