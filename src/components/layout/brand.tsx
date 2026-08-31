import Link from "next/link";
import { Hexagon } from "lucide-react";

/** 로고 자리. 실제 브랜드 마크가 생기면 이 파일만 교체하면 됩니다. */
export function Brand() {
  return (
    <Link href="/" className="flex items-center gap-2 px-3 py-1">
      <span className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
        <Hexagon className="size-4" />
      </span>
      <span className="text-sm font-semibold tracking-tight">Acme Console</span>
    </Link>
  );
}
