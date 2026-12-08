// Checks the static handbook navigation. Edit with its lessons. Copy for another example collection.
import { expect, it } from "vitest";
import html from "../../../schemio-doc/index.html?raw";

const guide = new DOMParser().parseFromString(html, "text/html");

it("links each contents entry to a distinct lesson", () => {
  const links = Array.from(guide.querySelectorAll<HTMLAnchorElement>("nav a"));
  const sections = links.map(link => guide.querySelector(link.hash));
  expect(sections).toEqual(Array.from(guide.querySelectorAll("main section")));
});

it("keeps all six runnable examples readable without scripts", () => {
  const examples = guide.querySelectorAll("pre code");
  expect(examples).toHaveLength(6);
  for (const example of examples) {
    expect(example.textContent).toMatch(/^scheme .*\nend$/s);
  }
});
