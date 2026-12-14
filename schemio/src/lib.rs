//! This file parses, elaborates, validates, and evaluates Schemio circuits.
//! Edit it when language semantics or CLI-visible diagnostics change.
//! Copy its explicit bit-net model when adding another small circuit language.

use std::collections::{HashMap, HashSet};

const MAX_BITS_PER_SIGNAL: usize = 100_000;
const MAX_NETS: usize = 250_000;
const MAX_OPERATIONS: usize = 250_000;
const SCALAR_BUILTINS: [(&str, usize, usize); 6] = [
    ("zero", 0, 1),
    ("one", 0, 1),
    ("wire", 1, 1),
    ("not", 1, 1),
    ("and", 2, 1),
    ("or", 2, 1),
];

#[derive(Clone, Copy, Debug, Eq, PartialEq)]
pub struct Position {
    pub line: usize,
    pub column: usize,
}

/// A source error. `category` is stable for editor, judge, and fixture consumers.
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Diagnostic {
    pub code: &'static str,
    pub category: &'static str,
    pub message: String,
    pub position: Position,
    pub width: usize,
    pub hint: Option<String>,
}
impl Diagnostic {
    fn new(
        code: &'static str,
        category: &'static str,
        message: impl Into<String>,
        position: Position,
        width: usize,
    ) -> Self {
        Self {
            code,
            category,
            message: message.into(),
            position,
            width: width.max(1),
            hint: None,
        }
    }
    fn hint(mut self, text: impl Into<String>) -> Self {
        self.hint = Some(text.into());
        self
    }
}

#[derive(Clone, Copy, Debug, Eq, PartialEq)]
enum TokenKind {
    Word,
    LParen,
    RParen,
    Colon,
    LBracket,
    RBracket,
    Amp,
    Pipe,
}
#[derive(Clone, Debug)]
struct Token {
    kind: TokenKind,
    text: String,
    position: Position,
    gap: bool,
}

#[derive(Clone, Copy, Debug)]
struct Range {
    high: u32,
    low: u32,
}
impl Range {
    fn width(self) -> usize {
        (u64::from(self.high) - u64::from(self.low) + 1) as usize
    }
}
#[derive(Clone, Debug)]
struct Select {
    high: u32,
    low: Option<u32>,
    position: Position,
}
#[derive(Clone, Debug)]
struct SignalRef {
    name: String,
    select: Option<Select>,
    position: Position,
}
#[derive(Clone, Debug)]
struct SignalDecl {
    name: SignalRef,
    range: Option<Range>,
}
#[derive(Clone, Debug)]
struct Statement {
    each: bool,
    inputs: Vec<SignalRef>,
    callee: SignalRef,
    outputs: Vec<SignalRef>,
}
#[derive(Clone, Debug)]
struct Scheme {
    name: SignalRef,
    inputs: Vec<SignalDecl>,
    outputs: Vec<SignalDecl>,
    locals: Vec<SignalDecl>,
    statements: Vec<Statement>,
}
#[derive(Clone, Debug)]
struct Program {
    schemes: Vec<Scheme>,
}

#[derive(Clone, Copy, Debug, Eq, PartialEq)]
enum ValueKind {
    Scalar,
    Vector,
}
#[derive(Clone, Debug)]
struct Value {
    kind: ValueKind,
    bits: Vec<usize>,
    reference: SignalRef,
}
#[derive(Clone, Debug)]
struct DeclBits {
    range: Option<Range>,
    bits: Vec<usize>,
}
#[derive(Clone, Debug)]
struct Scope {
    signals: HashMap<String, DeclBits>,
}
#[derive(Clone, Copy, Debug, Eq, PartialEq)]
enum NetRole {
    Input,
    Output,
    Local,
    Internal,
}
#[derive(Clone, Debug)]
struct Net {
    label: String,
    role: NetRole,
    read: bool,
    driver: Option<usize>,
}
#[derive(Clone, Copy, Debug, Eq, PartialEq)]
enum OpKind {
    Zero,
    One,
    Wire,
    Not,
    And,
    Or,
}
#[derive(Clone, Debug)]
struct Op {
    kind: OpKind,
    inputs: Vec<usize>,
}

/// A checked, flattened scalar circuit ready for many rows of test input.
#[derive(Clone, Debug)]
pub struct CompiledProgram {
    main_name: String,
    input_nets: Vec<usize>,
    output_nets: Vec<usize>,
    input_labels: Vec<String>,
    output_labels: Vec<String>,
    nets: Vec<Net>,
    operations: Vec<Op>,
}
impl CompiledProgram {
    pub fn input_count(&self) -> usize {
        self.input_nets.len()
    }
    pub fn output_count(&self) -> usize {
        self.output_nets.len()
    }
    pub fn main_name(&self) -> &str {
        &self.main_name
    }
    /// Flat, high-to-low labels keep the existing text-row protocol unambiguous.
    pub fn input_labels(&self) -> &[String] {
        &self.input_labels
    }
    pub fn output_labels(&self) -> &[String] {
        &self.output_labels
    }
    pub fn primitive_gate_count(&self) -> usize {
        self.operations
            .iter()
            .filter(|op| matches!(op.kind, OpKind::Not | OpKind::And | OpKind::Or))
            .count()
    }
    pub fn output_depth(&self) -> usize {
        let mut memo = vec![None; self.nets.len()];
        self.output_nets
            .iter()
            .map(|&net| self.depth(net, &mut memo))
            .max()
            .unwrap_or(0)
    }
    fn depth(&self, net: usize, memo: &mut [Option<usize>]) -> usize {
        if let Some(depth) = memo[net] {
            return depth;
        }
        let depth = match self.nets[net].driver {
            None => 0,
            Some(index) => {
                let op = &self.operations[index];
                op.inputs
                    .iter()
                    .map(|&input| self.depth(input, memo))
                    .max()
                    .unwrap_or(0)
                    + usize::from(matches!(op.kind, OpKind::Not | OpKind::And | OpKind::Or))
            }
        };
        memo[net] = Some(depth);
        depth
    }
    pub fn evaluate(&self, inputs: &[u8]) -> Vec<u8> {
        let mut values = vec![None; self.nets.len()];
        for (index, &net) in self.input_nets.iter().enumerate() {
            values[net] = Some(u8::from(inputs.get(index).copied().unwrap_or(0) == 1));
        }
        let mut visiting = vec![false; self.nets.len()];
        self.output_nets
            .iter()
            .map(|&net| self.value(net, &mut values, &mut visiting))
            .collect()
    }
    fn value(&self, net: usize, values: &mut [Option<u8>], visiting: &mut [bool]) -> u8 {
        if let Some(value) = values[net] {
            return value;
        }
        if visiting[net] {
            return 0;
        }
        visiting[net] = true;
        let value = match self.nets[net].driver {
            None => 0,
            Some(index) => {
                let op = &self.operations[index];
                let input = |index: usize, values: &mut [Option<u8>], visiting: &mut [bool]| {
                    self.value(op.inputs[index], values, visiting)
                };
                match op.kind {
                    OpKind::Zero => 0,
                    OpKind::One => 1,
                    OpKind::Wire => input(0, values, visiting),
                    OpKind::Not => u8::from(input(0, values, visiting) != 1),
                    OpKind::And => {
                        u8::from(input(0, values, visiting) == 1 && input(1, values, visiting) == 1)
                    }
                    OpKind::Or => {
                        u8::from(input(0, values, visiting) == 1 || input(1, values, visiting) == 1)
                    }
                }
            }
        };
        visiting[net] = false;
        values[net] = Some(value);
        value
    }
}

