"""Cross-artifact synchronization verifier across website data, MDX chapters, labs, exams, and docs."""

from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent.parent


def read_text(rel_path: str) -> str:
    return (ROOT / rel_path).read_text(encoding="utf-8")


def verify_course_ts() -> list[str]:
    course_ts = read_text("src/data/course.ts")

    week_ids = re.findall(r"id:\s*'(w\d+)'", course_ts)
    expected_weeks = [f"w{i}" for i in range(16)]
    assert week_ids == expected_weeks, f"Week mismatch in course.ts: {week_ids}"

    lab_slugs = re.findall(r"slug:\s*'(lab\d{2}-[^']+)'", course_ts)
    assert len(lab_slugs) == 7, f"Expected 7 labs in course.ts, found {len(lab_slugs)}: {lab_slugs}"
    for i, slug in enumerate(lab_slugs):
        assert slug.startswith(f"lab0{i}-"), f"Unexpected lab ordering at index {i}: {slug}"

    examples_match = re.search(r"export const EXAMPLES:[\s\S]*?(?=export const PSETS)", course_ts)
    assert examples_match, "Missing EXAMPLES export in course.ts"
    ex_nums = [int(n) for n in re.findall(r"\bid:\s*(\d+),", examples_match.group(0))]
    assert ex_nums == [1, 2, 3, 4, 5], f"Worked examples mismatch: {ex_nums}"

    labels = re.findall(r"label:\s*'(P\d\.\d+)'", course_ts)
    expected_labels = [f"P{ps}.{idx}" for ps in range(1, 7) for idx in range(1, 8)]
    assert labels == expected_labels, f"Problem set labels mismatch: got {len(labels)} entries"

    return lab_slugs


def verify_weeks_mdx() -> None:
    course_ts = read_text("src/data/course.ts")
    course_weeks = {
        k: (int(slug_num), int(num))
        for k, slug_num, num in re.findall(
            r"id:\s*'(w\d+)',\s*slug:\s*'week-(\d+)',\s*num:\s*(\d+),", course_ts
        )
    }
    expected = {f"w{i}": (i, i) for i in range(16)}
    assert course_weeks == expected, f"Mismatch in course.ts WEEKS id/slug/num mapping: {course_weeks}"
    for week in range(16):
        rel = f"src/content/weeks/week-{week:02d}.mdx"
        path = ROOT / rel
        assert path.exists(), f"Missing lecture MDX file: {rel}"
        content = path.read_text(encoding="utf-8")
        assert "<QuickCheck" in content, f"Missing <QuickCheck> component in {rel}"
        fm_match = re.match(r"^---\s*\n([\s\S]*?)\n---", content)
        assert fm_match, f"Missing YAML frontmatter in {rel}"
        fm = fm_match.group(1)
        assert re.search(rf'^id:\s*["\']?w{week}["\']?\s*$', fm, re.M) and re.search(rf'^week:\s*{week}\s*$', fm, re.M), (
            f"Frontmatter id/week mismatch in {rel}"
        )


def verify_labs_tree(lab_slugs: list[str]) -> None:
    for slug in lab_slugs:
        lab_dir = ROOT / "labs" / slug
        assert lab_dir.is_dir(), f"Missing lab directory: labs/{slug}"
        for required in ("README.md", "starter", "solutions", "tests"):
            assert (lab_dir / required).exists(), f"Missing labs/{slug}/{required}"


