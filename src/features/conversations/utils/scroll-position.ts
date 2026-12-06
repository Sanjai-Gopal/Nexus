export type ScrollAction =
  | { type: "restore"; scrollTop: number }
  | { type: "scroll-to-bottom" };

/**
 * Tracks per-conversation scroll offsets so switching between past
 * conversations restores the user's previous scroll position instead of
 * jumping or leaking offsets across threads.
 */
export class ConversationScrollStore {
  private positions = new Map<string, number>();

  save(conversationId: string | null | undefined, scrollTop: number): void {
    if (!conversationId || !Number.isFinite(scrollTop)) {
      return;
    }
    this.positions.set(conversationId, Math.max(0, scrollTop));
  }

  get(conversationId: string | null | undefined): number | undefined {
    if (!conversationId) {
      return undefined;
    }
    return this.positions.get(conversationId);
  }

  delete(conversationId: string | null | undefined): void {
    if (!conversationId) {
      return;
    }
    this.positions.delete(conversationId);
  }

  resolveScrollAction(
    conversationId: string | null | undefined,
  ): ScrollAction {
    const saved = this.get(conversationId);
    if (saved !== undefined) {
      return { type: "restore", scrollTop: saved };
    }
    return { type: "scroll-to-bottom" };
  }
}
