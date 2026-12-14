/*
This file parses, checks, and evaluates the Schemio vectors-v1 circuit language.
Edit it when language rules, editor metadata, or browser evaluation changes.
Copy its bit-net elaboration pattern for another small browser circuit tool.
*/

import type { SchemeAnalysis, SchemeDiagnostic, SchemePort } from "../../shared/types";

type TokenType = "word" | "lparen" | "rparen" | "colon" | "lbracket" | "rbracket" | "amp" | "pipe";
type Token = { type: TokenType; value: string; line: number; column: number; from: number; to: number; gap: boolean };
type Range = { high: number; low: number };
type Select = { high: number; low?: number; from: number; to: number };
export type SignalRef = { name: string; line: number; column: number; from: number; to: number; select?: Select };
export type SignalDecl = SignalRef & { range?: Range };
export type SignalList = { items: SignalRef[]; line: number; column: number; from: number; to: number };
export type StatementNode = { each: boolean; inputs: SignalList; callee: SignalRef; outputs: SignalList };
export type SchemeNode = {
  name: SignalRef;
  inputs: { items: SignalDecl[] };
  outputs: { items: SignalDecl[] };
  locals: SignalDecl[];
  statements: StatementNode[];
  start: number;
  end: number;
};
export type ParsedFile = { schemes: SchemeNode[] };
export type EditorSchemeSymbols = {
  name: string;
  start: number;
  end: number;
  inputs: string[];
  outputs: string[];
  locals: string[];
  schemeNameRefs: EditorNameRef[];
  signalRefs: EditorNameRef[];
};
export type EditorSymbolData = {
  helperSchemeNames: string[];
  schemes: EditorSchemeSymbols[];
  activeScheme: EditorSchemeSymbols | null;
  visibleSignals: string[];
};
type EditorNameRef = { name: string; from: number; to: number };
type Kind = "Scalar" | "Vector";
type Value = { kind: Kind; bits: number[]; reference: SignalRef };
type DeclBits = { range?: Range; bits: number[] };
type Scope = Map<string, DeclBits>;
type Role = "input" | "output" | "local" | "internal";
type Net = { label: string; role: Role; read: boolean; driver?: number };
type OpKind = "zero" | "one" | "wire" | "not" | "and" | "or";
export type FlatOperation = { kind: OpKind; inputs: number[]; output: number };
export type FlatCircuit = {
  nets: Net[];
  operations: FlatOperation[];
  inputNets: number[];
  outputNets: number[];
  inputLabels: string[];
  outputLabels: string[];
  primitiveGateCount: number;
  outputDepth: number;
};

const LIMIT = 100000;
const BUILTINS: Record<string, [number, number]> = { zero: [0, 1], one: [0, 1], wire: [1, 1], not: [1, 1], and: [2, 1], or: [2, 1] };
export const BUILTIN_SCHEME_NAMES = Object.freeze([...Object.keys(BUILTINS), "&", "|"]);

class ParseError extends Error {
  constructor(readonly diagnostic: SchemeDiagnostic) {
    super(diagnostic.message);
  }
}
function error(message: string, token: Pick<Token, "line" | "column" | "from" | "to">, category = "PARSE"): never {
  throw new ParseError({ severity: "error", category, message, line: token.line, column: token.column, from: token.from, to: token.to });
}
function diagnostic(message: string, reference: Pick<SignalRef, "line" | "column" | "from" | "to">, category: string): SchemeDiagnostic {
  return { severity: "error", category, message, line: reference.line, column: reference.column, from: reference.from, to: reference.to };
}
function reserved(name: string) {
  return ["scheme", "local", "end", "each"].includes(name);
}

