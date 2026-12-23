import {
  CaseLower,
  CaseUpper,
  Columns2Icon,
  Heading1Icon,
  Heading2Icon,
  Heading3Icon,
  Heading4Icon,
  Heading5Icon,
  Heading6Icon,
  LayoutList,
  LightbulbIcon,
  List,
  ListIcon,
  ListOrdered,
  ListOrderedIcon,
  ListTodo,
  Logs,
  LucideIcon,
  PilcrowIcon,
  QuoteIcon,
  SquareIcon,
  SubscriptIcon,
  SuperscriptIcon,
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

export const groups = [
  {
    label: "Turn into",
    items: [
      { value: "p", label: "Text", icon: PilcrowIcon },
      { value: "h1", label: "Heading 1", icon: Heading1Icon },
      { value: "h2", label: "Heading 2", icon: Heading2Icon },
      { value: "h3", label: "Heading 3", icon: Heading3Icon },
      { value: "h4", label: "Heading 4", icon: Heading4Icon },
      { value: "h5", label: "Heading 5", icon: Heading5Icon },
      { value: "h6", label: "Heading 6", icon: Heading6Icon },
      { value: "disc", label: "Bulleted list", icon: ListIcon },
      { value: "decimal", label: "Numbered list", icon: ListOrderedIcon },
      { value: "todo", label: "To-do list", icon: SquareIcon },
      { value: "blockquote", label: "Quote", icon: QuoteIcon },
      { value: "columns", label: "2 columns", icon: Columns2Icon },
      { value: "callout", label: "Callout", icon: LightbulbIcon },
    ],
  },
];

export const items = groups.flatMap((group) => group.items);
export const listTypes = ["disc", "decimal", "todo"];
