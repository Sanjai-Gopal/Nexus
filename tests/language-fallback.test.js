import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  getLanguageName,
  hasLanguageGrammar,
} from "../src/features/editor/extensions/language-metadata.ts";

describe("Editor language grammar fallback detection", () => {
  it("reports true for supported CodeMirror file extensions", () => {
    for (const file of ["app.ts", "index.tsx", "main.py", "styles.css", "README.md", "data.json"]) {
      assert.equal(hasLanguageGrammar(file), true, `${file} should have grammar`);
      assert.notEqual(getLanguageName(file), "Plain Text");
    }
  });

  it("reports false and falls back to Plain Text for unsupported or extensionless files", () => {
    for (const file of ["Cargo.toml", "main.rs", "config.yaml", "Dockerfile", "notes.txt"]) {
      assert.equal(hasLanguageGrammar(file), false, `${file} should fall back to plain text`);
      assert.equal(getLanguageName(file), "Plain Text");
    }
  });
});
