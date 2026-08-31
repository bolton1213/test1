import { Download, Plus } from "lucide-react";

import { SessionsTrend } from "@/components/charts/sessions-trend";
import { PageHeader } from "@/components/common/page-header";
import { StatCard } from "@/components/common/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { currency, customers, number, weeklySessions } from "@/lib/mock-data";

export default function DashboardPage() {
  const recent = customers.slice(0, 5);

  return (
    <>
      <PageHeader
        title="대시보드"
        description="최근 12주 운영 지표입니다."
        actions={
          <>
            <Button variant="outline" size="sm">
              <Download /> 내보내기
            </Button>
            <Button size="sm">
              <Plus /> 고객 추가
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="월 반복 매출"
          value="13,290,000"
          unit="원"
          delta="12.4%"
          trend="up"
          hint="전월 대비"
        />
        <StatCard
          label="활성 고객"
          value="184"
          delta="6.1%"
          trend="up"
          hint="전월 대비"
        />
        <StatCard
          label="주간 세션"
          value="8,735"
          delta="7.7%"
          trend="up"
          hint="전주 대비"
        />
        <StatCard
          label="이탈률"
          value="1.8"
          unit="%"
          delta="0.3%p"
          trend="down"
          goodWhen="down"
          hint="전월 대비"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>주간 세션</CardTitle>
          <CardDescription>최근 12주간 주별 세션 수</CardDescription>
        </CardHeader>
        <CardContent>
          <SessionsTrend data={weeklySessions} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>최근 활동 고객</CardTitle>
          <CardDescription>마지막 접속이 최근인 순서입니다.</CardDescription>
        </CardHeader>
        <CardContent className="px-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-6">고객사</TableHead>
                <TableHead>플랜</TableHead>
                <TableHead>상태</TableHead>
                <TableHead className="text-right">좌석</TableHead>
                <TableHead className="pr-6 text-right">MRR</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recent.map((c) => (
                <TableRow key={c.id}>
                  <TableCell className="pl-6">
                    <div className="font-medium">{c.name}</div>
                    <div className="text-xs text-muted-foreground">{c.owner}</div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{c.plan}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        c.status === "활성"
                          ? "success"
                          : c.status === "체험"
                            ? "warning"
                            : "destructive"
                      }
                    >
                      {c.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="tabular text-right">
                    {number.format(c.seats)}
                  </TableCell>
                  <TableCell className="tabular pr-6 text-right">
                    {currency.format(c.mrr)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