function tokenize(source: string): Token[] {
  const tokens: Token[] = [];
  let index = 0;
  let line = 1;
  let column = 1;
  let gap = true;
  while (index < source.length) {
    const char = source[index];
    const start = { line, column, from: index };
    if (char === "\r" || char === "\n") {
      if (char === "\r" && source[index + 1] === "\n") index += 1;
      index += 1;
      line += 1;
      column = 1;
      gap = true;
      continue;
    }
    if (char === " " || char === "\t") {
      index += 1;
      column += 1;
      gap = true;
      continue;
    }
    if (char === "#") {
      gap = true;
      while (index < source.length && source[index] !== "\r" && source[index] !== "\n") {
        index += 1;
        column += 1;
      }
      continue;
    }
    const punctuation: Record<string, TokenType> = { "(": "lparen", ")": "rparen", ":": "colon", "[": "lbracket", "]": "rbracket", "&": "amp", "|": "pipe" };
    if (punctuation[char]) {
      tokens.push({ type: punctuation[char], value: char, ...start, to: index + 1, gap });
      index += 1;
      column += 1;
      gap = false;
      continue;
    }
    if (/[A-Za-z0-9_]/.test(char)) {
      const from = index;
      while (index < source.length && /[A-Za-z0-9_]/.test(source[index])) {
        index += 1;
        column += 1;
      }
      tokens.push({ type: "word", value: source.slice(from, index), ...start, to: index, gap });
      gap = false;
      continue;
    }
    error(`Unexpected character "${char}".`, { ...start, to: index + 1 }, "LEX");
  }
  return tokens;
}
class Stream {
  index = 0;
  constructor(readonly tokens: Token[]) {}
  peek(offset = 0) {
    return this.tokens[this.index + offset] ?? null;
  }
  next() {
    const token = this.peek();
    if (token) this.index += 1;
    return token;
  }
  expect(type: TokenType, value?: string) {
    const token = this.next();
    if (!token) error("Unexpected end of file.", this.tokens.at(-1) ?? { line: 1, column: 1, from: 0, to: 0 });
    const expected = value
      ? `"${value}"`
      : (
          { lparen: '"("', rparen: '")"', colon: '":"', lbracket: '"["', rbracket: '"]"', amp: '"&"', pipe: '"|"', word: "an identifier" } as Record<
            TokenType,
            string
          >
        )[type];
    if (token.type !== type || (value !== undefined && token.value !== value)) error(`Expected ${expected}, found "${token.value}".`, token);
    return token;
  }
  needGap() {
    const token = this.peek();
    if (!token || !token.gap)
      error("Items in a list need whitespace or a comment between them.", token ?? this.tokens.at(-1) ?? { line: 1, column: 1, from: 0, to: 0 });
  }
}
function name(stream: Stream): SignalRef {
  const token = stream.expect("word");
  if (reserved(token.value)) error(`"${token.value}" is a reserved keyword.`, token);
  return { name: token.value, line: token.line, column: token.column, from: token.from, to: token.to };
}
function decimal(stream: Stream) {
  const token = stream.expect("word");
  if (!/^\d+$/.test(token.value)) error("An index must be a decimal integer literal.", token, "INDEX_LITERAL");
  const value = Number(token.value);
  if (!Number.isSafeInteger(value) || value > 2147483647) error("An index must be between 0 and 2147483647.", token, "INDEX_RANGE");
  return value;
}
function range(stream: Stream): Range {
  const start = stream.expect("lbracket");
  const high = decimal(stream);
  stream.expect("colon");
  const low = decimal(stream);
  stream.expect("rbracket");
  if (high < low) error("A range must be descending (high:low).", start, "RANGE_ORDER");
  return { high, low };
}
function select(stream: Stream): Select {
  const start = stream.expect("lbracket");
  const high = decimal(stream);
  const low = stream.peek()?.type === "colon" ? (stream.next(), decimal(stream)) : undefined;
  const end = stream.expect("rbracket");
  if (low !== undefined && high < low) error("A slice must be descending (high:low).", start, "RANGE_ORDER");
  return { high, low, from: start.from, to: end.to };
}
function declaration(stream: Stream): SignalDecl {
  const prefix = stream.peek()?.type === "lbracket" ? range(stream) : undefined;
  return { ...name(stream), range: prefix };
}
function reference(stream: Stream): SignalRef {
  const result = name(stream);
  return stream.peek()?.type === "lbracket" ? { ...result, select: select(stream) } : result;
}
function list<T>(stream: Stream, item: (current: Stream) => T): { items: T[]; line: number; column: number; from: number; to: number } {
  const start = stream.expect("lparen");
  const items: T[] = [];
  while (stream.peek()?.type !== "rparen") {
    if (items.length) stream.needGap();
    items.push(item(stream));
  }
  const end = stream.expect("rparen");
  return { items, line: start.line, column: start.column, from: start.from, to: end.to };
}
function statement(stream: Stream): StatementNode {
  const each = stream.peek()?.type === "word" && stream.peek()?.value === "each" ? (stream.next(), true) : false;
  const inputs = list(stream, reference);
  const calleeToken = stream.peek();
  const callee =
    calleeToken?.type === "amp" || calleeToken?.type === "pipe"
      ? (() => {
          const token = stream.next()!;
          return { name: token.value, line: token.line, column: token.column, from: token.from, to: token.to };
        })()
      : name(stream);
  return { each, inputs, callee, outputs: list(stream, reference) };
}
function scheme(stream: Stream): SchemeNode {
  const start = stream.expect("word", "scheme");
  const inputs = list(stream, declaration);
  const schemeName = name(stream);
  const outputs = list(stream, declaration);
  stream.expect("colon");
  const locals: SignalDecl[] = [];
  if (stream.peek()?.type === "word" && stream.peek()?.value === "local") {
    stream.next();
    stream.needGap();
    while (stream.peek()?.type !== "lparen" && !(stream.peek()?.type === "word" && ["each", "end"].includes(stream.peek()!.value))) {
      if (locals.length) stream.needGap();
      locals.push(declaration(stream));
    }
    if (!locals.length) error('"local" needs at least one declaration.', start);
  }
  const statements: StatementNode[] = [];
  while (!(stream.peek()?.type === "word" && stream.peek()?.value === "end")) {
    if (!stream.peek()) error(`Missing "end" for scheme "${schemeName.name}".`, schemeName);
    statements.push(statement(stream));
  }
  const end = stream.expect("word", "end");
  return { name: schemeName, inputs, outputs, locals, statements, start: start.from, end: end.to };
}
function parseFile(source: string): ParsedFile {
  const stream = new Stream(tokenize(source));
  const schemes: SchemeNode[] = [];
  while (stream.peek()) {
    const token = stream.peek()!;
    if (token.type !== "word" || token.value !== "scheme") error(`Expected "scheme", found "${token.value}".`, token);
    schemes.push(scheme(stream));
  }
  if (!schemes.length) error('File must contain at least one "scheme" definition.', { line: 1, column: 1, from: 0, to: 0 });
  return { schemes };
}

