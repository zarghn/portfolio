import { describe, expect, it } from "vitest";
import { computeScrollBeats, expDamp } from "@/lib/choreography";
import { WORLDS } from "@/lib/worlds";

describe("scroll choreography", () => {
  it("keeps pieces inside the head before the lid starts opening", () => {
    const { lidTarget, emergeTarget } = computeScrollBeats(0.02, 0);
    expect(lidTarget).toBe(0);
    expect(emergeTarget).toBe(0);
  });

  it("gates piece emergence until the lid has lifted", () => {
    const closed = computeScrollBeats(0.35, 0.05);
    const open = computeScrollBeats(0.35, 0.8);
    expect(closed.emergeTarget).toBe(0);
    expect(open.emergeTarget).toBeGreaterThan(0.2);
  });

  it("smoothly damps values without overshooting", () => {
    const next = expDamp(0, 1, 2.2, 0.016);
    expect(next).toBeGreaterThan(0);
    expect(next).toBeLessThan(0.1);
  });
});

describe("worlds registry", () => {
  it("marks all four creative worlds as live with bilingual tags", () => {
    expect(WORLDS).toHaveLength(4);
    for (const w of WORLDS) {
      expect(w.status).toBe("live");
      expect(w.statusTag.en.length).toBeGreaterThan(0);
      expect(w.statusTag.fa.length).toBeGreaterThan(0);
    }
  });
});
