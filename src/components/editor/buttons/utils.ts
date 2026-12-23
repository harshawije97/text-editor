import {
  CaseLower,
  CaseUpper,
  LayoutList,
  List,
  ListOrdered,
  ListTodo,
  Logs,
  LucideIcon,
} from "lucide-react";
import { KEYS } from "platejs";

// colors
export const COLORS = [
  "#000000",
  "#6b7280",
  "#dc2626",
  "#ea580c",
  "#ca8a04",
  "#16a34a",
  "#2563eb",
  "#7c3aed",
  "#db2777",
  "#ffffff",
];

export interface MediaUploadButtonProps {
  accept?: string;
  children: React.ReactNode;
  multiple?: boolean;
}

type ListStyles = {
  key: string;
  value: string;
  icon: LucideIcon;
};

export const LIST_STYLES: ListStyles[] = [
  { key: crypto.randomUUID(), value: KEYS.list, icon: List },
  { key: crypto.randomUUID(), value: "disc", icon: Logs },
  { key: crypto.randomUUID(), value: KEYS.listChecked, icon: LayoutList },
  { key: crypto.randomUUID(), value: KEYS.listRestart, icon: ListOrdered },
  {
    key: crypto.randomUUID(),
    value: "lower-alpha",
    icon: CaseLower,
  },
  {
    key: crypto.randomUUID(),
    value: "upper-alpha",
    icon: CaseUpper,
  },
  { key: crypto.randomUUID(), value: KEYS.listTodo, icon: ListTodo },
];

export const MAX = 8;
