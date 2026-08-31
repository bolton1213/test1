import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Trend = "up" | "down" | "flat";

/**
 * 지표 타일. 숫자는 tabular-nums로 고정폭이라 값이 바뀌어도 자리수가 흔들리지 않습니다.
 *
 * 화살표 방향은 "값이 오르내린 방향", 색은 "그게 좋은 소식인지"를 나타냅니다.
 * 이탈률처럼 낮을수록 좋은 지표는 goodWhen="down"을 넘기세요 —
 * 안 그러면 개선을 빨간색으로 칠하게 됩니다.
 */
export function StatCard({
  label,
  value,
  unit,
  delta,
  trend = "flat",
  goodWhen = "up",
  hint,
}: {
  label: string;
  value: string;
  unit?: string;
  delta?: string;
  trend?: Trend;
  goodWhen?: "up" | "down";
  hint?: string;
}) {
  const TrendIcon =
    trend === "up" ? ArrowUpRight : trend === "down" ? ArrowDownRight : Minus;

  const sentiment =
    trend === "flat" ? "neutral" : trend === goodWhen ? "good" : "bad";

  return (
    <Card className="gap-0 py-5">
      <CardContent className="space-y-2">
        <p className="text-sm text-muted-foreground">{label}</p>
        <div className="flex items-baseline gap-1.5">
          <span className="tabular text-2xl font-semibold tracking-tight">
            {value}
          </span>
          {unit ? (
            <span className="text-sm text-muted-foreground">{unit}</span>
          ) : null}
        </div>
        <div className="flex items-center gap-1.5 text-xs">
          {delta ? (
            <span
              className={cn(
                "inline-flex items-center gap-0.5 font-medium",
                sentiment === "good" && "text-success",
                sentiment === "bad" && "text-destructive",
                sentiment === "neutral" && "text-muted-foreground",
              )}
            >
              <TrendIcon className="size-3.5" />
              {delta}
            </span>
          ) : null}
          {hint ? <span className="text-muted-foreground">{hint}</span> : null}
        </div>
      </CardContent>
    </Card>
  );
}
