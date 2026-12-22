"use client";

import type { Value } from "platejs";

import { Plate, usePlateEditor } from "platejs/react";

import { Editor, EditorContainer } from "@/components/ui/editor";
import { FixedToolbar } from "@/components/ui/fixed-toolbar";
import { MarkToolbarButton } from "@/components/ui/mark-toolbar-button";
import {
  editorPlugins,
  elementToolBarPlugins,
  markToolBarPlugins,
} from "./editor/plugin";
import { ToolBarElement } from "./editor/tool-bar-element";
import { ToolbarButton } from "./ui/toolbar";
import { InfoIcon } from "lucide-react";
import {
  ColumnToolbarButton,
  EquationToolbarButton,
  ImageMediaUpload,
} from "./editor/buttons/toolbar-buttons";
import { LinkToolbarButton } from "./ui/link-toolbar-button";

const initialValue: Value = [];

function RichEditor() {
  const editor = usePlateEditor({
    plugins: editorPlugins,
    value: initialValue,
  });
  return (
    <div className="w-full">
      <Plate editor={editor}>
        <FixedToolbar className="justify-start rounded-t-lg">
          {/* Mark Toolbar Buttons */}
          {markToolBarPlugins.map((plugin) => (
            <MarkToolbarButton
              key={plugin.key}
              nodeType={plugin.nodeType as "div"}
            >
              {plugin.icon ? <plugin.icon /> : plugin.title.toUpperCase()}
            </MarkToolbarButton>
          ))}
          {/* Element Toolbar Buttons */}
          {elementToolBarPlugins.map((plugin) => (
            <ToolBarElement
              key={plugin.key}
              title={plugin.title}
              editor={editor}
            >
              {plugin.icon ? <plugin.icon /> : plugin.title.toUpperCase()}
            </ToolBarElement>
          ))}
          <ToolbarButton
            onClick={() => {
              editor.tf.insert.callout({
                variant: "success",
              });
            }}
          >
            <InfoIcon />
          </ToolbarButton>
          <ColumnToolbarButton />
          <EquationToolbarButton />
          <LinkToolbarButton />
          <ImageMediaUpload />
        </FixedToolbar>
        <EditorContainer>
          <Editor placeholder="Type your amazing content here..." />
        </EditorContainer>
      </Plate>
    </div>
  );
}

export default RichEditor;
