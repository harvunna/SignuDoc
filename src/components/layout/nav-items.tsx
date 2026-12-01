import { ChevronLeft, ChevronRight } from "lucide-react";

export type ShellNavItem = {
  href: string;
  label: string;
  target?: string;
};

export const primaryNavItems: ShellNavItem[] = [
  { href: "/dashboard", label: "Documents" },
  { href: "/templates", label: "Templates" },
  { href: "/envelopes/new", label: "New envelope" },
  { href: "/reports", label: "Reports" },
  { href: "/settings", label: "Settings" },
  { href: "https://esign.globalcomputingmachines.com/api/v1", label: "API", target: "_blank" },
];

export const ChevronLeftIcon = ChevronLeft;

export const ChevronRightIcon = ChevronRight;
