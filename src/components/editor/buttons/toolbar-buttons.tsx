"use client";
import { ToolbarButton } from "@/components/ui/toolbar";
import { insertCallout } from "@platejs/callout";
import { insertColumnGroup, toggleColumnGroup } from "@platejs/layout";
import { insertInlineEquation } from "@platejs/math";
import { PlaceholderPlugin } from "@platejs/media/react";
import {
  Baseline,
  Columns2,
  ImageUp,
  InfoIcon,
  List,
  Sigma,
} from "lucide-react";
import { useEditorRef, useEditorSelector } from "platejs/react";
import React from "react";
import {
  COLORS,
  groups,
  items,
  LIST_STYLES,
  listTypes,
  MediaUploadButtonProps,
} from "./utils";
import { KEYS } from "platejs";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { toggleList } from "@platejs/list";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Heading button
export function HeadingToolbarButton() {
  const editor = useEditorRef();

  const value = useEditorSelector((editor) => {
    const node = editor.api.block()?.[0];
    if (!node) return "p";

    const type = (node.listStyleType ?? node.type) as string;
    return items.some((item) => item.value === type) ? type : "p";
  }, []);

  const handleChange = (next: string | null) => {
    if (!next) return;

    editor.tf.withoutNormalizing(() => {
      if (next === "sub" || next === "sup") {
        // Marks: applying one removes the other
        editor.tf.toggleMark(next, { remove: next === "sub" ? "sup" : "sub" });
      } else if (listTypes.includes(next)) {
        toggleList(editor, { listStyleType: next });
      } else {
        // Clear list formatting before changing the block type
        editor.tf.unsetNodes([
          "listStyleType",
          "listStart",
          "checked",
          "indent",
        ]);

        if (next === "columns") {
          toggleColumnGroup(editor, { columns: 2 });
        } else {
          editor.tf.setNodes({ type: next });
        }
      }
    });

    // Return focus to the editor after the menu closes
    setTimeout(() => editor.tf.focus(), 0);
  };

  return (
    <Select items={items} value={value} onValueChange={handleChange}>
      <SelectTrigger className="w-45">
        <SelectValue placeholder="Text" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {groups.map((group) => (
            <SelectGroup key={group.label}>
              <SelectLabel>{group.label}</SelectLabel>
              {group.items.map(({ value, label, icon: Icon }) => (
                <SelectItem key={value} value={value}>
                  <Icon />
                  {label}
                </SelectItem>
              ))}
            </SelectGroup>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

export function ColumnToolbarButton() {
  const editor = useEditorRef();

  return (
    <ToolbarButton
      onClick={() => {
        insertColumnGroup(editor, { columns: 2 });
        editor.tf.focus();
      }}
    >
      <Columns2 />
    </ToolbarButton>
  );
}
// Text color
export function TextColorToolbarButton() {
  const editor = useEditorRef();
  const [open, setOpen] = React.useState(false);

  const activeColor = useEditorSelector(
    (editor) => editor.api.mark(KEYS.color) as string | undefined,
    [],
  );

  const apply = (color?: string) => {
    if (color) {
      editor.tf.addMarks({ [KEYS.color]: color });
    } else {
      editor.tf.removeMarks(KEYS.color);
    }

    setOpen(false);
    editor.tf.focus();
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger render={<ToolbarButton tooltip="Text color" />}>
        <Baseline style={{ color: activeColor }} />
      </PopoverTrigger>

      <PopoverContent
        className="w-auto p-2"
        initialFocus={false}
        finalFocus={false}
      >
        <div className="grid grid-cols-5 gap-1">
          {COLORS.map((color) => (
            <button
              key={color}
              type="button"
              aria-label={color}
              className="size-6 rounded-full border"
              style={{ backgroundColor: color }}
              onMouseDown={(e) => e.preventDefault()} // keeps your selection
              onClick={() => apply(color)}
            />
          ))}
        </div>

        <button type="button" className="text-sm" onClick={() => apply()}>
          Reset color
        </button>
      </PopoverContent>
    </Popover>
  );
}

// List styles
export function ListToolbarButton() {
  const editor = useEditorRef();
  const [open, setOpen] = React.useState(false);

  const activeStyle = useEditorSelector(
    (editor) => editor.api.block()?.[0]?.[KEYS.listType] as string | undefined,
    [],
  );

  const apply = (listStyleType: string) => {
    toggleList(editor, { listStyleType });
    setOpen(false);
    editor.tf.focus();
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger render={<ToolbarButton variant="outline" />}>
        <List />
      </PopoverTrigger>
      <PopoverContent
        className="w-fit gap-0 p-1"
        initialFocus={false}
        finalFocus={false}
      >
        {LIST_STYLES.map(({ value, icon: Icon, key }) => (
          <button
            key={key}
            type="button"
            className="rounded px-2 py-1 text-left text-sm whitespace-pre hover:bg-muted aria-pressed:bg-muted"
            aria-pressed={activeStyle === value}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => apply(value)}
          >
            <Icon className="size-4" />
          </button>
        ))}
      </PopoverContent>
    </Popover>
  );
}

// Callout
export function CallOutToolbarButton() {
  const editor = useEditorRef();

  return (
    <ToolbarButton
      onClick={() => {
        insertCallout(editor, { variant: "success" });
        editor.tf.focus();
      }}
    >
      <InfoIcon />
    </ToolbarButton>
  );
}

// equation
export function EquationToolbarButton() {
  const editor = useEditorRef();

  return (
    <ToolbarButton
      onClick={() => {
        insertInlineEquation(editor);
      }}
    >
      <Sigma />
    </ToolbarButton>
  );
}

// Upload media button
function MediaUploadButton({
  accept,
  children,
  multiple,
}: MediaUploadButtonProps) {
  const editor = useEditorRef();
  const inputRef = React.useRef<HTMLInputElement>(null);

  return (
    <>
      <ToolbarButton
        onClick={() => {
          inputRef.current?.click();
        }}
      >
        {children}
      </ToolbarButton>

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        className="hidden"
        onChange={(e) => {
          const { files } = e.target;

          if (files?.length) {
            editor.getTransforms(PlaceholderPlugin).insert.media(files);
          }

          e.target.value = ""; // lets you pick the same file again
        }}
      />
    </>
  );
}

// ** Images
export function ImageMediaUpload() {
  return (
    <MediaUploadButton accept="image/*" multiple={false}>
      <ImageUp />
    </MediaUploadButton>
  );
}