/// Parse and validate a file. The first definition is the main scheme.
pub fn compile(source: &str) -> Result<CompiledProgram, Vec<Diagnostic>> {
    if source.trim().is_empty() {
        return Err(vec![Diagnostic::new(
            "E001",
            "PARSE",
            "file is empty; add at least one \"scheme\" definition.",
            Position { line: 1, column: 1 },
            1,
        )]);
    }
    let program = parse_program(source)?;
    let indexes = validate_names_and_hierarchy(&program)?;
    let mut errors = Vec::new();
    for index in 0..program.schemes.len() {
        let mut builder = Builder::new(&program, &indexes);
        builder.instantiate(index, &HashMap::new(), &HashMap::new(), true);
        builder.finish_validation();
        errors.extend(builder.errors);
    }
    if !errors.is_empty() {
        return Err(errors);
    }
    let mut builder = Builder::new(&program, &indexes);
    let root = builder.instantiate(0, &HashMap::new(), &HashMap::new(), true);
    builder.finish_validation();
    if !builder.errors.is_empty() {
        return Err(builder.errors);
    }
    let root = root.expect("validated main scope");
    let main = &program.schemes[0];
    Ok(CompiledProgram {
        main_name: main.name.name.clone(),
        input_nets: flatten_ports(&main.inputs, &root),
        output_nets: flatten_ports(&main.outputs, &root),
        input_labels: flatten_labels(&main.inputs),
        output_labels: flatten_labels(&main.outputs),
        nets: builder.nets,
        operations: builder.operations,
    })
}
pub fn format_program_diagnostic(source: &str, diagnostic: &Diagnostic) -> String {
    let line = source
        .lines()
        .nth(diagnostic.position.line.saturating_sub(1))
        .unwrap_or("");
    let mut rendered = format!(
        "{}:{}: error[{}]: {}\n{} | {}\n  | {}{}",
        diagnostic.position.line,
        diagnostic.position.column,
        diagnostic.code,
        diagnostic.message,
        diagnostic.position.line,
        line,
        " ".repeat(diagnostic.position.column.saturating_sub(1)),
        "^".repeat(diagnostic.width)
    );
    if let Some(hint) = &diagnostic.hint {
        rendered.push_str(&format!("\nhelp: {hint}"));
    }
    rendered
}
pub fn parse_input_row(
    line: &str,
    line_number: usize,
    input_count: usize,
) -> Result<Vec<u8>, String> {
    let values: Vec<_> = line.split_whitespace().collect();
    if values.len() != input_count {
        return Err(format!(
            "stdin:{line_number}: error[E200]: expected {input_count} bit(s), got {}.",
            values.len()
        ));
    }
    values
        .into_iter()
        .enumerate()
        .map(|(index, value)| match value {
            "0" => Ok(0),
            "1" => Ok(1),
            _ => Err(format!(
                "stdin:{line_number}: error[E201]: bit {} must be \"0\" or \"1\", got \"{value}\".",
                index + 1
            )),
        })
        .collect()
}

