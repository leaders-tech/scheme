/*
This file tests the scheme parser, diagnostics, and black-box evaluator.
Edit this file when scheme language rules or evaluation behavior changes.
Copy this file as a starting point when you add another parser-level frontend test.
*/

import { describe, expect, it } from "vitest";
import reversePopcount from "../../../../schemio/tests/fixtures/reverse_popcount.sch?raw";
import { analyzeSchemeSource, collectEditorSymbols, collectSchemeNames, collectVisibleSignalsAtOffset, evaluateMainScheme } from "./schemeLanguage";

describe("schemeLanguage", () => {
  it("counts all four inputs with connections in reverse order", () => {
    for (let row = 0; row < 16; row++) {
      const [a, b, c, d] = row.toString(2).padStart(4, "0").split("").map(Number) as (0 | 1)[];
      const count = a + b + c + d;
      expect(evaluateMainScheme(reversePopcount, { a, b, c, d })?.outputs).toEqual({
        four: (count >> 2) & 1,
        two: (count >> 1) & 1,
        one: count & 1,
      });
    }
  });

  it("uses the first scheme as the main scheme and evaluates helper schemes", () => {
    const source = `
scheme (a b) main (result):
 (a b) xor2 (result)
end

scheme (x1 x2) xor2 (out):
 local both any not_both
 (x1 x2) and (both)
 (x1 x2) or (any)
 (both) not (not_both)
 (any not_both) and (out)
end
`;

    const analysis = analyzeSchemeSource(source);
    expect(analysis.isValid).toBe(true);
    expect(analysis.mainSchemeName).toBe("main");
    expect(analysis.inputs).toEqual(["a", "b"]);
    expect(analysis.outputs).toEqual(["result"]);

    expect(evaluateMainScheme(source, { a: 0, b: 0 })?.outputs).toEqual({ result: 0 });
    expect(evaluateMainScheme(source, { a: 0, b: 1 })?.outputs).toEqual({ result: 1 });
    expect(evaluateMainScheme(source, { a: 1, b: 1 })?.outputs).toEqual({ result: 0 });
  });

  it("supports constants and the wire built-in scheme", () => {
    const source = `
scheme () main (left right):
 () zero (left)
 () one (right)
end
`;

    expect(evaluateMainScheme(source, {})?.outputs).toEqual({ left: 0, right: 1 });

    const identity = `
scheme (x) main (out):
 (x) wire (out)
end
`;
    expect(evaluateMainScheme(identity, { x: 0 })?.outputs).toEqual({ out: 0 });
    expect(evaluateMainScheme(identity, { x: 1 })?.outputs).toEqual({ out: 1 });

    const wrongArity = analyzeSchemeSource(`
scheme (left right) main (out):
 (left right) wire (out)
end
`);
    expect(wrongArity.isValid).toBe(false);
    expect(wrongArity.diagnostics.map((item) => item.message)).toContain('Scheme "wire" expects 1 input(s), got 2.');
  });

  it("accepts comments and a Unix shebang", () => {
    const source = `#! /opt/ejudge/schemio
# Negate one input.
scheme (a) main (out): # the main scheme
 (a) not (out) # invert it
end # done
`;

    expect(analyzeSchemeSource(source).isValid).toBe(true);
    expect(evaluateMainScheme(source, { a: 0 })?.outputs).toEqual({ out: 1 });
  });

  it("elaborates vectors, each lanes, and balanced reductions into flat bit ports", () => {
    const source = `scheme ([3:0]x seed) main ([3:0]y any all):
 (seed) wire (y[3])
 each (y[3:1]) not (y[2:0])
 (x) | (any)
 (x) & (all)
end
`;
    const analysis = analyzeSchemeSource(source);
    expect(analysis.isValid).toBe(true);
    expect(analysis.inputs).toEqual(["x[3]", "x[2]", "x[1]", "x[0]", "seed"]);
    expect(analysis.inputPorts?.[0]).toMatchObject({ name: "x", kind: "vector", width: 4 });
    expect(evaluateMainScheme(source, { "x[3]": 1, "x[2]": 0, "x[1]": 0, "x[0]": 0, seed: 1 })?.outputs).toEqual({ "y[3]": 1, "y[2]": 0, "y[1]": 1, "y[0]": 0, any: 1, all: 0 });
  });

  it("keeps width-one vectors distinct from scalar ports", () => {
    const analysis = analyzeSchemeSource(`scheme ([0:0]x) main (y):
 (x) not (y)
end
`);
    expect(analysis.isValid).toBe(false);
    expect(analysis.diagnostics.some((item) => item.category === "PORT_KIND")).toBe(true);
  });

  it("reports recursive usage as an error", () => {
    const source = `
scheme (x) a (out):
 (x) b (out)
end

scheme (x) b (out):
 (x) a (out)
end
`;

    const analysis = analyzeSchemeSource(source);
    expect(analysis.isValid).toBe(false);
    expect(analysis.diagnostics.some((item) => item.message.includes("Recursive scheme usage"))).toBe(true);
  });

  it("reports missing declarations and unknown schemes", () => {
    const source = `
scheme (x) main (out):
 (missing) unknown (out)
end
`;

    const analysis = analyzeSchemeSource(source);
    expect(analysis.isValid).toBe(false);
    expect(analysis.diagnostics.map((item) => item.message)).toEqual(
      expect.arrayContaining(['Unknown scheme "unknown".', 'Signal "missing" is not declared.']),
    );
  });

  it("reports duplicate writes to locals and outputs", () => {
    const source = `
scheme (x1 x2) main (out):
 local temp
 (x1 x2) and (temp)
 (x1 x2) or (temp)
 (x1) not (out)
 (x2) not (out)
end
`;

    const analysis = analyzeSchemeSource(source);
    expect(analysis.isValid).toBe(false);
    expect(analysis.diagnostics.map((item) => item.message)).toEqual(
      expect.arrayContaining([
        'Signal bit "main.temp" can only be written once.',
        'Signal bit "main.out" can only be written once.',
      ]),
    );
  });

  it("reports local signals that are read without any writer", () => {
    const source = `
scheme (x) main (out):
 local temp
 (temp) not (out)
end
`;

    const analysis = analyzeSchemeSource(source);
    expect(analysis.isValid).toBe(false);
    expect(analysis.diagnostics.map((item) => item.message)).toEqual(
      expect.arrayContaining(['Local bit "main.temp" is read but has no driver.']),
    );
  });

  it("reports cycles in the signal graph", () => {
    const source = `
scheme (x) main (out):
 local left right
 (x right) and (left)
 (left) not (right)
 (left) not (out)
end
`;

    const analysis = analyzeSchemeSource(source);
    expect(analysis.isValid).toBe(false);
    expect(analysis.diagnostics.some((item) => item.message.includes("Signal graph must be acyclic."))).toBe(true);
  });

  it("collects helper names and visible signals for editor tooling", () => {
    const source = `
scheme (a b) main (result):
 local temp
 (a b) xor2 (temp)
 (temp) not (result)
end

scheme (x1 x2) xor2 (out):
 local both any not_both
 (x1 x2) and (both)
 (x1 x2) or (any)
 (both) not (not_both)
 (any not_both) and (out)
end
`;

    const offset = source.indexOf("temp") + 2;
    const symbols = collectEditorSymbols(source, offset);

    expect(collectSchemeNames(source)).toEqual(["xor2"]);
    expect(symbols.helperSchemeNames).toEqual(["xor2"]);
    expect(symbols.activeScheme?.name).toBe("main");
    expect(collectVisibleSignalsAtOffset(source, offset)).toEqual(["a", "b", "result", "temp"]);
  });

  it("keeps editor symbols available on a partially broken file", () => {
    const source = `
scheme (a) main (out):
 (a) helper (out)

scheme (x) helper (y):
 local mid
`;

    const symbols = collectEditorSymbols(source, source.length);
    expect(symbols.helperSchemeNames).toEqual(["helper"]);
    expect(symbols.schemes.some((scheme) => scheme.name === "main")).toBe(true);
  });
});
