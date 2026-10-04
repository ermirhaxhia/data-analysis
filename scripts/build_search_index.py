"""
Gjeneron site/data.js nga te gjitha notebook-et ne book/<Kursi>/*.ipynb.

Struktura e book/: cdo nen-folder direkt (p.sh. book/Data_Analyst/, book/ML/) eshte nje
"kurs" i vecante -- emri i kursit ne site nxirret nga emri i folder-it (Data_Analyst ->
"Data Analyst"). Nje kapitull i ri per nje kurs ekzistues shkon thjesht si file i ri
.ipynb brenda atij folder-i; nje kurs krejt i ri fillon me nje nen-folder te ri.

Konventa e ndjekur ne notebook-e (shih book/_Shabllon_Kapitulli.ipynb):
  - Nje qelize markdown qe fillon me "# "  -> titulli i kapitullit (nuk indeksohet vete).
  - Nje qelize markdown qe fillon me "## " -> fillon nje koncept/seksion i ri.
    Cdo gje qe vjen pas (tekst markdown, blloqe kodi, qeliza kodi Python) i perket ketij
    seksioni, deri ne "## " tjeter (ose "# " tjeter / fund file).
  - Nje bllok i rrethuar me ```gjuhe ... ``` brenda markdown-it behet nje "block" i
    indeksuar. Gjuha mund te shoqerohet me nje etikete opsionale te ndare me "|", p.sh.:

        ```python|Kodi qe shkakton gabimin
        result = "Hello" + 5
        ```
        ```error|Mesazhi i gabimit
        TypeError: can only concatenate str (not "int") to str
        ```
        ```python|Zgjidhja
        result = "Hello" + str(5)
        ```

    Gjuhet e njohura nga site (per ngjyrosje) jane: python, sql, error, output, text.
  - Qelizat e kodit reale te notebook-ut (cell_type == "code", te ekzekutueshme ne
    Jupyter/VS Code) shtohen automatikisht si block python me etiketen default
    "Python (kod i ekzekutueshem)".

Rindertoje indeksin sa here shton/ndryshon nje kapitull:
    python scripts/build_search_index.py
"""
import hashlib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BOOK_DIR = ROOT / "book"
OUT_FILE = ROOT / "site" / "data.js"
INDEX_HTML = ROOT / "site" / "index.html"

FENCE_RE = re.compile(r"```(\w+)(?:\|([^\n]*))?\s*\n(.*?)```", re.DOTALL)

DEFAULT_LABELS = {
    "python": "Python",
    "sql": "SQL",
    "r": "R",
    "error": "Gabimi",
    "output": "Output",
    "text": "Shenim",
    "math": "Formula",
    "svg": "Diagrami",
}


def cell_text(cell: dict) -> str:
    src = cell.get("source", "")
    return "".join(src) if isinstance(src, list) else src


def parse_notebook(path: Path, course: str) -> list:
    nb = json.loads(path.read_text(encoding="utf-8"))
    chapter_title = path.stem.replace("_", " ")
    entries = []
    current = None

    def flush():
        if current is not None:
            entries.append(current)

    for cell in nb.get("cells", []):
        text = cell_text(cell)
        if cell.get("cell_type") == "markdown":
            stripped = text.lstrip()
            if stripped.startswith("# ") and not stripped.startswith("## "):
                chapter_title = stripped.split("\n", 1)[0][2:].strip()
                continue
            if stripped.startswith("## "):
                flush()
                first_line, _, rest = stripped.partition("\n")
                current = {
                    "course": course,
                    "chapter": chapter_title,
                    "title": first_line[3:].strip(),
                    "definition": "",
                    "blocks": [],
                    "file": path.name,
                }
                text = rest
            if current is None:
                # Markdown before the first "## " ne nje file (p.sh. hyrja e kapitullit)
                # nuk indeksohet si koncept me vete, eshte tekst kornize.
                continue
            for lang, label, code in FENCE_RE.findall(text):
                current["blocks"].append({
                    "lang": lang.lower(),
                    "label": (label.strip() if label and label.strip() else DEFAULT_LABELS.get(lang.lower(), lang)),
                    "code": code.strip("\n"),
                })
            prose = FENCE_RE.sub("", text).strip()
            if prose:
                current["definition"] = (current["definition"] + "\n\n" + prose).strip()
        elif cell.get("cell_type") == "code":
            if current is not None and text.strip():
                current["blocks"].append({
                    "lang": "python",
                    "label": "Python (kod i ekzekutueshem)",
                    "code": text.strip("\n"),
                })

    flush()
    return entries


def normalize(s: str) -> str:
    """Ben te kerkueshme tekstin shqip pa dallim te madhe/vogel dhe pa theksa (e/ë, c/ç)."""
    table = str.maketrans("ËëÇç", "EeCc")
    return s.translate(table).lower()


def build():
    all_entries = []
    # Cdo nen-folder direkt i book/ (qe s'fillon me "_") eshte nje "kurs" i vecante
    # (p.sh. book/Data_Analyst/, book/ML/) -- emri i kursit vjen nga emri i folder-it.
    for course_dir in sorted(p for p in BOOK_DIR.iterdir() if p.is_dir() and not p.name.startswith("_")):
        course = course_dir.name.replace("_", " ")
        for nb_path in sorted(course_dir.glob("*.ipynb")):
            if nb_path.name.startswith("_"):
                continue  # shabllone / draft, jo permbajtje e librit
            all_entries.extend(parse_notebook(nb_path, course))

    for e in all_entries:
        haystack = " ".join(
            [e["title"], e["definition"]]
            + [b["code"] for b in e["blocks"]]
            + [b["label"] for b in e["blocks"]]
        )
        e["_search"] = normalize(haystack)

    OUT_FILE.parent.mkdir(parents=True, exist_ok=True)
    js = "window.SEARCH_INDEX = " + json.dumps(all_entries, ensure_ascii=False, indent=1) + ";\n"
    OUT_FILE.write_text(js, encoding="utf-8")
    print(f"U shkruajten {len(all_entries)} zera ne {OUT_FILE.relative_to(ROOT)}")

    # Cache-busting: nje query string i ndryshem ("?v=<hash>") sa here ndryshon
    # permbajtja e data.js, app.js, OSE style.css, qe browser-i te mos shfaqe nje
    # kopje te vjeter te cache-uar te ndonjerit prej tyre.
    app_js = (ROOT / "site" / "app.js").read_text(encoding="utf-8")
    style_css = (ROOT / "site" / "style.css").read_text(encoding="utf-8")
    version = hashlib.md5((js + app_js + style_css).encode("utf-8")).hexdigest()[:10]
    html = INDEX_HTML.read_text(encoding="utf-8")
    new_html = re.sub(r'(src="data\.js)(\?v=[^"]*)?(")', rf'\g<1>?v={version}\g<3>', html)
    new_html = re.sub(r'(src="app\.js)(\?v=[^"]*)?(")', rf'\g<1>?v={version}\g<3>', new_html)
    new_html = re.sub(r'(href="style\.css)(\?v=[^"]*)?(")', rf'\g<1>?v={version}\g<3>', new_html)
    if new_html != html:
        INDEX_HTML.write_text(new_html, encoding="utf-8")
        print(f"U perditesua {INDEX_HTML.relative_to(ROOT)} me cache-busting version={version}")


if __name__ == "__main__":
    build()
