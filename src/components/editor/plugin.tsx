import { BasicBlocksKit } from "./plugins/basic-blocks-kit";
import { KEYS } from "platejs";
import {
  BoldIcon,
  Heading2,
  Heading3,
  Heading4,
  Heading5,
  ItalicIcon,
  LetterH,
  LucideIcon,
  Quote,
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
import { MediaKit } from "./plugins/media-kit";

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

export const editorPlugins = [
  ...BasicBlocksKit,
  ...CalloutKit,
  ...ColumnKit,
  ...MathKit,
  ...LinkKit,
  ...MediaToolKit,
  CaptionPlugin.configure({
    options: {
      query: {
        allow: [KEYS.img, KEYS.video, KEYS.audio, KEYS.file, KEYS.mediaEmbed],
      },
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
