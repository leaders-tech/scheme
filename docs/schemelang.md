# Schemio: спецификация синтаксиса учебного языка

This document now describes **vectors-v1**, the current language implemented by
the Rust interpreter and the browser playground. The original scalar examples
below remain valid and are kept as scalar-compatible historical examples.

## Vectors-v1: the short guide

Schemio is a combinational circuit language. A statement connects component
ports; it is not an assignment and source order does not create time steps.
There are no DFFs, clocks, memory, arithmetic expressions, dynamic indexes,
concatenation, parameters, or general loops.

`[high:low]name` declares a fixed, descending vector of individual wires. It is
not a number or memory. `[5:2]x` means `x[5] x[4] x[3] x[2]`; a whole vector
and its full slice are the same port value. An index is a Scalar, while a slice
is a Vector even when its width is one.

```scheme
scheme ([3:0]x) copy4 ([3:0]y):
 each (x) wire (y)
end
```

Ranges are nonnegative decimal values, inclusive, fixed, and descending. The
canonical spelling is `[3:0]x` and `x[2:0]`, though whitespace inside a range is
accepted. Names such as `x3` and `x[3]` are unrelated. Numeric-only names still
work: `1` outside brackets is a wire name, not a constant. Exact keywords are
`scheme`, `local`, `end`, and `each`; an old signal named `each` must be renamed.

### Four important distinctions

1. A vector is a bundle of wires, not a stored number.
2. `x[2]` selects one Scalar; `x[2:2]` is a one-bit Vector.
3. A normal call connects matching ports once. `each` repeats a **scalar-port**
   block once per vector position. A helper with vector ports is called normally.
4. `and` and `or` are two-scalar-bit gates. Callable `&` and `|` reduce one
   Vector to one Scalar using a balanced tree of scalar gates.

Normal calls require exactly one actual per formal and exact kind/width matches;
there is no implicit packing, unpacking, extension, truncation, or scalar-to-vector
conversion. Different numeric ranges connect high-to-low by position.

```scheme
scheme ([7:4]a) main ([3:0]y):
 (a) invert4 (y)
end

scheme ([3:0]x) invert4 ([3:0]y):
 each (x) not (y)
end
```

`each` takes a scalar-port callee. Every output actual must be a vector or slice;
all vector actuals, including output-only ones, have one common width. Scalar
inputs are broadcast, but a one-bit Vector is not a broadcast Scalar.

```scheme
scheme (sign) fill ([3:0]zeros [1:0]signs):
 each () zero (zeros)
 each (sign) wire (signs)
end
```

Use `&` and `|` only as callable names. Each accepts one positive-width Vector
input and one Scalar output. A width-one reduction is still Vector-to-Scalar.
The implementation splits a reduction into a left prefix of `floor(n/2)` bits
and a right suffix recursively, then combines them. Thus it has `n-1` scalar
gates and depth `ceil(log2 n)`.

```scheme
scheme ([3:0]x) status (any all):
 (x) | (any)
 (x) & (all)
end
```

Packing is an ordinary helper, not syntax:

```scheme
scheme (x3 x2 x1 x0) pack4 ([3:0]x):
 (x3) wire (x[3])
 (x2) wire (x[2])
 (x1) wire (x[1])
 (x0) wire (x[0])
end
```

Drivers and cycles are checked per scalar bit after elaboration. Disjoint output
slices are legal; overlapping slices are not. Cross-lane wiring may be acyclic:

```scheme
scheme (seed) chain ([3:0]y):
 (seed) wire (y[3])
 each (y[3:1]) not (y[2:0])
end
```

The flat CLI protocol is unchanged. Ports appear in declaration order and a
vector contributes high-to-low columns: `([3:0]a [3:0]b sub)` is nine input bits.
The browser shows the same labels and keeps one keyboard-accessible control per
bit. See [schemio-vectors.ebnf](schemio-vectors.ebnf) for the complete grammar.

---

Этот документ также сохраняет исходное описание **скалярного** подмножества по материалам `docs/prog_57_ocr.pdf` и примерам `docs/*.SCH`.

## 1. Назначение языка

Schemio использует ключевое слово `scheme` для описания логических схем из:

