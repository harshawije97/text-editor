"use client";
import { ToolbarButton } from "@/components/ui/toolbar";
import { insertColumnGroup } from "@platejs/layout";
import { insertInlineEquation } from "@platejs/math";
import { PlaceholderPlugin } from "@platejs/media/react";
import { Columns2, Image, Sigma } from "lucide-react";
import { useEditorRef } from "platejs/react";
import React from "react";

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

interface MediaUploadButtonProps {
  accept?: string;
  children: React.ReactNode;
  multiple?: boolean;
}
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
      <Image />
    </MediaUploadButton>
  );
}
