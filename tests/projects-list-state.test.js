import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { resolveProjectsListState } from "../src/features/projects/utils/projects-list-state.ts";

describe("resolveProjectsListState", () => {
  it("returns loading when projects or selectedProject are pending", () => {
    assert.equal(resolveProjectsListState({ projects: undefined }), "loading");
    assert.equal(
      resolveProjectsListState({
        projects: [{ _id: "p1" }],
        selectedProjectId: "p1",
        selectedProject: undefined,
      }),
      "loading",
    );
  });

  it("returns error when hasError is true", () => {
    assert.equal(
      resolveProjectsListState({ projects: undefined, hasError: true }),
      "error",
    );
  });

  it("returns empty when projects array is empty", () => {
    assert.equal(resolveProjectsListState({ projects: [] }), "empty");
  });

  it("returns ready when projects exist", () => {
    assert.equal(
      resolveProjectsListState({ projects: [{ _id: "p1" }] }),
      "ready",
    );
  });
});
