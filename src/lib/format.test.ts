import { describe, expect, it } from "vitest";

import { formatGreeting } from "./format";

describe("formatGreeting", () => {
  it("includes the name", () => {
    expect(formatGreeting("Ada")).toBe("Hello, Ada");
  });
});
