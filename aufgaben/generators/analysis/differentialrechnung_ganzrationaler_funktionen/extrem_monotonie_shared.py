"""Intervallklammern und Eingabehinweis für Monotonie, Krümmung und globale Extrema."""

from __future__ import annotations


def interval_delimiters(left: float | None, right: float | None) -> tuple[str, str]:
    return ("(" if left is None else "[", ")" if right is None else "]")


def build_interval_input_note() -> str:
    return (
        "Für unbeschränkte Intervallgrenzen trägst du $-\\infty$ bzw. $+\\infty$ ein, zum Beispiel als '-inf' bzw. '+inf'."
    )
