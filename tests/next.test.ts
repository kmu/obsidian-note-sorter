import { describe, expect, it } from "vitest";
import { isSortOrder, orderFromState, pickNext, sortSiblings, type Sibling } from "../src/next";

const s = (name: string, ctime = 0, mtime = 0): Sibling => ({ path: `Inbox/${name}.md`, name, ctime, mtime });

describe("pickNext", () => {
  const list = [s("c"), s("a"), s("b")];

  it("returns the note after the moved one", () => {
    expect(pickNext(list, "Inbox/a.md", "alphabetical")).toBe("Inbox/b.md");
  });

  it("returns the previous note when the moved one was last", () => {
    expect(pickNext(list, "Inbox/c.md", "alphabetical")).toBe("Inbox/b.md");
  });

  it("returns null when it was the only note", () => {
    expect(pickNext([s("a")], "Inbox/a.md", "alphabetical")).toBeNull();
    expect(pickNext([], "Inbox/a.md", "alphabetical")).toBeNull();
  });

  it("falls back to the first sorted note when the moved path is not in the list", () => {
    expect(pickNext(list, "Inbox/zzz.md", "alphabetical")).toBe("Inbox/a.md");
  });

  it("follows the file explorer's reverse name order", () => {
    expect(pickNext(list, "Inbox/c.md", "alphabeticalReverse")).toBe("Inbox/b.md");
    expect(pickNext(list, "Inbox/a.md", "alphabeticalReverse")).toBe("Inbox/b.md");
    expect(pickNext(list, "Inbox/b.md", "alphabeticalReverse")).toBe("Inbox/a.md");
  });

  it("follows modified time, new to old and old to new, as the file explorer shows them", () => {
    // modified: x oldest, z, y newest
    const l = [s("x", 0, 1), s("y", 0, 3), s("z", 0, 2)];
    expect(pickNext(l, "Inbox/y.md", "byModifiedTime")).toBe("Inbox/z.md");
    expect(pickNext(l, "Inbox/z.md", "byModifiedTime")).toBe("Inbox/x.md");
    expect(pickNext(l, "Inbox/x.md", "byModifiedTimeReverse")).toBe("Inbox/z.md");
    expect(pickNext(l, "Inbox/z.md", "byModifiedTimeReverse")).toBe("Inbox/y.md");
  });

  it("follows created time, new to old and old to new", () => {
    const l = [s("x", 3), s("y", 1), s("z", 2)];
    expect(pickNext(l, "Inbox/x.md", "byCreatedTime")).toBe("Inbox/z.md");
    expect(pickNext(l, "Inbox/y.md", "byCreatedTimeReverse")).toBe("Inbox/z.md");
  });
});

describe("sortSiblings", () => {
  it("sorts numbers inside names naturally", () => {
    expect(sortSiblings([s("10"), s("2"), s("1")], "alphabetical").map((x) => x.name)).toEqual(["1", "2", "10"]);
  });

  it("orders notes with the same time by name", () => {
    expect(sortSiblings([s("b", 0, 5), s("a", 0, 5)], "byModifiedTime").map((x) => x.name)).toEqual(["a", "b"]);
  });

  it("does not mutate its input", () => {
    const l = [s("b"), s("a")];
    sortSiblings(l, "alphabetical");
    expect(l.map((x) => x.name)).toEqual(["b", "a"]);
  });
});

describe("isSortOrder", () => {
  it("accepts the file explorer's order names and nothing else", () => {
    expect(isSortOrder("byModifiedTime")).toBe(true);
    expect(isSortOrder("alphabeticalReverse")).toBe(true);
    for (const v of ["name", "modified", "", undefined, 3]) expect(isSortOrder(v), String(v)).toBe(false);
  });
});

describe("orderFromState", () => {
  it("reads the sort order from the file explorer's view state", () => {
    expect(orderFromState({ sortOrder: "byModifiedTime", autoReveal: false })).toBe("byModifiedTime");
  });

  it("uses name order when the state has no usable order", () => {
    for (const v of [undefined, null, {}, { sortOrder: "bogus" }, "byModifiedTime"]) expect(orderFromState(v), String(v)).toBe("alphabetical");
  });
});
