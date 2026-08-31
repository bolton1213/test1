"use client";

import * as React from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function SettingsForm() {
  const [saving, setSaving] = React.useState(false);
  const [email, setEmail] = React.useState("billing@acme.io");

  const emailInvalid = email.length > 0 && !email.includes("@");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (emailInvalid) return;

    setSaving(true);
    // 실제 저장 로직 자리. 성공/실패 모두 토스트로 결과를 알려줍니다.
    window.setTimeout(() => {
      setSaving(false);
      toast.success("설정을 저장했습니다.");
    }, 700);
  }

  return (
    <form onSubmit={onSubmit}>
      <Card>
        <CardHeader>
          <CardTitle>워크스페이스</CardTitle>
          <CardDescription>
            청구서와 알림 메일이 이 정보를 기준으로 발송됩니다.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-5 sm:max-w-md">
          <div className="grid gap-2">
            <Label htmlFor="workspace">워크스페이스 이름</Label>
            <Input id="workspace" defaultValue="Acme" />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="billing-email">청구 이메일</Label>
            <Input
              id="billing-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={emailInvalid}
              aria-describedby="billing-email-error"
            />
            {/* 에러 문구는 필드 바로 아래 — 상단 배너로 몰아넣지 않습니다. */}
            {emailInvalid ? (
              <p id="billing-email-error" className="text-xs text-destructive">
                올바른 이메일 주소를 입력해 주세요.
              </p>
            ) : null}
          </div>

          <div className="grid gap-2">
            <Label htmlFor="timezone">기준 시간대</Label>
            <Select defaultValue="Asia/Seoul">
              <SelectTrigger id="timezone" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Asia/Seoul">한국 표준시 (UTC+9)</SelectItem>
                <SelectItem value="UTC">UTC</SelectItem>
                <SelectItem value="America/Los_Angeles">
                  미국 태평양시 (UTC-8)
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
        <CardFooter className="gap-2 border-t pt-6">
          <Button type="submit" size="sm" disabled={saving || emailInvalid}>
            {saving ? "저장 중…" : "변경사항 저장"}
          </Button>
          <Button type="reset" variant="ghost" size="sm">
            취소
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}
