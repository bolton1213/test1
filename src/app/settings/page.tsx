import type { Metadata } from "next";

import { SettingsForm } from "@/app/settings/settings-form";
import { PageHeader } from "@/components/common/page-header";

export const metadata: Metadata = { title: "설정" };

export default function SettingsPage() {
  return (
    <>
      <PageHeader title="설정" description="워크스페이스 기본 정보를 관리합니다." />
      <SettingsForm />
    </>
  );
}
