// Checks the static handbook navigation. Edit with its lessons. Copy for another example collection.
import { describe, expect, it } from "vitest";
import html from "../../../schemio-doc/index.html?raw";

import vectors from "../../../schemio-doc/vectors.html?raw";

describe.each([html, vectors])("handbook chapter", (source) => {
  const guide = new DOMParser().parseFromString(source, "text/html");

  it("links each contents entry to a distinct lesson", () => {
    const links = Array.from(guide.querySelectorAll<HTMLAnchorElement>('nav[aria-label="Contents"] a'));
    const sections = links.map((link) => guide.querySelector(link.hash));
    expect(sections).toEqual(Array.from(guide.querySelectorAll("main section")));
  });

  it("keeps the chapter’s three runnable examples readable without scripts", () => {
    const examples = guide.querySelectorAll("pre code");
    expect(examples).toHaveLength(3);
    for (const example of examples) {
      expect(example.textContent).toMatch(/^scheme .*\nend$/s);
    }
  });
});
