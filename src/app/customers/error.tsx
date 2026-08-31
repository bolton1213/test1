"use client";

import { ErrorState } from "@/components/common/error-state";

/** 라우트 단위 에러 경계. 스택트레이스 대신 재시도 경로를 줍니다. */
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <ErrorState
      title="고객 목록을 불러오지 못했습니다"
      description="네트워크 상태를 확인한 뒤 다시 시도해 주세요. 계속 실패하면 관리자에게 문의하세요."
      onRetry={reset}
    />
  );
}