function labels(declaration: SignalDecl) {
  return declaration.range
    ? Array.from({ length: declaration.range.high - declaration.range.low + 1 }, (_, index) => `${declaration.name}[${declaration.range!.high - index}]`)
    : [declaration.name];
}
function ports(declarations: SignalDecl[]): SchemePort[] {
  return declarations.map((item) => ({
    name: item.name,
    kind: item.range ? "vector" : "scalar",
    high: item.range?.high ?? null,
    low: item.range?.low ?? null,
    width: item.range ? item.range.high - item.range.low + 1 : 1,
    bits: labels(item),
  }));
}
function scalarFormals(count: number, prefix: string): SignalDecl[] {
  return Array.from({ length: count }, (_, index) => ({ name: `${prefix}${index}`, line: 1, column: 1, from: 0, to: 0 }));
}

class Builder {
  nets: Net[] = [];
  operations: FlatOperation[] = [];
  diagnostics: SchemeDiagnostic[] = [];
  serial = 0;
  constructor(
    readonly parsed: ParsedFile,
    readonly byName: Map<string, number>,
  ) {}
  addNet(label: string, role: Role) {
    if (this.nets.length >= LIMIT) {
      this.diagnostics.push(diagnostic(`Circuit exceeds the ${LIMIT} net resource limit.`, { line: 1, column: 1, from: 0, to: 0 }, "LIMIT"));
      return 0;
    }
    this.nets.push({ label, role, read: false });
    return this.nets.length - 1;
  }
  internal() {
    this.serial += 1;
    return this.addNet(`$generated${this.serial}`, "internal");
  }
  startScope(node: SchemeNode, inputMap: Map<string, number[]>, outputMap: Map<string, number[]>, root: boolean): Scope {
    const scope: Scope = new Map();
    for (const declaration of [...node.inputs.items, ...node.outputs.items, ...node.locals]) {
      const supplied = inputMap.get(declaration.name) ?? outputMap.get(declaration.name);
      const bits =
        supplied ??
        labels(declaration).map((label) =>
          this.addNet(
            `${root ? node.name.name : `${node.name.name}#${this.serial}`}.${label}`,
            node.inputs.items.some((item) => item.name === declaration.name)
              ? "input"
              : node.outputs.items.some((item) => item.name === declaration.name)
                ? "output"
                : "local",
          ),
        );
      scope.set(declaration.name, { range: declaration.range, bits });
    }
    return scope;
  }
  resolve(scope: Scope, ref: SignalRef, read: boolean): Value | null {
    const declaration = scope.get(ref.name);
    if (!declaration) {
      this.diagnostics.push(diagnostic(`Signal "${ref.name}" is not declared.`, ref, "UNDECLARED_SIGNAL"));
      return null;
    }
    let bits: number[];
    let kind: Kind;
    if (!declaration.range && !ref.select) {
      bits = declaration.bits;
      kind = "Scalar";
    } else if (!declaration.range) {
      this.diagnostics.push(diagnostic(`Scalar signal "${ref.name}" cannot be indexed or sliced.`, ref, "SCALAR_SELECT"));
      return null;
    } else if (!ref.select) {
      bits = declaration.bits;
      kind = "Vector";
    } else {
      const { high, low } = ref.select;
      const range = declaration.range;
      if (high > range.high || high < range.low || (low !== undefined && (low > high || low < range.low))) {
        this.diagnostics.push(diagnostic(`Select on "${ref.name}" is outside its declared range [${range.high}:${range.low}].`, ref, "BOUNDS"));
        return null;
      }
      const start = range.high - high;
      const end = low === undefined ? start : range.high - low;
      bits = declaration.bits.slice(start, end + 1);
      kind = low === undefined ? "Scalar" : "Vector";
    }
    if (read)
      bits.forEach((bit) => {
        this.nets[bit].read = true;
      });
    return { kind, bits, reference: ref };
  }
  instantiate(index: number, inputMap = new Map<string, number[]>(), outputMap = new Map<string, number[]>(), root = false) {
    const node = this.parsed.schemes[index];
    this.serial += 1;
    const scope = this.startScope(node, inputMap, outputMap, root);
    node.statements.forEach((item) => this.lower(scope, item));
    return scope;
  }
  arity(statement: StatementNode, inputs: Value[], outputs: Value[], wantedInputs: number, wantedOutputs: number) {
    let ok = true;
    if (inputs.length !== wantedInputs) {
      this.diagnostics.push(diagnostic(`Scheme "${statement.callee.name}" expects ${wantedInputs} input(s), got ${inputs.length}.`, statement.callee, "ARITY"));
      ok = false;
    }
    if (outputs.length !== wantedOutputs) {
      this.diagnostics.push(
        diagnostic(`Scheme "${statement.callee.name}" expects ${wantedOutputs} output(s), got ${outputs.length}.`, statement.callee, "ARITY"),
      );
      ok = false;
    }
    return ok;
  }
  lower(scope: Scope, statement: StatementNode) {
    const reduction = statement.callee.name === "&" || statement.callee.name === "|";
    const builtIn = BUILTINS[statement.callee.name];
    const index = this.byName.get(statement.callee.name);
    if (!reduction && !builtIn && index === undefined)
      this.diagnostics.push(diagnostic(`Unknown scheme "${statement.callee.name}".`, statement.callee, "UNKNOWN_BLOCK"));
    const inputs = statement.inputs.items.map((item) => this.resolve(scope, item, true));
    const outputs = statement.outputs.items.map((item) => this.resolve(scope, item, false));
    if (inputs.some((item) => !item) || outputs.some((item) => !item) || (!reduction && !builtIn && index === undefined)) return;
    const inValues = inputs as Value[];
    const outValues = outputs as Value[];
    if (reduction) {
      this.reduction(statement, inValues, outValues);
      return;
    }
    const formals = builtIn
      ? [scalarFormals(builtIn[0], "in"), scalarFormals(builtIn[1], "out")]
      : ([this.parsed.schemes[index!].inputs.items, this.parsed.schemes[index!].outputs.items] as const);
    if (statement.each) this.each(statement, builtIn ? { builtIn } : { index: index! }, inValues, outValues, formals[0], formals[1]);
    else this.normal(statement, builtIn ? { builtIn } : { index: index! }, inValues, outValues, formals[0], formals[1]);
  }
  ports(actuals: Value[], formals: SignalDecl[]) {
    let ok = true;
    actuals.forEach((actual, index) => {
      const formal = formals[index];
      const kind: Kind = formal.range ? "Vector" : "Scalar";
      const width = formal.range ? formal.range.high - formal.range.low + 1 : 1;
      if (actual.kind !== kind) {
        this.diagnostics.push(diagnostic(`Port "${formal.name}" expects ${kind}, got ${actual.kind}.`, actual.reference, "PORT_KIND"));
        ok = false;
      } else if (actual.bits.length !== width) {
        this.diagnostics.push(diagnostic(`Port "${formal.name}" expects width ${width}, got width ${actual.bits.length}.`, actual.reference, "PORT_WIDTH"));
        ok = false;
      }
    });
    return ok;
  }
  normal(
    statement: StatementNode,
    target: { builtIn?: [number, number]; index?: number },
    inputs: Value[],
    outputs: Value[],
    formalsIn: SignalDecl[],
    formalsOut: SignalDecl[],
  ) {
    if (!this.arity(statement, inputs, outputs, formalsIn.length, formalsOut.length) || !this.ports(inputs, formalsIn) || !this.ports(outputs, formalsOut))
      return;
    if (target.builtIn) this.pushBuiltin(statement.callee, inputs, outputs);
    else
      this.instantiate(
        target.index!,
        new Map(formalsIn.map((formal, index) => [formal.name, inputs[index].bits])),
        new Map(formalsOut.map((formal, index) => [formal.name, outputs[index].bits])),
      );
  }
  each(
    statement: StatementNode,
    target: { builtIn?: [number, number]; index?: number },
    inputs: Value[],
    outputs: Value[],
    formalsIn: SignalDecl[],
    formalsOut: SignalDecl[],
  ) {
    if (!this.arity(statement, inputs, outputs, formalsIn.length, formalsOut.length)) return;
    if ([...formalsIn, ...formalsOut].some((item) => item.range)) {
      this.diagnostics.push(diagnostic(`Each can only call a block with scalar formal ports.`, statement.callee, "EACH_BLOCK"));
      return;
    }
    const vectors = [...inputs, ...outputs].filter((item) => item.kind === "Vector");
    if (!vectors.length) {
      this.diagnostics.push(diagnostic("Each needs at least one vector argument.", statement.callee, "EACH_WIDTH"));
      return;
    }
    const width = vectors[0].bits.length;
    if (vectors.some((item) => item.bits.length !== width)) {
      this.diagnostics.push(diagnostic("Each vector arguments must have the same width.", statement.callee, "EACH_WIDTH"));
      return;
    }
    if (outputs.some((item) => item.kind !== "Vector")) {
      this.diagnostics.push(diagnostic("Every each output must be a vector or slice, including width one.", statement.callee, "EACH_OUTPUT"));
      return;
    }
    for (let lane = 0; lane < width; lane += 1) {
      const laneInputs = inputs.map((item) => ({ ...item, kind: "Scalar" as const, bits: [item.kind === "Vector" ? item.bits[lane] : item.bits[0]] }));
      const laneOutputs = outputs.map((item) => ({ ...item, kind: "Scalar" as const, bits: [item.bits[lane]] }));
      if (target.builtIn) this.pushBuiltin(statement.callee, laneInputs, laneOutputs);
      else
        this.instantiate(
          target.index!,
          new Map(formalsIn.map((formal, index) => [formal.name, laneInputs[index].bits])),
          new Map(formalsOut.map((formal, index) => [formal.name, laneOutputs[index].bits])),
        );
    }
  }
  reduction(statement: StatementNode, inputs: Value[], outputs: Value[]) {
    if (statement.each) {
      this.diagnostics.push(diagnostic("Each cannot target a reduction.", statement.callee, "EACH_BLOCK"));
      return;
    }
    if (!this.arity(statement, inputs, outputs, 1, 1)) return;
    if (inputs[0].kind !== "Vector" || outputs[0].kind !== "Scalar") {
      this.diagnostics.push(diagnostic("A reduction takes one Vector input and one Scalar output.", statement.callee, "PORT_KIND"));
      return;
    }
    this.reduce(statement.callee.name === "&" ? "and" : "or", inputs[0].bits, outputs[0].bits[0], statement.callee);
  }
  reduce(kind: "and" | "or", bits: number[], output: number, source: SignalRef) {
    if (bits.length === 1) {
      this.push("wire", [bits[0]], output, source);
      return;
    }
    const split = Math.floor(bits.length / 2);
    const left =
      split === 1
        ? bits[0]
        : (() => {
            const net = this.internal();
            this.reduce(kind, bits.slice(0, split), net, source);
            return net;
          })();
    const right =
      bits.length - split === 1
        ? bits[split]
        : (() => {
            const net = this.internal();
            this.reduce(kind, bits.slice(split), net, source);
            return net;
          })();
    this.push(kind, [left, right], output, source);
  }
  pushBuiltin(callee: SignalRef, inputs: Value[], outputs: Value[]) {
    this.push(
      callee.name as OpKind,
      inputs.map((item) => item.bits[0]),
      outputs[0].bits[0],
      callee,
    );
  }
  push(kind: OpKind, inputs: number[], output: number, source: SignalRef) {
    if (this.nets[output].role === "input") {
      this.diagnostics.push(diagnostic(`Input bit "${this.nets[output].label}" is read-only.`, source, "WRITE_INPUT"));
      return;
    }
    if (this.nets[output].driver !== undefined) {
      this.diagnostics.push(diagnostic(`Signal bit "${this.nets[output].label}" can only be written once.`, source, "MULTIPLE_DRIVER"));
      return;
    }
    this.nets[output].driver = this.operations.length;
    this.operations.push({ kind, inputs, output });
  }
  finish() {
    this.nets.forEach((net) => {
      if (net.role === "output" && net.driver === undefined)
        this.diagnostics.push(diagnostic(`Output bit "${net.label}" has no driver.`, { line: 1, column: 1, from: 0, to: 0 }, "UNDRIVEN"));
      if (net.role === "local" && net.read && net.driver === undefined)
        this.diagnostics.push(diagnostic(`Local bit "${net.label}" is read but has no driver.`, { line: 1, column: 1, from: 0, to: 0 }, "UNDRIVEN"));
    });
    const state = new Array(this.nets.length).fill(0);
    const stack: number[] = [];
    const visit = (net: number) => {
      if (state[net] === 2) return;
      if (state[net] === 1) {
        const cycle = [...stack.slice(stack.indexOf(net)), net].map((item) => this.nets[item].label).join(" -> ");
        this.diagnostics.push(diagnostic(`Signal graph must be acyclic. Cycle: ${cycle}.`, { line: 1, column: 1, from: 0, to: 0 }, "COMBINATIONAL_CYCLE"));
        return;
      }
      state[net] = 1;
      stack.push(net);
      const driver = this.nets[net].driver;
      if (driver !== undefined) this.operations[driver].inputs.forEach(visit);
      stack.pop();
      state[net] = 2;
    };
    this.nets.forEach((_, index) => visit(index));
  }
}
function hierarchy(parsed: ParsedFile): { names: Map<string, number>; diagnostics: SchemeDiagnostic[] } {
  const names = new Map<string, number>();
  const diagnostics: SchemeDiagnostic[] = [];
  parsed.schemes.forEach((item, index) => {
    if (BUILTINS[item.name.name]) diagnostics.push(diagnostic(`Scheme name "${item.name.name}" is reserved.`, item.name, "DUPLICATE_SCHEME"));
    if (names.has(item.name.name)) diagnostics.push(diagnostic(`Duplicate scheme name "${item.name.name}".`, item.name, "DUPLICATE_SCHEME"));
    else names.set(item.name.name, index);
    const signals = new Set<string>();
    [...item.inputs.items, ...item.outputs.items, ...item.locals].forEach((signal) => {
      if (signals.has(signal.name))
        diagnostics.push(diagnostic(`Signal "${signal.name}" is declared more than once in scheme "${item.name.name}".`, signal, "DUPLICATE_SIGNAL"));
      signals.add(signal.name);
      if (signal.range && signal.range.high - signal.range.low + 1 > LIMIT)
        diagnostics.push(diagnostic(`Signal "${signal.name}" is wider than the ${LIMIT} bit resource limit.`, signal, "LIMIT"));
    });
  });
  const state = new Array(parsed.schemes.length).fill(0);
  const stack: number[] = [];
  const visit = (index: number) => {
    if (state[index] === 2) return;
    if (state[index] === 1) {
      diagnostics.push(diagnostic(`Recursive scheme usage is not allowed.`, parsed.schemes[index].name, "RECURSION"));
      return;
    }
    state[index] = 1;
    stack.push(index);
    parsed.schemes[index].statements.forEach((item) => {
      const next = names.get(item.callee.name);
      if (next !== undefined) visit(next);
    });
    stack.pop();
    state[index] = 2;
  };
  parsed.schemes.forEach((_, index) => visit(index));
  return { names, diagnostics };
}
function compileParsed(parsed: ParsedFile): { circuit: FlatCircuit | null; diagnostics: SchemeDiagnostic[] } {
  const { names, diagnostics } = hierarchy(parsed);
  if (diagnostics.length) return { circuit: null, diagnostics };
  for (let index = 0; index < parsed.schemes.length; index += 1) {
    const test = new Builder(parsed, names);
    test.instantiate(index, new Map(), new Map(), true);
    test.finish();
    diagnostics.push(...test.diagnostics);
  }
  if (diagnostics.length) return { circuit: null, diagnostics };
  const builder = new Builder(parsed, names);
  const scope = builder.instantiate(0, new Map(), new Map(), true);
  builder.finish();
  if (builder.diagnostics.length) return { circuit: null, diagnostics: builder.diagnostics };
  const main = parsed.schemes[0];
  const inputNets = main.inputs.items.flatMap((item) => scope.get(item.name)!.bits);
  const outputNets = main.outputs.items.flatMap((item) => scope.get(item.name)!.bits);
  const depths: Array<number | undefined> = new Array(builder.nets.length);
  const depth = (net: number): number => {
    if (depths[net] !== undefined) return depths[net]!;
    const driver = builder.nets[net].driver;
    const result =
      driver === undefined
        ? 0
        : Math.max(0, ...builder.operations[driver].inputs.map(depth)) +
          (/[not]|and|or/.test(builder.operations[driver].kind) && builder.operations[driver].kind !== "wire" ? 1 : 0);
    depths[net] = result;
    return result;
  };
  return {
    circuit: {
      nets: builder.nets,
      operations: builder.operations,
      inputNets,
      outputNets,
      inputLabels: main.inputs.items.flatMap(labels),
      outputLabels: main.outputs.items.flatMap(labels),
      primitiveGateCount: builder.operations.filter((item) => ["not", "and", "or"].includes(item.kind)).length,
      outputDepth: Math.max(0, ...outputNets.map(depth)),
    },
    diagnostics: [],
  };
}