fn tokenize(source: &str) -> Result<Vec<Token>, Vec<Diagnostic>> {
    let chars: Vec<char> = source.chars().collect();
    let mut tokens = Vec::new();
    let mut index = 0;
    let mut line = 1;
    let mut column = 1;
    let mut gap = true;
    while index < chars.len() {
        let character = chars[index];
        let position = Position { line, column };
        if character == '\r' {
            index += 1;
            if chars.get(index) == Some(&'\n') {
                index += 1;
            }
            line += 1;
            column = 1;
            gap = true;
            continue;
        }
        if character == '\n' {
            index += 1;
            line += 1;
            column = 1;
            gap = true;
            continue;
        }
        if character == '#' {
            gap = true;
            while index < chars.len() && chars[index] != '\r' && chars[index] != '\n' {
                index += 1;
                column += 1;
            }
            continue;
        }
        if character == ' ' || character == '\t' {
            index += 1;
            column += 1;
            gap = true;
            continue;
        }
        let (kind, text) = match character {
            '(' => (TokenKind::LParen, "(".to_owned()),
            ')' => (TokenKind::RParen, ")".to_owned()),
            ':' => (TokenKind::Colon, ":".to_owned()),
            '[' => (TokenKind::LBracket, "[".to_owned()),
            ']' => (TokenKind::RBracket, "]".to_owned()),
            '&' => (TokenKind::Amp, "&".to_owned()),
            '|' => (TokenKind::Pipe, "|".to_owned()),
            value if value.is_ascii_alphanumeric() || value == '_' => {
                let start = index;
                while index < chars.len()
                    && (chars[index].is_ascii_alphanumeric() || chars[index] == '_')
                {
                    index += 1;
                    column += 1;
                }
                tokens.push(Token {
                    kind: TokenKind::Word,
                    text: chars[start..index].iter().collect(),
                    position,
                    gap,
                });
                gap = false;
                continue;
            }
            value => {
                return Err(vec![Diagnostic::new(
                    "E001",
                    "LEX",
                    format!("unexpected character \"{value}\"."),
                    position,
                    1,
                )]);
            }
        };
        tokens.push(Token {
            kind,
            text,
            position,
            gap,
        });
        index += 1;
        column += 1;
        gap = false;
    }
    Ok(tokens)
}
struct Stream {
    tokens: Vec<Token>,
    index: usize,
}
impl Stream {
    fn peek(&self) -> Option<&Token> {
        self.tokens.get(self.index)
    }
    fn next(&mut self) -> Option<Token> {
        let item = self.tokens.get(self.index).cloned();
        if item.is_some() {
            self.index += 1;
        }
        item
    }
    fn error(&self, message: impl Into<String>) -> Diagnostic {
        Diagnostic::new(
            "E001",
            "PARSE",
            message,
            self.tokens
                .last()
                .map(|token| token.position)
                .unwrap_or(Position { line: 1, column: 1 }),
            1,
        )
    }
    fn expect(&mut self, kind: TokenKind, exact: Option<&str>) -> Result<Token, Diagnostic> {
        let token = self
            .next()
            .ok_or_else(|| self.error("unexpected end of file."))?;
        if token.kind != kind || exact.is_some_and(|value| value != token.text) {
            return Err(Diagnostic::new(
                "E001",
                "PARSE",
                format!(
                    "expected {}, found \"{}\".",
                    expected(kind, exact),
                    token.text
                ),
                token.position,
                token.text.len(),
            ));
        }
        Ok(token)
    }
    fn require_gap(&self) -> Result<(), Diagnostic> {
        match self.peek() {
            Some(token) if token.gap => Ok(()),
            Some(token) => Err(Diagnostic::new(
                "E001",
                "PARSE",
                "items in a list need whitespace or a comment between them.",
                token.position,
                token.text.len(),
            )),
            None => Err(self.error("unexpected end of file.")),
        }
    }
}
fn expected(kind: TokenKind, exact: Option<&str>) -> String {
    if let Some(value) = exact {
        return format!("\"{value}\"");
    }
    match kind {
        TokenKind::Word => "an identifier".to_owned(),
        TokenKind::LParen => "\"(\"".to_owned(),
        TokenKind::RParen => "\")\"".to_owned(),
        TokenKind::Colon => "\":\"".to_owned(),
        TokenKind::LBracket => "\"[\"".to_owned(),
        TokenKind::RBracket => "\"]\"".to_owned(),
        TokenKind::Amp => "\"&\"".to_owned(),
        TokenKind::Pipe => "\"|\"".to_owned(),
    }
}
fn reserved(name: &str) -> bool {
    matches!(name, "scheme" | "local" | "end" | "each")
}
fn parse_name(stream: &mut Stream) -> Result<SignalRef, Diagnostic> {
    let token = stream.expect(TokenKind::Word, None)?;
    if reserved(&token.text) {
        return Err(Diagnostic::new(
            "E001",
            "PARSE",
            format!("\"{}\" is a reserved keyword.", token.text),
            token.position,
            token.text.len(),
        ));
    }
    Ok(SignalRef {
        name: token.text,
        select: None,
        position: token.position,
    })
}
fn parse_decimal(stream: &mut Stream) -> Result<u32, Diagnostic> {
    let token = stream.expect(TokenKind::Word, None)?;
    if !token
        .text
        .chars()
        .all(|character| character.is_ascii_digit())
    {
        return Err(Diagnostic::new(
            "E001",
            "INDEX_LITERAL",
            "an index must be a decimal integer literal.",
            token.position,
            token.text.len(),
        ));
    }
    match token.text.parse::<u64>() {
        Ok(value) if value <= 2_147_483_647 => Ok(value as u32),
        _ => Err(Diagnostic::new(
            "E001",
            "INDEX_RANGE",
            "an index must be between 0 and 2147483647.",
            token.position,
            token.text.len(),
        )),
    }
}
fn parse_range(stream: &mut Stream) -> Result<Range, Diagnostic> {
    let start = stream.expect(TokenKind::LBracket, None)?;
    let high = parse_decimal(stream)?;
    stream.expect(TokenKind::Colon, None)?;
    let low = parse_decimal(stream)?;
    stream.expect(TokenKind::RBracket, None)?;
    if high < low {
        return Err(Diagnostic::new(
            "E001",
            "RANGE_ORDER",
            "a range must be descending (high:low).",
            start.position,
            1,
        ));
    }
    Ok(Range { high, low })
}
fn parse_select(stream: &mut Stream) -> Result<Select, Diagnostic> {
    let start = stream.expect(TokenKind::LBracket, None)?;
    let high = parse_decimal(stream)?;
    let low = if stream
        .peek()
        .is_some_and(|token| token.kind == TokenKind::Colon)
    {
        stream.next();
        Some(parse_decimal(stream)?)
    } else {
        None
    };
    stream.expect(TokenKind::RBracket, None)?;
    if low.is_some_and(|low| high < low) {
        return Err(Diagnostic::new(
            "E001",
            "RANGE_ORDER",
            "a slice must be descending (high:low).",
            start.position,
            1,
        ));
    }
    Ok(Select {
        high,
        low,
        position: start.position,
    })
}
fn parse_declaration(stream: &mut Stream) -> Result<SignalDecl, Diagnostic> {
    let range = if stream
        .peek()
        .is_some_and(|token| token.kind == TokenKind::LBracket)
    {
        Some(parse_range(stream)?)
    } else {
        None
    };
    Ok(SignalDecl {
        name: parse_name(stream)?,
        range,
    })
}
fn parse_reference(stream: &mut Stream) -> Result<SignalRef, Diagnostic> {
    let mut signal = parse_name(stream)?;
    if stream
        .peek()
        .is_some_and(|token| token.kind == TokenKind::LBracket)
    {
        signal.select = Some(parse_select(stream)?);
    }
    Ok(signal)
}
fn parse_list<T>(
    stream: &mut Stream,
    parse_item: fn(&mut Stream) -> Result<T, Diagnostic>,
) -> Result<Vec<T>, Diagnostic> {
    stream.expect(TokenKind::LParen, None)?;
    let mut items = Vec::new();
    let mut first = true;
    while !stream
        .peek()
        .is_some_and(|token| token.kind == TokenKind::RParen)
    {
        if !first {
            stream.require_gap()?;
        }
        items.push(parse_item(stream)?);
        first = false;
    }
    stream.expect(TokenKind::RParen, None)?;
    Ok(items)
}
fn parse_statement(stream: &mut Stream) -> Result<Statement, Diagnostic> {
    let each = if stream
        .peek()
        .is_some_and(|token| token.kind == TokenKind::Word && token.text == "each")
    {
        stream.next();
        true
    } else {
        false
    };
    let inputs = parse_list(stream, parse_reference)?;
    let callee = match stream.peek().map(|token| token.kind) {
        Some(TokenKind::Amp | TokenKind::Pipe) => {
            let token = stream.next().unwrap();
            SignalRef {
                name: token.text,
                select: None,
                position: token.position,
            }
        }
        _ => parse_name(stream)?,
    };
    let outputs = parse_list(stream, parse_reference)?;
    Ok(Statement {
        each,
        inputs,
        callee,
        outputs,
    })
}
fn parse_scheme(stream: &mut Stream) -> Result<Scheme, Diagnostic> {
    stream.expect(TokenKind::Word, Some("scheme"))?;
    let inputs = parse_list(stream, parse_declaration)?;
    let name = parse_name(stream)?;
    let outputs = parse_list(stream, parse_declaration)?;
    stream.expect(TokenKind::Colon, None)?;
    let mut locals = Vec::new();
    if stream
        .peek()
        .is_some_and(|token| token.kind == TokenKind::Word && token.text == "local")
    {
        stream.next();
        stream.require_gap()?;
        loop {
            if stream.peek().is_some_and(|token| {
                token.kind == TokenKind::LParen
                    || (token.kind == TokenKind::Word
                        && (token.text == "each" || token.text == "end"))
            }) {
                break;
            }
            if !locals.is_empty() {
                stream.require_gap()?;
            }
            locals.push(parse_declaration(stream)?);
        }
        if locals.is_empty() {
            return Err(stream.error("\"local\" needs at least one declaration."));
        }
    }
    let mut statements = Vec::new();
    while !stream
        .peek()
        .is_some_and(|token| token.kind == TokenKind::Word && token.text == "end")
    {
        if stream.peek().is_none() {
            return Err(Diagnostic::new(
                "E001",
                "PARSE",
                format!("missing \"end\" for scheme \"{}\".", name.name),
                name.position,
                name.name.len(),
            ));
        }
        statements.push(parse_statement(stream)?);
    }
    stream.expect(TokenKind::Word, Some("end"))?;
    Ok(Scheme {
        name,
        inputs,
        outputs,
        locals,
        statements,
    })
}
fn parse_program(source: &str) -> Result<Program, Vec<Diagnostic>> {
    let tokens = tokenize(source)?;
    let mut stream = Stream { tokens, index: 0 };
    let mut schemes = Vec::new();
    while let Some(token) = stream.peek() {
        if token.kind != TokenKind::Word || token.text != "scheme" {
            return Err(vec![Diagnostic::new(
                "E001",
                "PARSE",
                format!("expected \"scheme\", found \"{}\".", token.text),
                token.position,
                token.text.len(),
            )]);
        }
        match parse_scheme(&mut stream) {
            Ok(scheme) => schemes.push(scheme),
            Err(error) => return Err(vec![error]),
        }
    }
    if schemes.is_empty() {
        return Err(vec![Diagnostic::new(
            "E001",
            "PARSE",
            "file must contain at least one \"scheme\" definition.",
            Position { line: 1, column: 1 },
            1,
        )]);
    }
    Ok(Program { schemes })
}

