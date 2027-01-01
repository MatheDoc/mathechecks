from decimal import ROUND_HALF_UP, Decimal

from aufgaben.core.tolerances import (
    ANALYSIS_CALC_DECIMALS,
    ANALYSIS_CALC_TOLERANCE,
    FINANZ_GELD_DECIMALS,
    FINANZ_LAUFZEIT_DECIMALS,
    FINANZ_LAUFZEIT_TOLERANCE,
    FINANZ_TILGUNGSPLAN_DECIMALS,
    FINANZ_TILGUNGSPLAN_TOLERANCE,
    FINANZ_ZINSSATZ_DECIMALS,
    FINANZ_ZINSSATZ_TOLERANCE,
    STOCHASTIK_CALC_DECIMALS,
    STOCHASTIK_CALC_TOLERANCE,
    finanz_geld_tolerance,
)


def _format_number(value: float, decimals: int = 2, decimal_comma: bool = True) -> str:
    # Schulregel: Bei 5 wird aufgerundet (14,25 -> 14,3; das Format-Kürzel allein ergäbe 14,2)
    genau = Decimal(repr(round(float(value), 12)))
    text = f"{genau.quantize(Decimal(1).scaleb(-decimals), rounding=ROUND_HALF_UP):f}"
    if decimal_comma:
        text = text.replace(".", ",")
    return text


def numerical(
    value: float,
    tolerance: float = 0.01,
    points: int = 1,
    decimals: int = 2,
    decimal_comma: bool = True,
) -> str:
    value_str = _format_number(value, decimals=decimals, decimal_comma=decimal_comma)
    tolerance_str = _format_number(tolerance, decimals=decimals, decimal_comma=decimal_comma)
    return f"{{{points}:NUMERICAL:={value_str}:{tolerance_str}}}"


def numerical_analysis_calc(
    value: float,
    points: int = 1,
    decimal_comma: bool = True,
) -> str:
    return numerical(
        value=value,
        tolerance=ANALYSIS_CALC_TOLERANCE,
        points=points,
        decimals=ANALYSIS_CALC_DECIMALS,
        decimal_comma=decimal_comma,
    )


def numerical_stochastik_calc(
    value: float,
    points: int = 1,
    decimal_comma: bool = True,
) -> str:
    return numerical(
        value=value,
        tolerance=STOCHASTIK_CALC_TOLERANCE,
        points=points,
        decimals=STOCHASTIK_CALC_DECIMALS,
        decimal_comma=decimal_comma,
    )


def numerical_finanz_geld(value: float, points: int = 1, decimal_comma: bool = True) -> str:
    return numerical(
        value=value,
        tolerance=finanz_geld_tolerance(value),
        points=points,
        decimals=FINANZ_GELD_DECIMALS,
        decimal_comma=decimal_comma,
    )


def numerical_finanz_zinssatz(value: float, points: int = 1, decimal_comma: bool = True) -> str:
    """Zinssatz in Prozent; die Kennung „:%“ lässt im Training auch die Dezimalzahl zu (0,05 für 5)."""
    feld = numerical(
        value=value,
        tolerance=FINANZ_ZINSSATZ_TOLERANCE,
        points=points,
        decimals=FINANZ_ZINSSATZ_DECIMALS,
        decimal_comma=decimal_comma,
    )
    return f"{feld[:-1]}:%}}"


def numerical_finanz_laufzeit(value: float, points: int = 1, decimal_comma: bool = True) -> str:
    return numerical(
        value=value,
        tolerance=FINANZ_LAUFZEIT_TOLERANCE,
        points=points,
        decimals=FINANZ_LAUFZEIT_DECIMALS,
        decimal_comma=decimal_comma,
    )


def numerical_finanz_tilgungsplan(value: float, points: int = 1, decimal_comma: bool = True) -> str:
    return numerical(
        value=value,
        tolerance=FINANZ_TILGUNGSPLAN_TOLERANCE,
        points=points,
        decimals=FINANZ_TILGUNGSPLAN_DECIMALS,
        decimal_comma=decimal_comma,
    )


def mc(options: list[str], correct_index: int, points: int = 1) -> str:
    entries: list[str] = []
    for index, option in enumerate(options):
        marker = "=" if index == correct_index else ""
        entries.append(f"~{marker}{option}")
    return f"{{{points}:MC:{''.join(entries)}}}"


# ---------------------------------------------------------------------------
# NUMERICAL_OPT — Zahlenfeld mit „existiert nicht"-Option
# ---------------------------------------------------------------------------

def numerical_opt(
    value: float,
    tolerance: float = 0.01,
    points: int = 1,
    decimals: int = 2,
    decimal_comma: bool = True,
) -> str:
    """Numerisches Feld, das auch 'existiert nicht' als Antwort erlaubt."""
    value_str = _format_number(value, decimals=decimals, decimal_comma=decimal_comma)
    tolerance_str = _format_number(tolerance, decimals=decimals, decimal_comma=decimal_comma)
    return f"{{{points}:NUMERICAL_OPT:={value_str}:{tolerance_str}}}"


def numerical_opt_none(points: int = 1) -> str:
    """'Existiert nicht' ist die korrekte Antwort."""
    return f"{{{points}:NUMERICAL_OPT:=NONE}}"