- входных сигналов;
- выходных сигналов;
- локальных промежуточных сигналов;
- вызовов встроенных элементов и ранее объявленных схем.

Каждая схема похожа на именованный блок с набором входов, выходов и списком соединений между ними.

## 2. Общая структура файла

Файл `.SCH` содержит одну или несколько схем, записанных подряд.

Пример:

```scheme
scheme (x1 x2 x3) or3 (out):
 local z
 (x1 x2) or (z)
 (z x3) or (out)
end

scheme (x1 x2 x3 x4) or4 (out):
 local z
 (x1 x2 x3) or3 (z)
 (z x4) or (out)
end
```

Из примеров видно:

- схема начинается словом `scheme`;
- заканчивается словом `end`;
- в одном файле можно объявлять несколько схем;
- схему можно вызывать из следующей схемы в этом же файле.

### 2.1. Главная схема файла

Если файл содержит несколько описаний `scheme`, то:

- основной схемой файла считается первая описанная схема;
- все следующие схемы считаются вспомогательными;
- входы файла совпадают со входами первой схемы;
- выходы файла совпадают с выходами первой схемы.

Это значит, что внешний интерфейс `.SCH`-файла определяется первой схемой в файле. Главная схема может вызывать вспомогательные схемы, описанные ниже неё.

### 2.2. Комментарии

Символ `#` начинает комментарий. Всё от него до конца текущей строки
игнорируется. Комментарий можно поставить на отдельной строке или после
описания схемы, оператора либо `end`.

```scheme
# Инвертировать вход.
scheme (a) invert (out): # главная схема
 (a) not (out) # единственный оператор
end # конец схемы
```

Строка, начинающаяся с `#!`, тоже является комментарием. Поэтому файлы,
которым Ejudge добавил строку `#! /opt/ejudge/schemio`, остаются корректными
программами Schemio.

Пример:

```scheme
scheme (x1 x2 x3 x4) or4 (out):
 local z
 (x1 x2 x3) or3 (z)
 (z x4) or (out)
end

scheme (x1 x2 x3) or3 (out):
 local z
 (x1 x2) or (z)
 (z x3) or (out)
end
```

В этом примере:

- `or4` является основной схемой файла;
- `or3` является вспомогательной схемой;
- входами файла считаются `x1 x2 x3 x4`;
- выходом файла считается `out`.

## 3. Объявление схемы

### 3.1. Каноническая форма

```scheme
scheme (<список_входов>) <имя_схемы> (<список_выходов>):
 local <список_локальных_имен>
 <оператор>
 <оператор>
 ...
end
```

### 3.2. Минимальная форма

`local` не обязателен. Если локальных сигналов нет, после заголовка сразу идут операторы:

```scheme
scheme (x1 x2) sort2 (out1 out2):
 (x1 x2) or (out2)
 (x1 x2) and (out1)
end
```

### 3.3. Заголовок схемы

Заголовок состоит из четырёх частей:

1. ключевое слово `scheme`;
2. список входов в круглых скобках;
3. имя схемы;
4. список выходов в круглых скобках, после которого стоит `:`.

Примеры:

```scheme
scheme (x1 x2) mod2 (out):
scheme (x1 x2 x3 x4) diff (out):
scheme (x1 x2 x3 x4 y1 y2 y3 y4) add4 (z z1 z2 z3 z4):
scheme (in1 in2 in3) if (out):
```

## 4. Идентификаторы

### 4.1. Что может быть идентификатором

По примерам идентификатором может быть:

- имя схемы;
- имя входа;
- имя выхода;
- имя локального сигнала.

Наблюдаемые формы идентификаторов:

- буквы и цифры: `x1`, `out4`, `cmp2`;
- символ подчёркивания: `and_4`, `or_3`, `_program`, `loc1_0_0`;
- несколько слов и цифр подряд: `shift_right`, `multiple3`, `umnozhenie4`;
- даже чисто числовые имена локальных сигналов: `1`, `2`, `3`, ..., `10`.

Пример с числовыми именами:

```scheme
scheme (a1 a2 a3 a4 a5 a6 a7 a8 b1 b2 b3 b4 b5 b6 b7 b8) slozhenie8
       (c1 c2 c3 c4 c5 c6 c7 c8):
       local 1 2 3 4 5 6 7 8 9 10
       ...
end
```