export function analyzeSchemeSource(source: string): SchemeAnalysis & { parsed: ParsedFile | null; circuit: FlatCircuit | null } {
  if (!source.trim())
    return {
      mainSchemeName: null,
      inputs: [],
      outputs: [],
      inputPorts: [],
      outputPorts: [],
      diagnostics: [diagnostic("File is empty. Add at least one scheme definition.", { line: 1, column: 1, from: 0, to: 0 }, "PARSE")],
      isValid: false,
      parsed: null,
      circuit: null,
    };
  try {
    const parsed = parseFile(source);
    const result = compileParsed(parsed);
    const main = parsed.schemes[0];
    return {
      mainSchemeName: main.name.name,
      inputs: main.inputs.items.flatMap(labels),
      outputs: main.outputs.items.flatMap(labels),
      inputPorts: ports(main.inputs.items),
      outputPorts: ports(main.outputs.items),
      diagnostics: result.diagnostics,
      isValid: result.diagnostics.length === 0,
      parsed,
      circuit: result.circuit,
    };
  } catch (caught) {
    const item = caught as ParseError;
    return {
      mainSchemeName: null,
      inputs: [],
      outputs: [],
      inputPorts: [],
      outputPorts: [],
      diagnostics: [item.diagnostic],
      isValid: false,
      parsed: null,
      circuit: null,
    };
  }
}
export function getValidParsedScheme(source: string) {
  const result = analyzeSchemeSource(source);
  return result.isValid ? result.parsed : null;
}
export function getFlatCircuit(source: string) {
  const result = analyzeSchemeSource(source);
  return result.isValid ? result.circuit : null;
}
export function evaluateMainScheme(source: string, inputState: Record<string, 0 | 1>) {
  const result = analyzeSchemeSource(source);
  const circuit = result.circuit;
  if (!result.isValid || !circuit) return null;
  const values: Array<0 | 1 | undefined> = new Array(circuit.nets.length);
  circuit.inputNets.forEach((net, index) => {
    values[net] = inputState[circuit.inputLabels[index]] ?? 0;
  });
  const visiting = new Set<number>();
  const value = (net: number): 0 | 1 => {
    if (values[net] !== undefined) return values[net]!;
    if (visiting.has(net)) return 0;
    visiting.add(net);
    const index = circuit.nets[net].driver;
    const operation = index === undefined ? undefined : circuit.operations[index];
    const inputs = operation?.inputs.map(value) ?? [];
    const next: 0 | 1 = !operation
      ? 0
      : operation.kind === "one"
        ? 1
        : operation.kind === "zero"
          ? 0
          : operation.kind === "wire"
            ? inputs[0]
            : operation.kind === "not"
              ? inputs[0] === 1
                ? 0
                : 1
              : operation.kind === "and"
                ? inputs[0] === 1 && inputs[1] === 1
                  ? 1
                  : 0
                : inputs[0] === 1 || inputs[1] === 1
                  ? 1
                  : 0;
    visiting.delete(net);
    values[net] = next;
    return next;
  };
  return { outputs: Object.fromEntries(circuit.outputLabels.map((label, index) => [label, value(circuit.outputNets[index])])) as Record<string, 0 | 1> };
}

