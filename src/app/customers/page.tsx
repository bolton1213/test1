import type { Metadata } from "next";

import { CustomerTable } from "@/app/customers/customer-table";
import { PageHeader } from "@/components/common/page-header";
import { Button } from "@/components/ui/button";
import { customers } from "@/lib/mock-data";
import { Plus } from "lucide-react";

export const metadata: Metadata = { title: "고객" };

export default function CustomersPage() {
  return (
    <>
      <PageHeader
        title="고객"
        description={`${customers.length}개 고객사`}
        actions={
          <Button size="sm">
            <Plus /> 고객 추가
          </Button>
        }
      />
      <CustomerTable customers={customers} />
    </>
  );
}