def numerical_opt_analysis(
    value: float,
    points: int = 1,
    decimal_comma: bool = True,
) -> str:
    """NUMERICAL_OPT mit Analysis-Standardtoleranz."""
    return numerical_opt(
        value=value,
        tolerance=ANALYSIS_CALC_TOLERANCE,
        points=points,
        decimals=ANALYSIS_CALC_DECIMALS,
        decimal_comma=decimal_comma,
    )


def interval_bound(
    value: float,
    tolerance: float = 0.01,
    points: int = 1,
    decimals: int = 2,
    decimal_comma: bool = True,
) -> str:
    """Intervallgrenze mit numerischer Toleranz."""
    value_str = _format_number(value, decimals=decimals, decimal_comma=decimal_comma)
    tolerance_str = _format_number(tolerance, decimals=decimals, decimal_comma=decimal_comma)
    return f"{{{points}:INTERVAL_BOUND:={value_str}:{tolerance_str}}}"


def interval_bound_neg_inf(points: int = 1) -> str:
    """Intervallgrenze -unendlich."""
    return f"{{{points}:INTERVAL_BOUND:=NEG_INF}}"


def interval_bound_pos_inf(points: int = 1) -> str:
    """Intervallgrenze +unendlich."""
    return f"{{{points}:INTERVAL_BOUND:=POS_INF}}"


def interval_bound_analysis(
    value: float,
    points: int = 1,
    decimal_comma: bool = True,
) -> str:
    """INTERVAL_BOUND mit Analysis-Standardtoleranz."""
    return interval_bound(
        value=value,
        tolerance=ANALYSIS_CALC_TOLERANCE,
        points=points,
        decimals=ANALYSIS_CALC_DECIMALS,
        decimal_comma=decimal_comma,
    )


def analysis_bound(
    value: float,
    tolerance: float = 0.01,
    points: int = 1,
    decimals: int = 2,
    decimal_comma: bool = True,
) -> str:
    """Einzelner Analysis-Wert oder Randwert mit numerischer Toleranz."""
    value_str = _format_number(value, decimals=decimals, decimal_comma=decimal_comma)
    tolerance_str = _format_number(tolerance, decimals=decimals, decimal_comma=decimal_comma)
    return f"{{{points}:ANALYSIS_BOUND:={value_str}:{tolerance_str}}}"


def analysis_bound_neg_inf(points: int = 1) -> str:
    """Einzelner Analysis-Wert -unendlich."""
    return f"{{{points}:ANALYSIS_BOUND:=NEG_INF}}"


def analysis_bound_pos_inf(points: int = 1) -> str:
    """Einzelner Analysis-Wert +unendlich."""
    return f"{{{points}:ANALYSIS_BOUND:=POS_INF}}"


def analysis_bound_analysis(
    value: float,
    points: int = 1,
    decimal_comma: bool = True,
) -> str:
    """ANALYSIS_BOUND mit Analysis-Standardtoleranz."""
    return analysis_bound(
        value=value,
        tolerance=ANALYSIS_CALC_TOLERANCE,
        points=points,
        decimals=ANALYSIS_CALC_DECIMALS,
        decimal_comma=decimal_comma,
    )


# ---------------------------------------------------------------------------
# Eingabegruppen: Punkt, Intervall
# ---------------------------------------------------------------------------

def eingabe_gruppe(inhalt: str) -> str:
    """Fasst die Felder eines Punkts oder Intervalls zusammen.

    Mit ``numerical_opt``- bzw. ``interval_bound``-Feldern zeigt das Training nur ein
    „existiert nicht“-Häkchen rechts neben der Gruppe; es gilt für alle Felder der Gruppe
    (``verbindeEingabeGruppe`` in task-render.js).
    """
    return f'<span class="eingabe-gruppe">{inhalt}</span>'


def punkt_eingabe(name: str, x_feld: str, y_feld: str) -> str:
    r"""Antwort als Punkt ``name(x | y)`` mit zwei Feldern an den Koordinaten."""
    return eingabe_gruppe(f"$ {name}\\big( ${x_feld}$ \\,\\big|\\, ${y_feld}$ \\big) $")


# ---------------------------------------------------------------------------
# Matrix aus Eingabefeldern
# ---------------------------------------------------------------------------

def matrix_eingabe(name: str, zellen: list[list[str]]) -> str:
    r"""Antwort als Matrix: ``\( name = \)`` und die Felder zeilenweise in Klammern.

    ``zellen`` enthält je Zeile die Platzhalter (z. B. ``numerical(...)``); ein Spaltenvektor
    hat je Zeile ein Feld. Gestaltet über ``.matrix-eingabe`` (feld.css, arbeitsblatt.css).
    """
    zeilen = "".join(f'<span class="matrix-zeile">{"".join(zeile)}</span>' for zeile in zellen)
    return f'\\( {name} = \\)<span class="matrix-eingabe">{zeilen}</span>'


def binom_eingabe(n_feld: str, k_feld: str) -> str:
    """Binomialkoeffizient aus zwei Eingabefeldern übereinander, gestaltet wie eine Matrix (.matrix-eingabe)."""
    zeilen = "".join(f'<span class="matrix-zeile">{feld}</span>' for feld in (n_feld, k_feld))
    return f'<span class="matrix-eingabe binom-eingabe">{zeilen}</span>'


def potenz_eingabe(basis_feld: str, exponent: int) -> str:
    """Eingabefeld als Basis einer Potenz mit gegebenem Exponenten (.potenz-eingabe)."""
    return f'<span class="potenz-eingabe">{basis_feld}<sup>{exponent}</sup></span>'