fn builtin_arity(name: &str) -> Option<(usize, usize)> {
    SCALAR_BUILTINS
        .iter()
        .find(|item| item.0 == name)
        .map(|item| (item.1, item.2))
}
fn validate_names_and_hierarchy(
    program: &Program,
) -> Result<HashMap<String, usize>, Vec<Diagnostic>> {
    let mut errors = Vec::new();
    let mut indexes = HashMap::new();
    for (index, scheme) in program.schemes.iter().enumerate() {
        if builtin_arity(&scheme.name.name).is_some() {
            errors.push(Diagnostic::new(
                "E101",
                "DUPLICATE_SCHEME",
                format!("scheme name \"{}\" is reserved.", scheme.name.name),
                scheme.name.position,
                scheme.name.name.len(),
            ));
        }
        if indexes.insert(scheme.name.name.clone(), index).is_some() {
            errors.push(Diagnostic::new(
                "E102",
                "DUPLICATE_SCHEME",
                format!("duplicate scheme name \"{}\".", scheme.name.name),
                scheme.name.position,
                scheme.name.name.len(),
            ));
        }
    }
    for scheme in &program.schemes {
        let mut names = HashSet::new();
        for declaration in scheme
            .inputs
            .iter()
            .chain(&scheme.outputs)
            .chain(&scheme.locals)
        {
            if !names.insert(declaration.name.name.as_str()) {
                errors.push(Diagnostic::new(
                    "E102",
                    "DUPLICATE_SIGNAL",
                    format!(
                        "signal \"{}\" is declared more than once in scheme \"{}\".",
                        declaration.name.name, scheme.name.name
                    ),
                    declaration.name.position,
                    declaration.name.name.len(),
                ));
            }
            if declaration
                .range
                .is_some_and(|range| range.width() > MAX_BITS_PER_SIGNAL)
            {
                errors.push(Diagnostic::new(
                    "E118",
                    "LIMIT",
                    format!(
                        "signal \"{}\" is wider than the {MAX_BITS_PER_SIGNAL} bit resource limit.",
                        declaration.name.name
                    ),
                    declaration.name.position,
                    declaration.name.name.len(),
                ));
            }
        }
    }
    if !errors.is_empty() {
        return Err(errors);
    }
    let mut state = vec![0u8; program.schemes.len()];
    let mut stack = Vec::new();
    fn visit(
        index: usize,
        program: &Program,
        indexes: &HashMap<String, usize>,
        state: &mut [u8],
        stack: &mut Vec<usize>,
        errors: &mut Vec<Diagnostic>,
    ) {
        if state[index] == 2 {
            return;
        }
        if state[index] == 1 {
            let start = stack.iter().position(|item| *item == index).unwrap_or(0);
            let mut names: Vec<_> = stack[start..]
                .iter()
                .map(|item| program.schemes[*item].name.name.as_str())
                .collect();
            names.push(&program.schemes[index].name.name);
            errors.push(Diagnostic::new(
                "E109",
                "RECURSION",
                format!(
                    "recursive scheme usage is not allowed. Cycle: {}.",
                    names.join(" -> ")
                ),
                program.schemes[index].name.position,
                program.schemes[index].name.name.len(),
            ));
            return;
        }
        state[index] = 1;
        stack.push(index);
        for statement in &program.schemes[index].statements {
            if let Some(&next) = indexes.get(&statement.callee.name) {
                visit(next, program, indexes, state, stack, errors);
            }
        }
        stack.pop();
        state[index] = 2;
    }
    for index in 0..program.schemes.len() {
        visit(
            index,
            program,
            &indexes,
            &mut state,
            &mut stack,
            &mut errors,
        );
    }
    if errors.is_empty() {
        Ok(indexes)
    } else {
        Err(errors)
    }
}

