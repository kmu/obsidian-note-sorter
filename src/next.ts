export type Sibling = { path: string; name: string; ctime: number; mtime: number };

/** The orders the file explorer offers, named as Obsidian names them. */
export const SORT_ORDERS = [
  "alphabetical",
  "alphabeticalReverse",
  "byModifiedTime",
  "byModifiedTimeReverse",
  "byCreatedTime",
  "byCreatedTimeReverse",
] as const;

export type SortOrder = (typeof SORT_ORDERS)[number];

export function isSortOrder(value: unknown): value is SortOrder {
  return typeof value === "string" && (SORT_ORDERS as readonly string[]).includes(value);
}

/**
 * The sort order kept in the file explorer's view state. The state carries it even while the
 * explorer is not yet shown, when Obsidian has not created the view and `view.sortOrder` is unset.
 */
export function orderFromState(state: unknown): SortOrder {
  const order = typeof state === "object" && state !== null ? (state as { sortOrder?: unknown }).sortOrder : undefined;
  return isSortOrder(order) ? order : "alphabetical";
}

const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });
const byName = (a: Sibling, b: Sibling) => collator.compare(a.name, b.name);

const compare: Record<SortOrder, (a: Sibling, b: Sibling) => number> = {
  alphabetical: byName,
  alphabeticalReverse: (a, b) => byName(b, a),
  byModifiedTime: (a, b) => b.mtime - a.mtime,
  byModifiedTimeReverse: (a, b) => a.mtime - b.mtime,
  byCreatedTime: (a, b) => b.ctime - a.ctime,
  byCreatedTimeReverse: (a, b) => a.ctime - b.ctime,
};

/** A sorted copy in the file explorer's order; equal times fall back to the name. */
export function sortSiblings(list: Sibling[], order: SortOrder): Sibling[] {
  return [...list].sort((a, b) => compare[order](a, b) || byName(a, b));
}

/** The note below the moved one in `order`, or above it when it was last. `list` still contains the moved note. */
export function pickNext(list: Sibling[], movedPath: string, order: SortOrder): string | null {
  const sorted = sortSiblings(list, order);
  const at = sorted.findIndex((x) => x.path === movedPath);
  if (at === -1) return sorted[0]?.path ?? null;
  return (sorted[at + 1] ?? sorted[at - 1])?.path ?? null;
}
