import { describe, expect, it } from "vitest";

import { listQuery, normalizeList, normalizePage } from "@/lib/api/pagination";

describe("normalizeList", () => {
  it("unwraps paginated results", () => {
    expect(
      normalizeList<{ id: number }>({ count: 1, next: null, previous: null, results: [{ id: 1 }] }),
    ).toEqual([{ id: 1 }]);
  });

  it("accepts legacy arrays", () => {
    expect(normalizeList([{ id: 2 }])).toEqual([{ id: 2 }]);
  });

  it("falls back to empty", () => {
    expect(normalizeList(null)).toEqual([]);
    expect(normalizeList({})).toEqual([]);
  });
});

describe("normalizePage", () => {
  it("preserves paginated envelopes", () => {
    const page = normalizePage({ count: 2, next: "n", previous: null, results: [1, 2] });
    expect(page.count).toBe(2);
    expect(page.next).toBe("n");
  });

  it("wraps arrays", () => {
    expect(normalizePage([1, 2])).toEqual({
      count: 2,
      next: null,
      previous: null,
      results: [1, 2],
    });
  });
});

describe("listQuery", () => {
  it("caps page_size at 100", () => {
    expect(listQuery({ page: 2, pageSize: 500 })).toEqual({ page: "2", page_size: "100" });
  });
});