struct Builder<'a> {
    program: &'a Program,
    indexes: &'a HashMap<String, usize>,
    nets: Vec<Net>,
    operations: Vec<Op>,
    errors: Vec<Diagnostic>,
    serial: usize,
}
impl<'a> Builder<'a> {
    fn new(program: &'a Program, indexes: &'a HashMap<String, usize>) -> Self {
        Self {
            program,
            indexes,
            nets: Vec::new(),
            operations: Vec::new(),
            errors: Vec::new(),
            serial: 0,
        }
    }
    fn net(&mut self, label: String, role: NetRole) -> usize {
        if self.nets.len() >= MAX_NETS {
            self.errors.push(Diagnostic::new(
                "E118",
                "LIMIT",
                format!("circuit exceeds the {MAX_NETS} net resource limit."),
                Position { line: 1, column: 1 },
                1,
            ));
            return 0;
        }
        let id = self.nets.len();
        self.nets.push(Net {
            label,
            role,
            read: false,
            driver: None,
        });
        id
    }
    fn internal(&mut self) -> usize {
        self.serial += 1;
        self.net(format!("$generated{}", self.serial), NetRole::Internal)
    }
    fn start_scope(
        &mut self,
        scheme: &Scheme,
        inputs: &HashMap<String, Vec<usize>>,
        outputs: &HashMap<String, Vec<usize>>,
        root: bool,
    ) -> Scope {
        let mut signals = HashMap::new();
        for declaration in scheme
            .inputs
            .iter()
            .chain(&scheme.outputs)
            .chain(&scheme.locals)
        {
            let supplied = inputs
                .get(&declaration.name.name)
                .or_else(|| outputs.get(&declaration.name.name));
            let width = declaration.range.map_or(1, Range::width);
            let bits = if let Some(bits) = supplied {
                bits.clone()
            } else {
                let role = if scheme
                    .inputs
                    .iter()
                    .any(|item| item.name.name == declaration.name.name)
                {
                    NetRole::Input
                } else if scheme
                    .outputs
                    .iter()
                    .any(|item| item.name.name == declaration.name.name)
                {
                    NetRole::Output
                } else {
                    NetRole::Local
                };
                let prefix = if root {
                    scheme.name.name.clone()
                } else {
                    format!("{}#{}", scheme.name.name, self.serial)
                };
                bit_labels(declaration)
                    .into_iter()
                    .map(|label| self.net(format!("{prefix}.{label}"), role))
                    .collect()
            };
            if bits.len() == width {
                signals.insert(
                    declaration.name.name.clone(),
                    DeclBits {
                        range: declaration.range,
                        bits,
                    },
                );
            }
        }
        Scope { signals }
    }
    fn resolve(&mut self, scope: &Scope, reference: &SignalRef, read: bool) -> Option<Value> {
        let Some(declaration) = scope.signals.get(&reference.name) else {
            self.errors.push(Diagnostic::new(
                "E105",
                "UNDECLARED_SIGNAL",
                format!("signal \"{}\" is not declared.", reference.name),
                reference.position,
                reference.name.len(),
            ));
            return None;
        };
        let (kind, bits) = match (&declaration.range, &reference.select) {
            (None, None) => (ValueKind::Scalar, declaration.bits.clone()),
            (None, Some(_)) => {
                self.errors.push(Diagnostic::new(
                    "E001",
                    "SCALAR_SELECT",
                    format!(
                        "scalar signal \"{}\" cannot be indexed or sliced.",
                        reference.name
                    ),
                    reference.position,
                    reference.name.len(),
                ));
                return None;
            }
            (Some(_), None) => (ValueKind::Vector, declaration.bits.clone()),
            (Some(range), Some(select)) => {
                if select.high > range.high
                    || select.high < range.low
                    || select
                        .low
                        .is_some_and(|low| low > select.high || low < range.low)
                {
                    self.errors.push(Diagnostic::new(
                        "E001",
                        "BOUNDS",
                        format!(
                            "select on \"{}\" is outside its declared range [{}:{}].",
                            reference.name, range.high, range.low
                        ),
                        select.position,
                        1,
                    ));
                    return None;
                }
                match select.low {
                    None => {
                        let offset = (range.high - select.high) as usize;
                        (ValueKind::Scalar, vec![declaration.bits[offset]])
                    }
                    Some(low) => {
                        let start = (range.high - select.high) as usize;
                        let end = (range.high - low) as usize;
                        (ValueKind::Vector, declaration.bits[start..=end].to_vec())
                    }
                }
            }
        };
        if read {
            for &bit in &bits {
                self.nets[bit].read = true;
            }
        }
        Some(Value {
            kind,
            bits,
            reference: reference.clone(),
        })
    }
    fn instantiate(
        &mut self,
        index: usize,
        inputs: &HashMap<String, Vec<usize>>,
        outputs: &HashMap<String, Vec<usize>>,
        root: bool,
    ) -> Option<Scope> {
        let scheme = &self.program.schemes[index];
        self.serial += 1;
        let scope = self.start_scope(scheme, inputs, outputs, root);
        for statement in &scheme.statements {
            self.lower_statement(&scope, statement);
        }
        Some(scope)
    }
    fn lower_statement(&mut self, scope: &Scope, statement: &Statement) {
        let inputs: Vec<_> = statement
            .inputs
            .iter()
            .filter_map(|reference| self.resolve(scope, reference, true))
            .collect();
        let outputs: Vec<_> = statement
            .outputs
            .iter()
            .filter_map(|reference| self.resolve(scope, reference, false))
            .collect();
        if inputs.len() != statement.inputs.len() || outputs.len() != statement.outputs.len() {
            return;
        }
        if matches!(statement.callee.name.as_str(), "&" | "|") {
            self.lower_reduction(statement, &inputs, &outputs);
            return;
        }
        let target = if let Some(arity) = builtin_arity(&statement.callee.name) {
            Target::Builtin(arity)
        } else if let Some(&index) = self.indexes.get(&statement.callee.name) {
            Target::Scheme(index)
        } else {
            let mut diagnostic = Diagnostic::new(
                "E103",
                "UNKNOWN_BLOCK",
                format!("unknown scheme \"{}\".", statement.callee.name),
                statement.callee.position,
                statement.callee.name.len(),
            );
            if let Some(hint) = closest(&statement.callee.name, self.indexes) {
                diagnostic = diagnostic.hint(format!("did you mean \"{hint}\"?"));
            }
            self.errors.push(diagnostic);
            return;
        };
        if statement.each {
            self.lower_each(statement, target, inputs, outputs);
        } else {
            self.lower_normal(statement, target, inputs, outputs);
        }
    }
    fn check_arity(
        &mut self,
        statement: &Statement,
        got_inputs: usize,
        got_outputs: usize,
        expected_inputs: usize,
        expected_outputs: usize,
    ) -> bool {
        let mut ok = true;
        if got_inputs != expected_inputs {
            self.errors.push(Diagnostic::new(
                "E104",
                "ARITY",
                format!(
                    "scheme \"{}\" expects {expected_inputs} input(s), got {got_inputs}.",
                    statement.callee.name
                ),
                statement.callee.position,
                statement.callee.name.len(),
            ));
            ok = false;
        }
        if got_outputs != expected_outputs {
            self.errors.push(Diagnostic::new(
                "E104",
                "ARITY",
                format!(
                    "scheme \"{}\" expects {expected_outputs} output(s), got {got_outputs}.",
                    statement.callee.name
                ),
                statement.callee.position,
                statement.callee.name.len(),
            ));
            ok = false;
        }
        ok
    }
    fn lower_normal(
        &mut self,
        statement: &Statement,
        target: Target,
        inputs: Vec<Value>,
        outputs: Vec<Value>,
    ) {
        let (formal_inputs, formal_outputs) = self.formals(target);
        if !self.check_arity(
            statement,
            inputs.len(),
            outputs.len(),
            formal_inputs.len(),
            formal_outputs.len(),
        ) || !self.check_ports(&inputs, &formal_inputs)
            || !self.check_ports(&outputs, &formal_outputs)
        {
            return;
        }
        match target {
            Target::Builtin(_) => self.push_builtin(&statement.callee, &inputs, &outputs),
            Target::Scheme(index) => {
                let input_map = formal_inputs
                    .iter()
                    .zip(&inputs)
                    .map(|(formal, actual)| (formal.name.name.clone(), actual.bits.clone()))
                    .collect();
                let output_map = formal_outputs
                    .iter()
                    .zip(&outputs)
                    .map(|(formal, actual)| (formal.name.name.clone(), actual.bits.clone()))
                    .collect();
                self.instantiate(index, &input_map, &output_map, false);
            }
        }
    }
    fn lower_each(
        &mut self,
        statement: &Statement,
        target: Target,
        inputs: Vec<Value>,
        outputs: Vec<Value>,
    ) {
        let (formal_inputs, formal_outputs) = self.formals(target);
        if !self.check_arity(
            statement,
            inputs.len(),
            outputs.len(),
            formal_inputs.len(),
            formal_outputs.len(),
        ) {
            return;
        }
        if formal_inputs
            .iter()
            .chain(&formal_outputs)
            .any(|item| item.range.is_some())
        {
            self.errors.push(Diagnostic::new("E001", "EACH_BLOCK", format!("each can only call a block with scalar formal ports, but \"{}\" has a vector port.", statement.callee.name), statement.callee.position, statement.callee.name.len()));
            return;
        }
        let mut width = None;
        for value in inputs.iter().chain(&outputs) {
            if value.kind == ValueKind::Vector {
                if let Some(previous) = width {
                    if previous != value.bits.len() {
                        self.errors.push(Diagnostic::new("E001", "EACH_WIDTH", format!("each vector arguments must have the same width; got {previous} and {}.", value.bits.len()), value.reference.position, value.reference.name.len()));
                        return;
                    }
                } else {
                    width = Some(value.bits.len());
                }
            }
        }
        let Some(width) = width else {
            self.errors.push(Diagnostic::new(
                "E001",
                "EACH_WIDTH",
                "each needs at least one vector argument.",
                statement.callee.position,
                statement.callee.name.len(),
            ));
            return;
        };
        if outputs.iter().any(|value| value.kind != ValueKind::Vector) {
            self.errors.push(Diagnostic::new(
                "E001",
                "EACH_OUTPUT",
                "every each output must be a vector or slice, including width one.",
                statement.callee.position,
                statement.callee.name.len(),
            ));
            return;
        }
        for lane in 0..width {
            let lane_inputs: Vec<_> = inputs
                .iter()
                .map(|value| Value {
                    kind: ValueKind::Scalar,
                    bits: vec![if value.kind == ValueKind::Vector {
                        value.bits[lane]
                    } else {
                        value.bits[0]
                    }],
                    reference: value.reference.clone(),
                })
                .collect();
            let lane_outputs: Vec<_> = outputs
                .iter()
                .map(|value| Value {
                    kind: ValueKind::Scalar,
                    bits: vec![value.bits[lane]],
                    reference: value.reference.clone(),
                })
                .collect();
            match target {
                Target::Builtin(_) => {
                    self.push_builtin(&statement.callee, &lane_inputs, &lane_outputs)
                }
                Target::Scheme(index) => {
                    let input_map = formal_inputs
                        .iter()
                        .zip(&lane_inputs)
                        .map(|(formal, actual)| (formal.name.name.clone(), actual.bits.clone()))
                        .collect();
                    let output_map = formal_outputs
                        .iter()
                        .zip(&lane_outputs)
                        .map(|(formal, actual)| (formal.name.name.clone(), actual.bits.clone()))
                        .collect();
                    self.instantiate(index, &input_map, &output_map, false);
                }
            }
        }
    }
    fn lower_reduction(&mut self, statement: &Statement, inputs: &[Value], outputs: &[Value]) {
        if statement.each {
            self.errors.push(Diagnostic::new(
                "E001",
                "EACH_BLOCK",
                "each cannot target a reduction.",
                statement.callee.position,
                1,
            ));
            return;
        }
        if !self.check_arity(statement, inputs.len(), outputs.len(), 1, 1) {
            return;
        }
        if inputs[0].kind != ValueKind::Vector {
            self.errors.push(Diagnostic::new(
                "E001",
                "PORT_KIND",
                format!(
                    "reduction \"{}\" expects one Vector input, got Scalar.",
                    statement.callee.name
                ),
                inputs[0].reference.position,
                inputs[0].reference.name.len(),
            ));
            return;
        }
        if outputs[0].kind != ValueKind::Scalar {
            self.errors.push(Diagnostic::new(
                "E001",
                "PORT_KIND",
                format!(
                    "reduction \"{}\" produces one Scalar output, got Vector.",
                    statement.callee.name
                ),
                outputs[0].reference.position,
                outputs[0].reference.name.len(),
            ));
            return;
        }
        self.reduce_into(
            if statement.callee.name == "&" {
                OpKind::And
            } else {
                OpKind::Or
            },
            &inputs[0].bits,
            outputs[0].bits[0],
            &statement.callee,
        );
    }
    fn reduce_into(&mut self, kind: OpKind, bits: &[usize], output: usize, source: &SignalRef) {
        if bits.len() == 1 {
            self.push_op(OpKind::Wire, vec![bits[0]], output, source);
            return;
        }
        let split = bits.len() / 2;
        let left = if split == 1 {
            bits[0]
        } else {
            let net = self.internal();
            self.reduce_into(kind, &bits[..split], net, source);
            net
        };
        let right = if bits.len() - split == 1 {
            bits[split]
        } else {
            let net = self.internal();
            self.reduce_into(kind, &bits[split..], net, source);
            net
        };
        self.push_op(kind, vec![left, right], output, source);
    }
    fn formals(&self, target: Target) -> (Vec<SignalDecl>, Vec<SignalDecl>) {
        match target {
            Target::Builtin((inputs, outputs)) => {
                (scalar_formals(inputs, "in"), scalar_formals(outputs, "out"))
            }
            Target::Scheme(index) => (
                self.program.schemes[index].inputs.clone(),
                self.program.schemes[index].outputs.clone(),
            ),
        }
    }
    fn check_ports(&mut self, actuals: &[Value], formals: &[SignalDecl]) -> bool {
        let mut ok = true;
        for (actual, formal) in actuals.iter().zip(formals) {
            let expected_kind = if formal.range.is_some() {
                ValueKind::Vector
            } else {
                ValueKind::Scalar
            };
            let expected_width = formal.range.map_or(1, Range::width);
            if actual.kind != expected_kind {
                self.errors.push(Diagnostic::new(
                    "E001",
                    "PORT_KIND",
                    format!(
                        "port \"{}\" expects {:?}, got {:?}.",
                        formal.name.name, expected_kind, actual.kind
                    ),
                    actual.reference.position,
                    actual.reference.name.len(),
                ));
                ok = false;
            } else if actual.bits.len() != expected_width {
                self.errors.push(Diagnostic::new(
                    "E001",
                    "PORT_WIDTH",
                    format!(
                        "port \"{}\" expects width {expected_width}, got width {}.",
                        formal.name.name,
                        actual.bits.len()
                    ),
                    actual.reference.position,
                    actual.reference.name.len(),
                ));
                ok = false;
            }
        }
        ok
    }
    fn push_builtin(&mut self, callee: &SignalRef, inputs: &[Value], outputs: &[Value]) {
        let kind = match callee.name.as_str() {
            "zero" => OpKind::Zero,
            "one" => OpKind::One,
            "wire" => OpKind::Wire,
            "not" => OpKind::Not,
            "and" => OpKind::And,
            "or" => OpKind::Or,
            _ => return,
        };
        self.push_op(
            kind,
            inputs.iter().map(|value| value.bits[0]).collect(),
            outputs[0].bits[0],
            callee,
        );
    }
    fn push_op(&mut self, kind: OpKind, inputs: Vec<usize>, output: usize, source: &SignalRef) {
        if self.operations.len() >= MAX_OPERATIONS {
            self.errors.push(Diagnostic::new(
                "E118",
                "LIMIT",
                format!("circuit exceeds the {MAX_OPERATIONS} operation resource limit."),
                source.position,
                source.name.len(),
            ));
            return;
        }
        if self.nets[output].role == NetRole::Input {
            self.errors.push(Diagnostic::new(
                "E001",
                "WRITE_INPUT",
                format!("input bit \"{}\" is read-only.", self.nets[output].label),
                source.position,
                source.name.len(),
            ));
            return;
        }
        if self.nets[output].driver.is_some() {
            self.errors.push(Diagnostic::new(
                "E106",
                "MULTIPLE_DRIVER",
                format!(
                    "signal bit \"{}\" can only be written once.",
                    self.nets[output].label
                ),
                source.position,
                source.name.len(),
            ));
            return;
        }
        let index = self.operations.len();
        self.operations.push(Op { kind, inputs });
        self.nets[output].driver = Some(index);
    }
    fn finish_validation(&mut self) {
        for net in &self.nets {
            if net.role == NetRole::Output && net.driver.is_none() {
                self.errors.push(Diagnostic::new(
                    "E107",
                    "UNDRIVEN",
                    format!("output bit \"{}\" has no driver.", net.label),
                    Position { line: 1, column: 1 },
                    1,
                ));
            }
            if net.role == NetRole::Local && net.read && net.driver.is_none() {
                self.errors.push(Diagnostic::new(
                    "E107",
                    "UNDRIVEN",
                    format!("local bit \"{}\" is read but has no driver.", net.label),
                    Position { line: 1, column: 1 },
                    1,
                ));
            }
        }
        let mut state = vec![0u8; self.nets.len()];
        let mut stack = Vec::new();
        for net in 0..self.nets.len() {
            self.visit_net(net, &mut state, &mut stack);
        }
    }
    fn visit_net(&mut self, net: usize, state: &mut [u8], stack: &mut Vec<usize>) {
        if state[net] == 2 {
            return;
        }
        if state[net] == 1 {
            let start = stack.iter().position(|item| *item == net).unwrap_or(0);
            let mut labels: Vec<_> = stack[start..]
                .iter()
                .map(|item| self.nets[*item].label.as_str())
                .collect();
            labels.push(&self.nets[net].label);
            self.errors.push(Diagnostic::new(
                "E108",
                "COMBINATIONAL_CYCLE",
                format!(
                    "signal graph must be acyclic. Cycle: {}.",
                    labels.join(" -> ")
                ),
                Position { line: 1, column: 1 },
                1,
            ));
            return;
        }
        state[net] = 1;
        stack.push(net);
        if let Some(driver) = self.nets[net].driver {
            for input in self.operations[driver].inputs.clone() {
                self.visit_net(input, state, stack);
            }
        }
        stack.pop();
        state[net] = 2;
    }
}
#[derive(Clone, Copy)]
enum Target {
    Builtin((usize, usize)),
    Scheme(usize),
}
fn scalar_formals(count: usize, prefix: &str) -> Vec<SignalDecl> {
    (0..count)
        .map(|index| SignalDecl {
            name: SignalRef {
                name: format!("{prefix}{index}"),
                select: None,
                position: Position { line: 1, column: 1 },
            },
            range: None,
        })
        .collect()
}
fn bit_labels(declaration: &SignalDecl) -> Vec<String> {
    match declaration.range {
        None => vec![declaration.name.name.clone()],
        Some(range) => (range.low..=range.high)
            .rev()
            .map(|index| format!("{}[{index}]", declaration.name.name))
            .collect(),
    }
}
fn flatten_labels(declarations: &[SignalDecl]) -> Vec<String> {
    declarations.iter().flat_map(bit_labels).collect()
}
fn flatten_ports(declarations: &[SignalDecl], scope: &Scope) -> Vec<usize> {
    declarations
        .iter()
        .flat_map(|declaration| scope.signals[&declaration.name.name].bits.clone())
        .collect()
}
fn closest<'a>(name: &str, indexes: &'a HashMap<String, usize>) -> Option<&'a str> {
    let mut names: Vec<_> = SCALAR_BUILTINS
        .iter()
        .map(|item| item.0)
        .chain(indexes.keys().map(String::as_str))
        .collect();
    names.sort_unstable();
    names
        .into_iter()
        .min_by_key(|candidate| distance(name, candidate))
        .filter(|candidate| distance(name, candidate) <= 2)
}
fn distance(left: &str, right: &str) -> usize {
    let right: Vec<_> = right.chars().collect();
    let mut row: Vec<usize> = (0..=right.len()).collect();
    for (i, a) in left.chars().enumerate() {
        let mut next = vec![i + 1];
        for (j, b) in right.iter().enumerate() {
            next.push(
                (row[j] + usize::from(a != *b))
                    .min(next[j] + 1)
                    .min(row[j + 1] + 1),
            );
        }
        row = next;
    }
    row[right.len()]
}

