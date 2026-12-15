export type Hint = { id: string; found: string; better: string | null; why: string; rule: string | null };
export type CheckResult = { sents: { raw: string; hints: Hint[] }[]; unknown: { w: string; sug: string | null }[]; words: number; hintCount: number };
export function initChecker(d: { words: unknown[]; stories?: unknown; dialogs?: unknown; sentences?: unknown; build?: unknown; myday?: unknown; isFem?: (no: string) => boolean }): void;
export const CHK: { check(text: string): CheckResult; known(w: string): boolean; suggest(w: string): string | null };
