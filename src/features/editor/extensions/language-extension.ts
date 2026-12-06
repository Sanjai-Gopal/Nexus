import { Extension } from "@codemirror/state";
import { javascript } from "@codemirror/lang-javascript";
import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import { json } from "@codemirror/lang-json";
import { markdown } from "@codemirror/lang-markdown";
import { python } from "@codemirror/lang-python";
import {
  getLanguageName,
  hasLanguageGrammar,
} from "./language-metadata";

export { getLanguageName, hasLanguageGrammar };

const createExtensionForFile = (filename: string): Extension => {
  const ext = filename.includes(".")
    ? filename.split(".").pop()?.toLowerCase()
    : undefined;

  switch (ext) {
    case "js":
      return javascript();
    case "jsx":
      return javascript({ jsx: true });
    case "ts":
      return javascript({ typescript: true });
    case "tsx":
      return javascript({ typescript: true, jsx: true });
    case "html":
      return html();
    case "css":
      return css();
    case "json":
      return json();
    case "md":
    case "mdx":
      return markdown();
    case "py":
      return python();
    default:
      return [];
  }
};

/** Resolves the CodeMirror extension for a filename. */
export const getLanguageExtension = (filename: string): Extension =>
  createExtensionForFile(filename);