#[cfg(test)]
mod vector_tests {
    use super::*;
    #[test]
    fn vectors_lower_to_bits_and_keep_order() {
        let program =
            compile("scheme ([3:0]x) main (any all): (x) | (any) (x) & (all) end").unwrap();
        assert_eq!(program.input_labels(), ["x[3]", "x[2]", "x[1]", "x[0]"]);
        assert_eq!(program.evaluate(&[1, 0, 0, 0]), vec![1, 0]);
        assert_eq!(program.primitive_gate_count(), 6);
        assert_eq!(program.output_depth(), 2);
    }
    #[test]
    fn each_allows_cross_lane_chains() {
        let program =
            compile("scheme(seed)m([3:0]y):(seed)wire(y[3]) each(y[3:1])not(y[2:0])end").unwrap();
        assert_eq!(program.evaluate(&[1]), vec![1, 0, 1, 0]);
        assert_eq!(program.output_depth(), 3);
    }
}

#[cfg(test)]
mod tests {
    //! These tests cover Schemio parsing, validation, and evaluation rules.
    //! Edit them when the language behavior changes.
    //! Copy these focused cases when you add another language rule.

    use super::{compile, format_program_diagnostic, parse_input_row};

    #[test]
    fn evaluates_builtins_and_multiple_outputs() {
        let source = "scheme (a b) main (left right):\n (a b) and (left)\n (a b) or (right)\nend\n";
        let compiled = compile(source).expect("program must compile");
        assert_eq!(compiled.evaluate(&[1, 0]), vec![0, 1]);
        assert_eq!(compiled.output_count(), 2);

        let constants =
            compile("scheme () main (left right):\n () zero (left)\n () one (right)\nend\n")
                .expect("constants compile");
        assert_eq!(constants.evaluate(&[]), vec![0, 1]);
        let inverted =
            compile("scheme (a) main (out):\n (a) not (out)\nend\n").expect("not compiles");
        assert_eq!(inverted.evaluate(&[0]), vec![1]);
        let identity =
            compile("scheme (a) main (out):\n (a) wire (out)\nend\n").expect("wire compiles");
        assert_eq!(identity.evaluate(&[0]), vec![0]);
        assert_eq!(identity.evaluate(&[1]), vec![1]);
    }