def verify_exams() -> None:
    exams_ts = read_text("src/data/exams.ts")
    mid_block = re.search(r"export const MIDTERM_EXAM:[\s\S]*?(?=export const FINAL_EXAM)", exams_ts).group(0)
    fin_block = re.search(r"export const FINAL_EXAM:[\s\S]*$", exams_ts).group(0)

    mid_pts = [int(x) for x in re.findall(r"\bpoints:\s*(\d+),", mid_block)]
    fin_pts = [int(x) for x in re.findall(r"\bpoints:\s*(\d+),", fin_block)]

    assert len(mid_pts) == 8, f"Expected 8 Midterm questions, found {len(mid_pts)}"
    assert sum(mid_pts) == 100, f"Midterm points sum to {sum(mid_pts)}, expected 100"
    assert len(fin_pts) == 10, f"Expected 10 Final questions, found {len(fin_pts)}"
    assert sum(fin_pts) == 100, f"Final points sum to {sum(fin_pts)}, expected 100"

    for q_match in re.finditer(r"points:\s*(\d+),[\s\S]*?rubric:\s*\[([\s\S]*?)\]", exams_ts):
        q_pts = int(q_match.group(1))
        r_pts = [int(x) for x in re.findall(r"(\d+)\s*pts?:", q_match.group(2))]
        assert sum(r_pts) == q_pts, f"Rubric points {r_pts} do not sum to question points {q_pts}"


def verify_latex_and_pdf() -> None:
    tex = read_text("docs/AI201_Foundations_of_AI_Systems_Edition.tex")

    for week in range(16):
        marker = f"\\textbf{{{week}}} &"
        assert marker in tex, f"LaTeX syllabus missing Week {week} row ({marker})"

    syllabus_match = re.search(
        r"\\section\{Week 0 \+ 15-Week Accelerated Syllabus[\s\S]*?(?=\\subsection\{Hands-On Engineering Labs)",
        tex,
    )
    assert syllabus_match, "Missing synchronized Week 0 + 15-Week syllabus section in .tex"
    week_row_count = 0
    for line in syllabus_match.group(0).splitlines():
        s = line.strip()
        if s.startswith("\\textbf{") and s.endswith("\\\\"):
            unescaped_amps = len(re.findall(r"(?<!\\)&", line))
            assert unescaped_amps == 3, (
                f"Expected 3 unescaped '&' column separators in LaTeX table row, found {unescaped_amps}: {line}"
            )
            if re.match(r"^\\textbf\{\d+\}\s*&", s):
                week_row_count += 1
    assert week_row_count == 16, f"Expected 16 numbered syllabus week rows in .tex, found {week_row_count}"

    for lab_idx in range(7):
        assert f"Lab {lab_idx}" in tex, f"LaTeX workbook missing Lab {lab_idx}"

    for ps_idx in range(1, 7):
        assert f"P{ps_idx}.1" in tex, f"LaTeX workbook missing Problem P{ps_idx}.1"
    for extra in ("P1.4", "P6.4", "P6.6"):
        assert extra in tex, f"LaTeX workbook missing synchronized Problem {extra}"

    pdf_path = ROOT / "docs/AI201_Foundations_of_AI_Systems_Edition.pdf"
    assert pdf_path.exists(), "Missing docs/AI201_Foundations_of_AI_Systems_Edition.pdf"
    pdf_bytes = pdf_path.read_bytes()
    assert pdf_bytes.startswith(b"%PDF-"), "PDF file does not begin with %PDF- signature"
    assert len(pdf_bytes) >= 50_000, f"PDF unexpectedly small ({len(pdf_bytes)} bytes)"

    for fname in ("AI201_Foundations_of_AI_Systems_Edition.tex", "AI201_Foundations_of_AI_Systems_Edition.pdf"):
        pub_file = ROOT / "public/docs" / fname
        doc_file = ROOT / "docs" / fname
        assert pub_file.exists(), f"Missing synced file public/docs/{fname}"
        assert pub_file.read_bytes() == doc_file.read_bytes(), f"public/docs/{fname} out of sync with docs/{fname}"


def main() -> None:
    lab_slugs = verify_course_ts()
    verify_weeks_mdx()
    verify_labs_tree(lab_slugs)
    verify_exams()
    verify_latex_and_pdf()
    print(
        "Cross-artifact sync verified: 16 weeks, 7 labs, 5 examples, 42 problems, "
        "2 exams (100 pts each), LaTeX source, and compiled PDF."
    )


if __name__ == "__main__":
    main()