### 4.2. Практический вывод

По этим материалам безопасно считать, что идентификатор:

- может состоять из латинских букв, цифр и `_`;
- может начинаться с буквы, `_` или цифры;
- не берётся в кавычки.

### 4.3. Ключевые слова

Надёжно подтверждены такие служебные слова языка:

- `scheme`
- `local`
- `end`

Имена вроде `if`, `and`, `or`, `not`, `wire`, `zero` в языке используются как имена схем или встроенных примитивов, а не как отдельный синтаксис выражений.

## 5. Списки входов и выходов

### 5.1. Обычный список

Список имён всегда заключается в круглые скобки.

Примеры:

```scheme
(x1 x2)
(out)
(out1 out2 out3)
(x1 x2 x3 x4 y1 y2 y3 y4)
```

Элементы списка разделяются пробелами. Запятые не используются.

### 5.2. Пустой список

Пустой список допустим.

Пример:

```scheme
() zero (n)
```

Это значит, что схема `zero` вызывается без входов.

Аналогично может вызываться схема `one`:

```scheme
() one (flag)
```

## 6. Раздел `local`

### 6.1. Назначение

`local` объявляет локальные промежуточные сигналы схемы.

Пример:

```scheme
local z1 z2 z3
```

### 6.2. Форма записи

После слова `local` идёт один или несколько идентификаторов.

Список можно переносить на следующие строки:

```scheme
local a1 a2 a3 a4 a5 a6 a7 a8
      b1 b2 b3 b4 b5 b6 b7 b8
      c1 c2 c3 c4 c5 c6 c7 c8
```

### 6.3. Чего в примерах нет

В примерах нет:

- запятых;
- точки с запятой;
- отдельного закрывающего слова для `local`.

`local` просто занимает одну логическую секцию внутри схемы.

## 7. Оператор вызова схемы

### 7.1. Главная форма оператора

Единственный явно наблюдаемый тип оператора в теле схемы:

```scheme
(<входы>) <имя_схемы> (<выходы>)
```

Примеры:

```scheme
(x1 x2) or (z)
(z x3) or (out)
(x1 x2) mod2 (z)
(x1 x2 x3) and3 (out)
() zero (n)
(a1 a2 a3 a4 y4) and_4 (b1 b2 b3 b4)
```

### 7.2. Смысл формы

Синтаксически это вызов блока:

- слева список входных сигналов;
- в центре имя вызываемой схемы;
- справа список выходных сигналов.

Это не выражение и не присваивание в обычном смысле. Язык описывает соединение сигналов через блок.

### 7.3. Количество аргументов

Количество входов и выходов зависит от вызываемой схемы.

Например:

```scheme
(x1 x2) and (out)
(x1) wire (out)
(x1) not (out)
() zero (out)
(x1 x2 x3 x4) add2 (z1 z2 z3)
```

## 8. Встроенные и библиотечные имена, видимые в примерах

Предопределёнными схемами языка следует считать:

- `zero`
- `one`
- `wire`
- `not`
- `and`
- `or`

Схема `xor` в язык не встроена. Если она нужна, её сначала надо явно описать как обычную пользовательскую схему, а затем вызывать по имени.

`wire` имеет один вход и один выход и передаёт входной бит без изменений. Она удобна, когда вход схемы нужно вывести напрямую:

```scheme
scheme (x) identity (out):
 (x) wire (out)
end
```

Синтаксически между встроенными и пользовательскими схемами разницы не видно: обе вызываются одинаково.

Пример пользовательского `xor`:

```scheme
scheme (x1 x2) xor2 (out):
 local both any not_both
 (x1 x2) and (both)
 (x1 x2) or (any)
 (both) not (not_both)
 (any not_both) and (out)
end

scheme (a b) main (result):
 (a b) xor2 (result)
end
```

## 9. Переносы строк и пробелы

По файлам видно, что язык довольно свободен к форматированию.

### 9.1. Заголовок схемы можно переносить

```scheme
scheme (x1 x2 x3 x4 x5 x6 x7 x8 y1 y2 y3 y4)
       div
       (r1 r2 r3 r4 r5 r6 r7 r8 rem1 rem2 rem3 rem4):
```

### 9.2. `local` можно переносить

