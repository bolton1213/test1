"use client";

import { AlertTriangle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * 에러 상태. 원인(reason)은 사용자가 읽을 수 있는 문장으로,
 * 스택트레이스는 절대 노출하지 않습니다. 항상 재시도 경로를 줍니다.
 */
export function ErrorState({
  title = "불러오지 못했습니다",
  description = "일시적인 문제일 수 있습니다. 잠시 후 다시 시도해 주세요.",
  onRetry,
  className,
}: {
  title?: string;
  description?: string;
  onRetry?: () => void;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-xl border border-border bg-destructive/[0.03] px-6 py-14 text-center",
        className,
      )}
    >
      <div className="flex size-10 items-center justify-center rounded-full bg-destructive/10">
        <AlertTriangle className="size-5 text-destructive" />
      </div>
      <div className="space-y-1">
        <p className="font-medium">{title}</p>
        <p className="mx-auto max-w-sm text-sm text-muted-foreground">
          {description}
        </p>
      </div>
      {onRetry ? (
        <Button variant="outline" size="sm" onClick={onRetry} className="mt-1">
          다시 시도
        </Button>
      ) : null}
    </div>
  );
}
