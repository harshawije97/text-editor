/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { ToolbarButton, ToolbarButtonProps } from "../ui/toolbar";

interface ToolBarElementProps extends ToolbarButtonProps {
  title: string;
  editor: any;
}

export function ToolBarElement({
  title,
  editor,
  children,
  ...props
}: ToolBarElementProps) {
  const setToggleElement = () => {
    const data = editor.tf;
    const toggleElement = data[title as keyof typeof editor.tf];

    return toggleElement.toggle();
  };

  return (
    <ToolbarButton
      title={title}
      className="my-1 p-2"
      onClick={setToggleElement}
      {...props}
    >
      {children}
    </ToolbarButton>
  );
}
