//! This file tests the Schemio binary as a student uses it from a shell.
//! Edit it when CLI input, output, diagnostics, or exit codes change.
//! Copy it when you add another command-line integration scenario.

use std::fs;
use std::io::Write;
use std::process::{Command, Stdio};
use std::sync::atomic::{AtomicUsize, Ordering};

static NEXT_FILE: AtomicUsize = AtomicUsize::new(0);

#[test]
fn reductions_can_read_a_vector_connected_later() {
    let circuit = schemio::compile(include_str!("fixtures/reverse_vector.sch")).unwrap();
    for row in 0u8..16 {
        let bits = [row >> 3, (row >> 2) & 1, (row >> 1) & 1, row & 1];
        assert_eq!(
            circuit.evaluate(&bits),
            [u8::from(row != 15), u8::from(row == 0)]
        );
    }
}

fn write_program(source: &str) -> std::path::PathBuf {
    let sequence = NEXT_FILE.fetch_add(1, Ordering::Relaxed);
    let path = std::env::temp_dir().join(format!(
        "schemio-cli-test-{}-{sequence}.sch",
        std::process::id()
    ));
    fs::write(&path, source).expect("write program");
    path
}

#[test]
fn evaluates_rows_and_keeps_going_after_bad_input() {
    let program = write_program(
        "scheme (a b) main (sum carry):\n local either both not_both\n (a b) or (either)\n (a b) and (both)\n (both) not (not_both)\n (either not_both) and (sum)\n (a b) and (carry)\nend\n",
    );
    let output = Command::new(env!("CARGO_BIN_EXE_schemio"))
        .arg(&program)
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .spawn()
        .expect("start interpreter");
    let mut child = output;
    child
        .stdin
        .take()
        .expect("stdin")
        .write_all(b"1 0\n\n1 2\n1 1\n")
        .expect("write stdin");
    let output = child.wait_with_output().expect("wait for interpreter");
    fs::remove_file(program).expect("remove program");

    assert_eq!(
        String::from_utf8(output.stdout).expect("stdout"),
        "1 0\n0 1\n"
    );
    assert_eq!(output.status.code(), Some(1));
    assert!(
        String::from_utf8(output.stderr)
            .expect("stderr")
            .contains("stdin:3: error[E201]")
    );
}

#[test]
fn evaluates_forward_connections_on_all_sixteen_rows() {
    let mut child = Command::new(env!("CARGO_BIN_EXE_schemio"))
        .arg(concat!(
            env!("CARGO_MANIFEST_DIR"),
            "/tests/fixtures/reverse_popcount.sch"
        ))
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .spawn()
        .expect("start interpreter");
    let mut stdin = child.stdin.take().expect("stdin");
    let mut expected = String::new();
    for row in 0u8..16 {
        writeln!(
            stdin,
            "{} {} {} {}",
            row >> 3,
            (row >> 2) & 1,
            (row >> 1) & 1,
            row & 1
        )
        .unwrap();
        let count = row.count_ones();
        expected.push_str(&format!(
            "{} {} {}\n",
            count >> 2,
            (count >> 1) & 1,
            count & 1
        ));
    }
    drop(stdin);
    let output = child.wait_with_output().expect("read output");
    assert!(output.status.success());
    assert_eq!(String::from_utf8(output.stdout).unwrap(), expected);
}
