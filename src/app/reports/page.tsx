import type { Metadata } from "next";
import { BarChart3, Plus } from "lucide-react";

import { EmptyState } from "@/components/common/empty-state";
import { PageHeader } from "@/components/common/page-header";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "리포트" };

/** 아직 데이터가 없는 화면의 표준형. "데이터 없음" 대신 다음 행동을 제시합니다. */
export default function ReportsPage() {
  return (
    <>
      <PageHeader
        title="리포트"
        description="저장한 리포트를 모아 봅니다."
      />
      <EmptyState
        icon={BarChart3}
        title="아직 저장된 리포트가 없습니다"
        description="자주 보는 지표를 리포트로 저장해 두면 대시보드에서 바로 열 수 있습니다."
        action={
          <Button size="sm">
            <Plus /> 첫 리포트 만들기
          </Button>
        }
      />
    </>
  );
}
