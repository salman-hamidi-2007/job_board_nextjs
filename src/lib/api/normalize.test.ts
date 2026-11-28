import { describe, expect, it } from "vitest";

import { asPartialRecord, readNumberField, readStringField } from "@/lib/api/normalize";

describe("asPartialRecord", () => {
  it("returns empty object for non-records", () => {
    expect(asPartialRecord(null)).toEqual({});
    expect(asPartialRecord(undefined)).toEqual({});
    expect(asPartialRecord(5)).toEqual({});
    expect(asPartialRecord("x")).toEqual({});
    expect(asPartialRecord([])).toEqual({});
  });

  it("returns the same object for plain records", () => {
    const value = { unread: 3 };
    expect(asPartialRecord(value)).toBe(value);
  });
});

describe("readNumberField", () => {
  it("reads a bare number", () => {
    expect(readNumberField(7, ["unread"])).toBe(7);
  });

  it("reads the first matching key", () => {
    expect(readNumberField({ count: 2, unread: 4 }, ["unread", "count"])).toBe(4);
    expect(readNumberField({ count: 2 }, ["unread", "count"])).toBe(2);
  });

  it("falls back for empty bodies", () => {
    expect(readNumberField(null, ["unread"], 0)).toBe(0);
    expect(readNumberField({}, ["unread"], 9)).toBe(9);
    expect(readNumberField({ unread: "nope" }, ["unread"], 1)).toBe(1);
  });
});

describe("readStringField", () => {
  it("reads the first non-empty string key", () => {
    expect(
      readStringField({ token: "abc", connect_token: "xyz" }, ["connect_token", "token"]),
    ).toBe("xyz");
    expect(readStringField({ token: "abc" }, ["connect_token", "token"])).toBe("abc");
  });

  it("falls back for empty bodies", () => {
    expect(readStringField(undefined, ["deep_link"], "")).toBe("");
    expect(readStringField({ deep_link: "  " }, ["deep_link"], "fallback")).toBe("fallback");
  });
});
