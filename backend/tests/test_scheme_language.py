"""Test backend scheme diagnostics for structure and signal-flow rules.

Edit this file when backend scheme validation rules change.
Copy this file as a starting point when you add another backend parser test.
"""

from itertools import product
from pathlib import Path

from backend.scheme.language import evaluate_main_scheme, parse_and_validate_main_scheme


def test_forward_connections_count_all_four_inputs() -> None:
    source = Path(__file__).resolve().parents[2] / "schemio/tests/fixtures/reverse_popcount.sch"
    parsed, diagnostics = parse_and_validate_main_scheme(source.read_text())
    assert diagnostics == []
    assert parsed is not None
    for bits in product((0, 1), repeat=4):
        outputs = evaluate_main_scheme(parsed, dict(zip(parsed.inputs, bits, strict=True)))
        assert outputs == [int(bit) for bit in f"{sum(bits):03b}"], bits


def test_backend_uses_first_scheme_as_main() -> None:
    parsed, diagnostics = parse_and_validate_main_scheme(
        "\n".join(
            [
                "scheme (a b) main (out):",
                " (a b) xor2 (out)",
                "end",
                "",
                "scheme (x y) xor2 (out):",
                " local both either not_both",
                " (x y) and (both)",
                " (x y) or (either)",
                " (both) not (not_both)",
                " (either not_both) and (out)",
                "end",
            ]
        )
    )

    assert diagnostics == []
    assert parsed is not None
    assert parsed.main_name == "main"
    assert parsed.inputs == ["a", "b"]
    assert evaluate_main_scheme(parsed, {"a": 1, "b": 0}) == [1]


def test_backend_accepts_comments_and_a_unix_shebang() -> None:
    parsed, diagnostics = parse_and_validate_main_scheme(
        "#! /opt/ejudge/schemio\n"
        "# Negate one input.\n"
        "scheme (a) main (out): # the main scheme\n"
        " (a) not (out) # invert it\n"
        "end # done\n"
    )

    assert diagnostics == []
    assert parsed is not None
    assert evaluate_main_scheme(parsed, {"a": 0}) == [1]


def test_backend_wire_passes_its_single_input_to_the_output() -> None:
    parsed, diagnostics = parse_and_validate_main_scheme(
        "scheme (x) main (out):\n"
        " (x) wire (out)\n"
        "end\n"
    )

    assert diagnostics == []
    assert parsed is not None
    assert evaluate_main_scheme(parsed, {"x": 0}) == [0]
    assert evaluate_main_scheme(parsed, {"x": 1}) == [1]


def test_backend_reports_duplicate_writes() -> None:
    _, diagnostics = parse_and_validate_main_scheme(
        "\n".join(
            [
                "scheme (x1 x2) main (out):",
                " local temp",
                " (x1 x2) and (temp)",
                " (x1 x2) or (temp)",
                " (x1) not (out)",
                " (x2) not (out)",
                "end",
            ]
        )
    )

    messages = [item.message for item in diagnostics]
    assert 'Signal "temp" can only be written once in scheme "main".' in messages
    assert 'Signal "out" can only be written once in scheme "main".' in messages


def test_backend_rejects_a_second_source_for_an_input() -> None:
    parsed, diagnostics = parse_and_validate_main_scheme("scheme (x) main (out): (x) wire (out) () one (x) end")
    assert parsed is None
    assert [item.message for item in diagnostics] == ['Input "x" is read-only.']


def test_backend_reports_local_used_without_writer() -> None:
    _, diagnostics = parse_and_validate_main_scheme(
        "\n".join(
            [
                "scheme (x) main (out):",
                " local temp",
                " (temp) not (out)",
                "end",
            ]
        )
    )

    assert [item.message for item in diagnostics] == [
        'Local signal "temp" is used as an input, but no statement writes to it in scheme "main".'
    ]


def test_backend_reports_signal_graph_cycles() -> None:
    _, diagnostics = parse_and_validate_main_scheme(
        "\n".join(
            [
                "scheme (x) main (out):",
                " local left right",
                " (x right) and (left)",
                " (left) not (right)",
                " (left) not (out)",
                "end",
            ]
        )
    )

    assert any('Signal graph in scheme "main" must be acyclic.' in item.message for item in diagnostics)