    #[test]
    fn uses_the_first_scheme_as_main() {
        let source = "scheme (x y) main (answer):\n (x y) xor2 (answer)\nend\nscheme (a b) xor2 (out):\n local both any not_both\n (a b) and (both)\n (a b) or (any)\n (both) not (not_both)\n (any not_both) and (out)\nend\n";
        let compiled = compile(source).expect("program must compile");
        assert_eq!(compiled.main_name(), "main");
        assert_eq!(compiled.evaluate(&[1, 0]), vec![1]);
    }

    #[test]
    fn accepts_comments_and_a_unix_shebang() {
        let source = "#! /opt/ejudge/schemio\n# Negate a single input.\nscheme (a) main (out): # the main scheme\n (a) not (out) # invert it\nend # done\n";
        let compiled = compile(source).expect("a commented program must compile");
        assert_eq!(compiled.evaluate(&[0]), vec![1]);
    }

    #[test]
    fn reports_validation_rules() {
        let reserved_name = compile("scheme (a) and (out):\n (a) not (out)\nend\n").unwrap_err();
        assert!(reserved_name.iter().any(|item| item.code == "E101"));

        let duplicate_scheme = compile(
            "scheme (a) same (out):\n (a) not (out)\nend\nscheme (a) same (out):\n (a) not (out)\nend\n",
        )
        .unwrap_err();
        assert!(duplicate_scheme.iter().any(|item| item.code == "E102"));

        let duplicate_declaration =
            compile("scheme (a a) main (out):\n (a) not (out)\nend\n").unwrap_err();
        assert!(duplicate_declaration.iter().any(|item| item.code == "E102"));

        let arity = compile("scheme (a) main (out):\n (a) and (out)\nend\n").unwrap_err();
        assert!(arity.iter().any(|item| item.code == "E104"));

        let wire_arity = compile("scheme (a b) main (out):\n (a b) wire (out)\nend\n").unwrap_err();
        assert!(wire_arity.iter().any(|item| item.code == "E104"));

        let undeclared =
            compile("scheme (a) main (out):\n (missing) not (out)\nend\n").unwrap_err();
        assert!(undeclared.iter().any(|item| item.code == "E105"));

        let duplicate_write = compile(
            "scheme (a b) main (out):\n local temp\n (a b) and (temp)\n (a b) or (temp)\nend\n",
        )
        .unwrap_err();
        assert!(duplicate_write.iter().any(|item| item.code == "E106"));

        let missing_local =
            compile("scheme (a) main (out):\n local temp\n (temp) not (out)\nend\n").unwrap_err();
        assert!(missing_local.iter().any(|item| item.code == "E107"));

        let cycle = compile("scheme (a) main (out):\n local left right\n (a right) and (left)\n (left) not (right)\n (left) not (out)\nend\n").unwrap_err();
        assert!(cycle.iter().any(|item| item.code == "E108"));

        let recursion = compile("scheme (a) left (out):\n (a) right (out)\nend\nscheme (a) right (out):\n (a) left (out)\nend\n").unwrap_err();
        assert!(recursion.iter().any(|item| item.code == "E109"));
    }

    #[test]
    fn suggests_a_nearby_scheme_name_and_formats_context() {
        let source = "scheme (a b) main (out):\n (a b) an (out)\nend\n";
        let diagnostics = compile(source).unwrap_err();
        let diagnostic = diagnostics
            .iter()
            .find(|item| item.code == "E103")
            .expect("unknown scheme error");
        assert_eq!(diagnostic.hint.as_deref(), Some("did you mean \"and\"?"));
        let rendered = format_program_diagnostic(source, diagnostic);
        assert!(rendered.contains("2:8: error[E103]"));
        assert!(rendered.contains("help: did you mean \"and\"?"));
    }

    #[test]
    fn validates_input_rows() {
        assert_eq!(
            parse_input_row(" 1  0 ", 4, 2).expect("valid row"),
            vec![1, 0]
        );
        assert!(parse_input_row("1 2", 4, 2).unwrap_err().contains("bit 2"));
        assert!(
            parse_input_row("1", 4, 2)
                .unwrap_err()
                .contains("expected 2 bit(s), got 1")
        );
    }
}
