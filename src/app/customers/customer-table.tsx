"use client";

import * as React from "react";
import { MoreHorizontal, Search, Users } from "lucide-react";
import { toast } from "sonner";

import { EmptyState } from "@/components/common/empty-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { currency, number, type Customer } from "@/lib/mock-data";

const STATUS_VARIANT = {
  활성: "success",
  체험: "warning",
  정지: "destructive",
} as const;

export function CustomerTable({ customers }: { customers: Customer[] }) {
  const [query, setQuery] = React.useState("");
  const [plan, setPlan] = React.useState("all");

  // 필터는 표 위 한 줄에 모읍니다 — 사이드 패널로 흩뿌리지 않습니다.
  const rows = customers.filter((c) => {
    const matchesQuery =
      query.trim() === "" ||
      `${c.name} ${c.owner}`.toLowerCase().includes(query.trim().toLowerCase());
    const matchesPlan = plan === "all" || c.plan === plan;
    return matchesQuery && matchesPlan;
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="고객사 또는 담당자 검색"
            aria-label="고객 검색"
            className="pl-8"
          />
        </div>
        <Select value={plan} onValueChange={setPlan}>
          <SelectTrigger className="w-full sm:w-40" aria-label="플랜 필터">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">전체 플랜</SelectItem>
            <SelectItem value="무료">무료</SelectItem>
            <SelectItem value="프로">프로</SelectItem>
            <SelectItem value="엔터프라이즈">엔터프라이즈</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {rows.length === 0 ? (
        <EmptyState
          icon={Users}
          title="조건에 맞는 고객이 없습니다"
          description="검색어나 플랜 필터를 바꿔보세요."
          action={
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setQuery("");
                setPlan("all");
              }}
            >
              필터 초기화
            </Button>
          }
        />
      ) : (
        <Card className="py-0">
          <CardContent className="px-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">고객사</TableHead>
                  <TableHead>플랜</TableHead>
                  <TableHead>상태</TableHead>
                  <TableHead className="text-right">좌석</TableHead>
                  <TableHead className="text-right">MRR</TableHead>
                  <TableHead>최근 접속</TableHead>
                  <TableHead className="w-12 pr-4" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="pl-6">
                      <div className="font-medium">{c.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {c.owner}
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {c.plan}
                    </TableCell>
                    <TableCell>
                      <Badge variant={STATUS_VARIANT[c.status]}>{c.status}</Badge>
                    </TableCell>
                    <TableCell className="tabular text-right">
                      {number.format(c.seats)}
                    </TableCell>
                    <TableCell className="tabular text-right">
                      {currency.format(c.mrr)}
                    </TableCell>
                    <TableCell className="tabular text-muted-foreground">
                      {c.lastActiveAt}
                    </TableCell>
                    <TableCell className="pr-4 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon-sm"
                            aria-label={`${c.name} 작업 메뉴`}
                          >
                            <MoreHorizontal />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>상세 보기</DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() =>
                              toast.success(`${c.name} 초대장을 보냈습니다.`)
                            }
                          >
                            초대 재발송
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem variant="destructive">
                            계정 정지
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
