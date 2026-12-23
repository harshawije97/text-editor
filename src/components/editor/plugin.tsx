import { BasicBlocksKit } from "./plugins/basic-blocks-kit";
import { KEYS } from "platejs";
import {
  BoldIcon,
  Heading2,
  Heading3,
  Heading4,
  Heading5,
  Highlighter,
  ItalicIcon,
  LetterH,
  LucideIcon,
  Quote,
  StrikethroughIcon,
  Subscript,
  Superscript,
  Underline,
} from "lucide-react";
import { CalloutPlugin } from "@platejs/callout/react";
import { CalloutElement } from "../ui/callout-node";
import { ColumnKit } from "./plugins/column-kit";
import { MathKit } from "./plugins/math-kit";
import { LinkPlugin } from "@platejs/link/react";
import { LinkRules } from "@platejs/link";
import { LinkElement } from "../ui/link-node";
import { LinkFloatingToolbar } from "../ui/link-toolbar";
import {
  AudioPlugin,
  FilePlugin,
  ImagePlugin,
  MediaEmbedPlugin,
  PlaceholderPlugin,
  VideoPlugin,
} from "@platejs/media/react";
import { MediaPreviewDialog } from "../ui/media-preview-dialog";
import { ImageElement } from "../ui/media-image-node";
import { MediaEmbedElement } from "../ui/media-embed-node";
import { CaptionPlugin } from "@platejs/caption/react";
import { AudioElement } from "../ui/media-audio-node";
import { FileElement } from "../ui/media-file-node";
import { PlaceholderElement } from "../ui/media-placeholder-node";
import { MediaUploadToast } from "../ui/media-upload-toast";
import { VideoElement } from "../ui/media-video-node";
import { BasicMarksKit } from "./plugins/basic-marks-kit";
import { ListPlugin } from "@platejs/list/react";
import { FontKit } from "./plugins/font-kit";
import { IndentPlugin } from "@platejs/indent/react";
import {
  BulletedListRules,
  OrderedListRules,
  TaskListRules,
} from "@platejs/list";
import { BlockList } from "../ui/block-list";
import { BlockPlaceholderPlugin } from "platejs/react";
import { CursorOverlayPlugin } from "@platejs/selection/react";
import { CursorOverlay } from "@/components/ui/cursor-overlay";

const CalloutKit = [CalloutPlugin.withComponent(CalloutElement)];
const LinkKit = [
  LinkPlugin.configure({
    inputRules: [
      LinkRules.markdown(),
      LinkRules.autolink({ variant: "paste" }),
      LinkRules.autolink({ variant: "space" }),
      LinkRules.autolink({ variant: "break" }),
    ],
    render: {
      node: LinkElement,
      afterEditable: () => <LinkFloatingToolbar />,
    },
  }),
];

// Media toolkit config
const MediaToolKit = [
  ImagePlugin.configure({
    options: { disableUploadInsert: true },
    render: { afterEditable: MediaPreviewDialog, node: ImageElement },
  }),
  MediaEmbedPlugin.withComponent(MediaEmbedElement),
  VideoPlugin.withComponent(VideoElement),
  AudioPlugin.withComponent(AudioElement),
  FilePlugin.withComponent(FileElement),
  PlaceholderPlugin.configure({
    options: { disableEmptyPlaceholder: true },
    render: { afterEditable: MediaUploadToast, node: PlaceholderElement },
  }),
  CaptionPlugin.configure({
    options: {
      query: {
        allow: [KEYS.img, KEYS.video, KEYS.audio, KEYS.file, KEYS.mediaEmbed],
      },
    },
  }),
];

// ** Add your plugins here
export const editorPlugins = [
  ...BasicBlocksKit,
  ...BasicMarksKit,
  ...CalloutKit,
  ...ColumnKit,
  ...MathKit,
  ...LinkKit,
  ...MediaToolKit,
  BlockPlaceholderPlugin.configure({
    options: {
      placeholders: {
        [KEYS.p]: "Type something...",
        [KEYS.h1]: "Untitled",
        [KEYS.blockquote]: "Quote",
        [KEYS.codeBlock]: "Code",
      },
      className:
        "before:absolute before:cursor-text before:text-muted-foreground/80 before:content-[attr(placeholder)]",
      query: ({ path }) => path.length === 1,
    },
  }),
  CaptionPlugin.configure({
    options: {
      query: {
        allow: [KEYS.img, KEYS.video, KEYS.audio, KEYS.file, KEYS.mediaEmbed],
      },
    },
  }),
  ...FontKit,
  IndentPlugin.configure({
    inject: {
      nodeProps: {
        styleKey: "marginLeft",
      },
      targetPlugins: [...KEYS.heading, KEYS.p, KEYS.blockquote],
    },
    options: {
      offset: 24,
      unit: "px",
      indentMax: 10,
    },
  }),
  ListPlugin.configure({
    inputRules: [
      BulletedListRules.markdown({ variant: "-" }),
      OrderedListRules.markdown({ variant: "." }),
      TaskListRules.markdown({ checked: false }),
    ],
    inject: {
      targetPlugins: [...KEYS.heading, KEYS.p, KEYS.blockquote, KEYS.codeBlock],
    },
    render: {
      belowNodes: BlockList,
    },
  }),
  CursorOverlayPlugin.configure({
    render: {
      afterEditable: () => <CursorOverlay />,
    },
  }),
];

type PluginBase = {
  key: string;
  title: string;
  icon?: LucideIcon;
  nodeType?: string;
};

export const markToolBarPlugins: PluginBase[] = [
  {
    key: crypto.randomUUID(),
    title: "B",
    icon: BoldIcon,
    nodeType: KEYS.bold,
  },
  {
    key: crypto.randomUUID(),
    title: "I",
    icon: ItalicIcon,
    nodeType: KEYS.italic,
  },
  {
    key: crypto.randomUUID(),
    title: "U",
    icon: Underline,
    nodeType: KEYS.underline,
  },
  {
    key: crypto.randomUUID(),
    title: "A",
    icon: Highlighter,
    nodeType: KEYS.highlight,
  },
  {
    key: crypto.randomUUID(),
    title: "Strike",
    icon: StrikethroughIcon,
    nodeType: KEYS.strikethrough,
  },
  {
    key: crypto.randomUUID(),
    title: "Strike",
    icon: Subscript,
    nodeType: KEYS.sub,
  },
  {
    key: crypto.randomUUID(),
    title: "Strike",
    icon: Superscript,
    nodeType: KEYS.sup,
  },
];

export const elementToolBarPlugins: PluginBase[] = [
  {
    key: crypto.randomUUID(),
    icon: LetterH,
    title: KEYS.h1,
  },
  {
    key: crypto.randomUUID(),
    icon: Heading2,
    title: KEYS.h2,
  },
  {
    key: crypto.randomUUID(),
    icon: Heading3,
    title: KEYS.h3,
  },
  {
    key: crypto.randomUUID(),
    icon: Heading4,
    title: KEYS.h4,
  },
  {
    key: crypto.randomUUID(),
    icon: Heading5,
    title: KEYS.h4,
  },
  {
    key: crypto.randomUUID(),
    title: KEYS.blockquote,
    icon: Quote,
  },
];