function editorSchemes(parsed: ParsedFile): EditorSchemeSymbols[] {
  return parsed.schemes.map((item) => ({
    name: item.name.name,
    start: item.start,
    end: item.end,
    inputs: item.inputs.items.flatMap(labels),
    outputs: item.outputs.items.flatMap(labels),
    locals: item.locals.flatMap(labels),
    schemeNameRefs: [item.name, ...item.statements.map((statement) => statement.callee)].map((reference) => ({
      name: reference.name,
      from: reference.from,
      to: reference.to,
    })),
    signalRefs: [
      ...item.inputs.items,
      ...item.outputs.items,
      ...item.locals,
      ...item.statements.flatMap((statement) => [...statement.inputs.items, ...statement.outputs.items]),
    ].map((reference) => ({ name: reference.name, from: reference.from, to: reference.to })),
  }));
}
export function collectEditorSymbols(source: string, offset: number): EditorSymbolData {
  let schemes: EditorSchemeSymbols[] = [];
  try {
    schemes = editorSchemes(parseFile(source));
  } catch {
    const matcher = /\bscheme\s*\(([^)]*)\)\s*([A-Za-z0-9_]+)\s*\(([^)]*)\)\s*:/g;
    let match: RegExpExecArray | null;
    while ((match = matcher.exec(source))) {
      const start = match.index;
      const nameStart = start + match[0].lastIndexOf(match[2]);
      const names = (text: string) => Array.from(text.matchAll(/[A-Za-z0-9_]+(?:\s*\[[^\]]*\])?/g)).map((item) => item[0].replace(/\s*\[[^\]]*\]$/, ""));
      const afterHeader = source.slice(
        matcher.lastIndex,
        source.indexOf("\n(", matcher.lastIndex) === -1 ? source.length : source.indexOf("\n(", matcher.lastIndex),
      );
      const localMatch = afterHeader.match(/\blocal\s+([^\n(]+)/);
      schemes.push({
        name: match[2],
        start,
        end: source.length,
        inputs: names(match[1]),
        outputs: names(match[3]),
        locals: localMatch ? names(localMatch[1]) : [],
        schemeNameRefs: [{ name: match[2], from: nameStart, to: nameStart + match[2].length }],
        signalRefs: [],
      });
    }
  }
  const helpers = schemes
    .slice(1)
    .map((item) => item.name)
    .filter((item, index, all) => !BUILTIN_SCHEME_NAMES.includes(item) && all.indexOf(item) === index);
  const activeScheme = [...schemes].reverse().find((item) => offset >= item.start && offset <= item.end) ?? null;
  return {
    helperSchemeNames: helpers,
    schemes,
    activeScheme,
    visibleSignals: activeScheme ? [...new Set([...activeScheme.inputs, ...activeScheme.outputs, ...activeScheme.locals])] : [],
  };
}
export function collectSchemeNames(source: string) {
  return collectEditorSymbols(source, 0).helperSchemeNames;
}
export function collectVisibleSignalsAtOffset(source: string, offset: number) {
  return collectEditorSymbols(source, offset).visibleSignals;
}
