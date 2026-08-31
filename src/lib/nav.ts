import {
  BarChart3,
  LayoutDashboard,
  Settings,
  Users,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
};

export type NavGroup = {
  label: string;
  items: NavItem[];
};

/** 사이드바 정보구조는 여기 한 곳에서만 정의합니다. */
export const navigation: NavGroup[] = [
  {
    label: "운영",
    items: [
      { title: "대시보드", href: "/", icon: LayoutDashboard },
      { title: "고객", href: "/customers", icon: Users },
      { title: "리포트", href: "/reports", icon: BarChart3 },
    ],
  },
  {
    label: "설정",
    items: [{ title: "설정", href: "/settings", icon: Settings }],
  },
];
