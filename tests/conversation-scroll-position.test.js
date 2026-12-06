import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { ConversationScrollStore } from "../src/features/conversations/utils/scroll-position.ts";

describe("ConversationScrollStore", () => {
  it("scrolls to bottom when a conversation has no saved position", () => {
    const store = new ConversationScrollStore();
    assert.deepEqual(store.resolveScrollAction("conv-1"), {
      type: "scroll-to-bottom",
    });
  });

  it("preserves and restores separate scroll positions when switching conversations", () => {
    const store = new ConversationScrollStore();
    store.save("conv-1", 420);
    store.save("conv-2", 125);

    assert.deepEqual(store.resolveScrollAction("conv-1"), {
      type: "restore",
      scrollTop: 420,
    });
    assert.deepEqual(store.resolveScrollAction("conv-2"), {
      type: "restore",
      scrollTop: 125,
    });
    assert.deepEqual(store.resolveScrollAction("conv-3"), {
      type: "scroll-to-bottom",
    });
  });

  it("clamps negative offsets and cleans up deleted conversations", () => {
    const store = new ConversationScrollStore();
    store.save("conv-1", -15);
    assert.equal(store.get("conv-1"), 0);

    store.delete("conv-1");
    assert.deepEqual(store.resolveScrollAction("conv-1"), {
      type: "scroll-to-bottom",
    });
  });
});
