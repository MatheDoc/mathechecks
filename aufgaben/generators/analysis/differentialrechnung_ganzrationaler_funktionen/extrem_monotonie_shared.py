"""Intervallklammern, Intervallfelder und Eingabehinweis für Monotonie, Krümmung und globale Extrema."""

from __future__ import annotations

from aufgaben.core.placeholders import (
    eingabe_gruppe,
    interval_bound_analysis,
    interval_bound_neg_inf,
    interval_bound_pos_inf,
    numerical_opt_none,
)


def interval_delimiters(left: float | None, right: float | None) -> tuple[str, str]:
    return ("(" if left is None else "[", ")" if right is None else "]")


def interval_field(interval: tuple[float | None, float | None] | None, *, name: str = "I") -> str:
    """Eingabe „I: von … bis …“. Ohne Klammern, denn sie würden die unbeschränkte Seite und das leere Feld verraten."""
    if interval is None:
        left_field = right_field = numerical_opt_none()
    else:
        left, right = interval
        left_field = interval_bound_neg_inf() if left is None else interval_bound_analysis(left)
        right_field = interval_bound_pos_inf() if right is None else interval_bound_analysis(right)
    return eingabe_gruppe(f"${name}$: von {left_field} bis {right_field}")


def build_interval_input_note() -> str:
    return (
        "Für unbeschränkte Intervallgrenzen trägst du $-\\infty$ bzw. $+\\infty$ ein, zum Beispiel als '-inf' bzw. '+inf'."
    )