```scheme
local loc1_0_0 loc1_0_1 loc1_0_2
      loc2_1_0 loc2_1_1 loc2_1_2
```

### 9.3. Между токенами может быть разное число пробелов

Встречаются аккуратно выровненные столбцы:

```scheme
(in1 in2)      so (loc1_0_0 loc2_1_0)
(loc1_0_0 in3) so (loc1_0_1 loc3_1_0)
```

### 9.4. Пробелы вокруг скобок могут отсутствовать

Пример из `docs/_g_34.SCH`:

```scheme
()zero(nul)
(b4 a4)and(r8)
```

Значит, синтаксис не требует пробела:

- между `)` и именем схемы;
- между именем схемы и `(`.

## 10. Разделители и знаки пунктуации

Надёжно подтверждены такие синтаксические знаки:

- `(` и `)` для списков сигналов;
- `:` в конце заголовка схемы.

В самих `.SCH`-файлах не наблюдаются как обязательная часть синтаксиса:

- запятые;
- точки с запятой;
- фигурные скобки;
- оператор `=`.

## 11. Вложенности и выражения

В языке не видно текстовых выражений вида:

```scheme
out = and(x1, x2)
```

или

```scheme
if x then y else z
```

Вместо этого всё строится только из вызовов схем:

```scheme
(x1 x2) and (z)
(z x3) or (out)
```

Даже условное поведение оформляется как обычная схема:

```scheme
scheme (in1 in2 in3) if (out):
 local loc1 loc2 loc3 loc4 loc5
 (in1) not (loc1)
 (in2) not (loc2)
 (loc1 loc2 in3) and3 (loc3)
 (in1 in3) or (loc4)
 (in2 loc3) or (loc5)
 (loc4 loc5) and (out)
end
```

## 12. Порядок разделов внутри схемы

По примерам типичный порядок такой:

1. `scheme`
2. входы
3. имя схемы
4. выходы и `:`
5. при необходимости `local`
6. последовательность операторов
7. `end`

Безопасный шаблон:

```scheme
scheme (<inputs>) name (<outputs>):
 local <locals>
 (<args1>) block1 (<outs1>)
 (<args2>) block2 (<outs2>)
end
```

## 13. Повторное использование схем

Схема, объявленная в файле, потом вызывается по имени так же, как встроенный элемент.

Пример:

```scheme
scheme (x1 x2 x3) or3 (out):
 local z
 (x1 x2) or (z)
 (z x3) or (out)
end

scheme (x1 x2 x3 x4) or4 (out):
 local z
 (x1 x2 x3) or3 (z)
 (z x4) or (out)
end
```

То есть пользовательская схема становится синтаксически обычным вызываемым блоком.

## 13.1. Рекурсия запрещена

Язык не предусматривает рекурсивное использование схем.

Запрещены:

- прямая рекурсия, когда схема вызывает саму себя;
- косвенная рекурсия, когда схема вызывает другую схему, которая в итоге снова вызывает первую.

Такое использование считается синтаксической ошибкой.

Пример прямой рекурсии:

```scheme
scheme (x) bad (out):
 (x) bad (out)
end
```

Пример косвенной рекурсии:

```scheme
scheme (x) a (out):
 (x) b (out)
end

scheme (x) b (out):
 (x) a (out)
end
```

## 14. Наблюдаемые ограничения

По этим материалам можно утверждать следующее:

- в теле схемы используются только вызовы блоков;
- отдельного синтаксиса выражений, констант `0/1`, `if`, `while`, `return` не видно;
- предопределённая схема `zero` имеет 0 входов и 1 выход, на котором выдаёт `0`;
- предопределённая схема `one` имеет 0 входов и 1 выход, на котором выдаёт `1`;
- предопределённая схема `wire` имеет 1 вход и 1 выход и передаёт бит без изменений;
- константы задаются вызовами `() zero (signal)` и `() one (signal)`;
- рекурсивное использование схем не допускается и считается синтаксической ошибкой;
- комментарии начинаются с `#` и продолжаются до конца строки;
- типы данных явно не записываются;
- объявления входов, выходов и локальных сигналов не содержат типов и направлений кроме позиции в заголовке или `local`.

## 15. Формальная запись синтаксиса

