"""
Helper i vogel per te ndertuar/lexuar file .ipynb pa pasur nevoje per
librari te jashtme (nbformat), pasi nje .ipynb eshte thjesht JSON.

Perdorim tipik (shih scripts/build_book.py per shembuj konkrete):

    from nb_builder import md, code, notebook, save

    cells = [
        md("# 01. Titulli i Kapitullit"),
        md("## Nje Koncept\n\nPerkufizimi i konceptit..."),
        code("print('shembull python')"),
    ]
    save("book/01_Hyrje.ipynb", notebook(cells))
"""
import json


def md(text: str) -> dict:
    """Nje qelize markdown (perkufizime, shpjegime, shembuj SQL si ```sql blocks)."""
    return {
        "cell_type": "markdown",
        "metadata": {},
        "source": _split_lines(text),
    }


def code(text: str) -> dict:
    """Nje qelize kodi (Python, ekzekutueshme ne Jupyter/VS Code)."""
    return {
        "cell_type": "code",
        "metadata": {},
        "execution_count": None,
        "outputs": [],
        "source": _split_lines(text),
    }


def _split_lines(text: str):
    lines = text.split("\n")
    return [(line + "\n") if i < len(lines) - 1 else line for i, line in enumerate(lines)]


def notebook(cells: list) -> dict:
    return {
        "cells": cells,
        "metadata": {
            "kernelspec": {
                "display_name": "Python 3",
                "language": "python",
                "name": "python3",
            },
            "language_info": {"name": "python", "pygments_lexer": "ipython3"},
        },
        "nbformat": 4,
        "nbformat_minor": 5,
    }


def save(path: str, nb: dict) -> None:
    with open(path, "w", encoding="utf-8") as f:
        json.dump(nb, f, ensure_ascii=False, indent=1)
        f.write("\n")


def load(path: str) -> dict:
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)
