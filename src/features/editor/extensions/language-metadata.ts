const LANGUAGE_LABELS: Record<string, string> = {
  js: "JavaScript",
  jsx: "JavaScript",
  ts: "TypeScript",
  tsx: "TypeScript",
  html: "HTML",
  css: "CSS",
  json: "JSON",
  md: "Markdown",
  mdx: "Markdown",
  py: "Python",
};

const getExtension = (filename: string): string | undefined =>
  filename.includes(".") ? filename.split(".").pop()?.toLowerCase() : undefined;

/** Returns true when a CodeMirror grammar is registered for the filename. */
export const hasLanguageGrammar = (filename: string): boolean => {
  const ext = getExtension(filename);
  return ext !== undefined && ext in LANGUAGE_LABELS;
};

/** Returns the display name for the same language mapping used by CodeMirror. */
export const getLanguageName = (filename: string): string => {
  const ext = getExtension(filename);
  return (ext && LANGUAGE_LABELS[ext]) || "Plain Text";
};