Ниже удобная EBNF-запись именно того синтаксиса, который подтверждён примерами.

```ebnf
file            = spacing scheme_def { spacing scheme_def } spacing ;

scheme_def      = "scheme" spacing signal_list spacing scheme_name spacing signal_list spacing ":"
                  spacing [ local_section ] { statement }
                  spacing "end" ;

local_section   = "local" spacing1 identifier { spacing1 identifier } spacing ;

statement       = signal_list spacing scheme_name spacing signal_list spacing ;

signal_list     = "(" spacing [ identifier { spacing1 identifier } ] spacing ")" ;

scheme_name     = identifier ;

identifier      = ident_char { ident_char } ;

ident_char      = letter | digit | "_" ;

spacing         = { whitespace | comment } ;

spacing1        = whitespace | comment { whitespace | comment } ;

comment         = "#" { any character except "\n" } [ "\n" ] ;

whitespace      = " " | "\t" | "\n" | "\r" ;

letter          = [a-zA-Z] ;

digit           = [0-9] ;
```

Практическое уточнение к этой EBNF:

- `identifier` в примерах иногда состоит только из цифр, поэтому цифра в начале допустима;
- `spacing` включает пробелы, табы, переводы строк и комментарии;
- перенос строки не разделяет синтаксис жёстко: важны сами токены, а не строка.

## 16. Рабочие шаблоны

### 16.1. Простейшая схема

```scheme
scheme (a b) cmp1 (out):
 local l
 (b) not (l)
 (a l) and (out)
end
```

### 16.2. Схема без `local`

```scheme
scheme (x1 x2) sort2 (out1 out2):
 (x1 x2) or (out2)
 (x1 x2) and (out1)
end
```

### 16.3. Схема с пустым списком входов у вызова

```scheme
scheme (x1 x2 x3 x4 y1 y2 y3 y4) add4 (z z1 z2 z3 z4):
 local t1 t2 t3 t4 t5 n
 () zero (n)
 (x3 x4 y3 y4) add2 (t4 z3 z4)
 (x1 x2 y1 y2) add2 (t1 t2 t3)
 (t2 t3 n t4) add2 (t5 z1 z2)
 (t5 t1) or (z)
end
```

И аналогично для единицы:

```scheme
scheme () const1 (out):
 () one (out)
end
```

### 16.4. Схема с длинным заголовком и переносами

```scheme
scheme (x1 x2 x3 x4 x5 x6 x7 x8 y1 y2 y3 y4)
       div
       (r1 r2 r3 r4 r5 r6 r7 r8 rem1 rem2 rem3 rem4):
 local n x21 x22 x23 x24
       x31 x32 x33 x34
       x41 x42 x43 x44
 ...
end
```

## 17. Краткое правило чтения программы

Любую строку тела схемы нужно читать так:

> «Подать сигналы из левого списка на схему с указанным именем и записать её выходы в правый список».

Например:

```scheme
(x1 x2) mod2 (z)
```

означает:

- взять входы `x1` и `x2`;
- пропустить их через схему `mod2`;
- результат записать в сигнал `z`.

## 18. Запуск из терминала

Schemio можно запускать как отдельную программу на Rust. Соберите её из корня репозитория:

```bash
make schemio-build
```

После этого бинарник находится по пути `schemio/target/release/schemio`. Первая схема файла считается главной. Подайте программе файл и строки из нулей и единиц через стандартный ввод:

```bash
schemio/target/release/schemio program.sch <<'EOF'
0 0
1 0
1 1
EOF
```

Если главная схема имеет несколько выходов, они печатаются в порядке объявления через один пробел. Пустые строки и лишние пробелы во входе игнорируются. Неправильная строка печатает понятную ошибку в `stderr`, но следующие строки всё равно обрабатываются.

## 19. Итог

Синтаксис учебного языка Schemio, который подтверждён данным набором материалов, очень маленький:

- объявление схемы `scheme ... : ... end`;
- необязательное объявление локальных сигналов `local`;
- вызовы схем в форме `(<входы>) имя (<выходы>)`;
- круглые скобки для списков сигналов;
- двоеточие после заголовка;
- свободные переносы строк и гибкие пробелы.

Именно из этих конструкций построены все просмотренные программы `.SCH`.
