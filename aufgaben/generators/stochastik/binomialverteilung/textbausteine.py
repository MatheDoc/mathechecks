from dataclasses import dataclass


@dataclass(frozen=True)
class ScenarioTemplate:
    intro_prefix: str
    sample_object_plural: str
    success_plural: str
    failure_plural: str
    success_event_accusative: str
    # Satzaussage für Anzahlsätze („Genau 9 der Bewerber sind erfolgreich.“):
    # Objekte nach bestimmtem Artikel im Plural, dazu je Ausgang (Ergänzung, Verb Plural, Verb Singular).
    objects_definite_plural: str
    success_predicate: tuple[str, str, str]
    failure_predicate: tuple[str, str, str]
    success_genitive_plural: str | None = None


def sample_probability_intro_variants(
    scenario: ScenarioTemplate,
    n: int,
    p_text: str,
) -> list[str]:
    return [
        (
            f"{scenario.intro_prefix} Es werden {n} {scenario.sample_object_plural} betrachtet. "
            f"Die Wahrscheinlichkeit für {scenario.success_event_accusative} beträgt {p_text}."
        ),
        (
            f"{scenario.intro_prefix} Die Stichprobe umfasst {n} {scenario.sample_object_plural}. "
            f"Dabei liegt die Wahrscheinlichkeit für {scenario.success_event_accusative} bei {p_text}."
        ),
        (
            f"{scenario.intro_prefix} {n} {scenario.sample_object_plural} werden zufällig ausgewählt. "
            f"Die Wahrscheinlichkeit für {scenario.success_event_accusative} beträgt jeweils {p_text}."
        ),
    ]


def probability_intro_variants(
    scenario: ScenarioTemplate,
    p_text: str,
) -> list[str]:
    return [
        f"{scenario.intro_prefix} Die Wahrscheinlichkeit für {scenario.success_event_accusative} beträgt {p_text}.",
        f"{scenario.intro_prefix} Die Wahrscheinlichkeit für {scenario.success_event_accusative} liegt bei {p_text}.",
        f"{scenario.intro_prefix} Im betrachteten Modell beträgt die Wahrscheinlichkeit für {scenario.success_event_accusative} {p_text}.",
    ]


def random_variable_clause(scenario: ScenarioTemplate) -> str:
    """„X zählt die defekten Halbleiter und ist binomialverteilt“ (ohne Satzende, für „ mit …“ oder „. …“)."""
    # Nach „die“ steht im Akkusativ Plural dieselbe Form wie im Genitiv Plural („der defekten Halbleiter“).
    counted = scenario.success_genitive_plural or scenario.success_plural
    return f"$X$ zählt die {counted} und ist binomialverteilt"


def _capitalize(text: str) -> str:
    return text[:1].upper() + text[1:]


def _normalize_quantity(quantity: str) -> str:
    """Grenzen ohne Inhalt sprachlich glätten: „mehr als 0“ → „mindestens 1“ usw."""
    if quantity.startswith("mindestens 0 und "):
        return quantity[len("mindestens 0 und "):]
    if quantity.startswith("mehr als 0"):
        return "mindestens 1" + quantity[len("mehr als 0"):]
    return quantity


def count_sentence(scenario: ScenarioTemplate, quantity: str, success: bool = True) -> str:
    """Ereignis als Satz: „Genau 9 der Bewerber sind erfolgreich.“ (quantity z. B. „genau 9“)."""
    quantity = _normalize_quantity(quantity)
    complement, verb_plural, verb_singular = (
        scenario.success_predicate if success else scenario.failure_predicate
    )
    singular = quantity in ("genau 1", "höchstens 1", "mindestens 1")
    verb = verb_singular if singular else verb_plural
    return f"{_capitalize(quantity)} der {scenario.objects_definite_plural} {verb} {complement}."


def edge_sentence(scenario: ScenarioTemplate, edge_word: str, count: int, success: bool = True) -> str:
    """„Die letzten 3 Halbleiter sind defekt.“"""
    complement, verb_plural, _ = scenario.success_predicate if success else scenario.failure_predicate
    return f"Die {edge_word} {count} {scenario.objects_definite_plural} {verb_plural} {complement}."


def count_clause(scenario: ScenarioTemplate, success: bool = True) -> str:
    """Nebensatz: „wie viele der Halbleiter defekt sind“."""
    complement, verb_plural, _ = scenario.success_predicate if success else scenario.failure_predicate
    return f"wie viele der {scenario.objects_definite_plural} {complement} {verb_plural}"


def join_sentences(*parts: str) -> str:
    return " ".join(part.strip() for part in parts if part and part.strip())


def environment_probability_question(
    scenario: ScenarioTemplate,
    deviation_phrase: str,
) -> str:
    success_genitive_plural = scenario.success_genitive_plural or scenario.success_plural
    return (
        f"Bestimme die Wahrscheinlichkeit, dass die Anzahl der {success_genitive_plural} "
        f"{deviation_phrase} (auf 4 NKS gerundet)."
    )


SCENARIOS: list[ScenarioTemplate] = [
    ScenarioTemplate(
        intro_prefix="Ein Kontrolleur überprüft die Funktionsfähigkeit von Halbleitern.",
        sample_object_plural="Halbleiter",
        objects_definite_plural="Halbleiter",
        success_predicate=("defekt", "sind", "ist"),
        failure_predicate=("funktionsfähig", "sind", "ist"),
        success_plural="defekte Halbleiter",
        failure_plural="funktionsfähige Halbleiter",
        success_event_accusative="einen defekten Halbleiter",
        success_genitive_plural="defekten Halbleiter",
    ),
    ScenarioTemplate(
        intro_prefix="Eine Schaffnerin kontrolliert Fahrscheine in einer Regionalbahn.",
        sample_object_plural="Passagiere",
        objects_definite_plural="Passagiere",
        success_predicate=("keinen gültigen Fahrschein", "haben", "hat"),
        failure_predicate=("einen gültigen Fahrschein", "haben", "hat"),
        success_plural="Passagiere ohne gültigen Fahrschein",
        failure_plural="Passagiere mit gültigem Fahrschein",
        success_event_accusative="einen Passagier ohne gültigen Fahrschein",
    ),
    ScenarioTemplate(
        intro_prefix="Ein Eisstand untersucht Bestellungen mit und ohne Streusel.",
        sample_object_plural="Bestellungen",
        objects_definite_plural="Bestellungen",
        success_predicate=("Streusel", "enthalten", "enthält"),
        failure_predicate=("keine Streusel", "enthalten", "enthält"),
        success_plural="Bestellungen mit Streuseln",
        failure_plural="Bestellungen ohne Streusel",
        success_event_accusative="eine Bestellung mit Streuseln",
    ),
    ScenarioTemplate(
        intro_prefix="Eine Trainerin protokolliert Treffer bei Freiwürfen.",
        sample_object_plural="Freiwürfe",
        objects_definite_plural="Freiwürfe",
        success_predicate=("verwandelt", "werden", "wird"),
        failure_predicate=("nicht verwandelt", "werden", "wird"),
        success_plural="Treffer",
        failure_plural="Fehlwürfe",
        success_event_accusative="einen Treffer",
    ),
    ScenarioTemplate(
        intro_prefix="Eine Personalabteilung wertet Eignungstests von Bewerbern aus.",
        sample_object_plural="Bewerber",
        objects_definite_plural="Bewerber",
        success_predicate=("erfolgreich", "sind", "ist"),
        failure_predicate=("nicht erfolgreich", "sind", "ist"),
        success_plural="erfolgreiche Bewerber",
        failure_plural="nicht erfolgreiche Bewerber",
        success_event_accusative="einen erfolgreichen Bewerber",
        success_genitive_plural="erfolgreichen Bewerber",
    ),
    ScenarioTemplate(
        intro_prefix="Ein Fahrlehrer wertet theoretische Führerscheinprüfungen aus.",
        sample_object_plural="Prüfungen",
        objects_definite_plural="Prüfungen",
        success_predicate=("nicht bestanden", "werden", "wird"),
        failure_predicate=("bestanden", "werden", "wird"),
        success_plural="nicht bestandene Prüfungen",
        failure_plural="bestandene Prüfungen",
        success_event_accusative="eine nicht bestandene Prüfung",
        success_genitive_plural="nicht bestandenen Prüfungen",
    ),
    ScenarioTemplate(
        intro_prefix="Ein Zollbeamter überprüft Turnschuhe auf Fälschungen.",
        sample_object_plural="Turnschuhe",
        objects_definite_plural="Turnschuhe",
        success_predicate=("gefälscht", "sind", "ist"),
        failure_predicate=("echt", "sind", "ist"),
        success_plural="gefälschte Turnschuhe",
        failure_plural="nicht gefälschte Turnschuhe",
        success_event_accusative="einen gefälschten Turnschuh",
        success_genitive_plural="gefälschten Turnschuhe",
    ),
    ScenarioTemplate(
        intro_prefix="Eine Fußballspielerin dokumentiert Torschüsse im Training.",
        sample_object_plural="Torschüsse",
        objects_definite_plural="Torschüsse",
        success_predicate=("das Tor", "verfehlen", "verfehlt"),
        failure_predicate=("ins Tor", "gehen", "geht"),
        success_plural="Fehlschüsse",
        failure_plural="Treffer",
        success_event_accusative="einen Fehlschuss",
    ),
    ScenarioTemplate(
        intro_prefix="Ein Unternehmen erhebt die Zufriedenheit der Mitarbeitenden.",
        sample_object_plural="befragte Mitarbeitende",
        objects_definite_plural="befragten Mitarbeitenden",
        success_predicate=("zufrieden", "sind", "ist"),
        failure_predicate=("unzufrieden", "sind", "ist"),
        success_plural="zufriedene Mitarbeitende",
        failure_plural="unzufriedene Mitarbeitende",
        success_event_accusative="eine zufriedene Person",
        success_genitive_plural="zufriedenen Mitarbeitenden",
    ),
    ScenarioTemplate(
        intro_prefix="Ein Restaurant wertet aus, wie oft vegetarische Gerichte bestellt werden.",
        sample_object_plural="Bestellungen",
        objects_definite_plural="Bestellungen",
        success_predicate=("vegetarisch", "sind", "ist"),
        failure_predicate=("mit Fleisch", "sind", "ist"),
        success_plural="vegetarische Bestellungen",
        failure_plural="Bestellungen mit Fleisch",
        success_event_accusative="eine vegetarische Bestellung",
        success_genitive_plural="vegetarischen Bestellungen",
    ),
    ScenarioTemplate(
        intro_prefix="Eine Gärtnerei überprüft Pflanzen auf Trockenstress.",
        sample_object_plural="Pflanzen",
        objects_definite_plural="Pflanzen",
        success_predicate=("zu trocken", "sind", "ist"),
        failure_predicate=("ausreichend bewässert", "sind", "ist"),
        success_plural="zu trockene Pflanzen",
        failure_plural="ausreichend bewässerte Pflanzen",
        success_event_accusative="eine zu trockene Pflanze",
        success_genitive_plural="zu trockenen Pflanzen",
    ),
    ScenarioTemplate(
        intro_prefix="Ein Onlineshop verkauft Werkzeuge mit Akku und mit Kabel.",
        sample_object_plural="Werkzeuge",
        objects_definite_plural="Werkzeuge",
        success_predicate=("mit Akku betrieben", "werden", "wird"),
        failure_predicate=("mit Kabel betrieben", "werden", "wird"),
        success_plural="Werkzeuge mit Akku",
        failure_plural="Werkzeuge mit Kabel",
        success_event_accusative="ein Werkzeug mit Akku",
    ),
    ScenarioTemplate(
        intro_prefix="Eine IT-Abteilung kontrolliert Geräte auf ausreichenden Virenschutz.",
        sample_object_plural="Computer",
        objects_definite_plural="Computer",
        success_predicate=("keinen ausreichenden Virenschutz", "haben", "hat"),
        failure_predicate=("einen ausreichenden Virenschutz", "haben", "hat"),
        success_plural="Computer ohne ausreichenden Virenschutz",
        failure_plural="Computer mit ausreichendem Virenschutz",
        success_event_accusative="einen Computer ohne ausreichenden Virenschutz",
    ),
    ScenarioTemplate(
        intro_prefix="Eine Manufaktur prüft Glaskrüge auf Kratzer.",
        sample_object_plural="Krüge",
        objects_definite_plural="Krüge",
        success_predicate=("Kratzer", "haben", "hat"),
        failure_predicate=("keine Kratzer", "haben", "hat"),
        success_plural="Krüge mit Kratzern",
        failure_plural="Krüge ohne Kratzer",
        success_event_accusative="einen Krug mit Kratzer",
    ),
    ScenarioTemplate(
        intro_prefix="Eine Plattform wertet Reaktionen auf Produktempfehlungen aus.",
        sample_object_plural="angezeigte Empfehlungen",
        objects_definite_plural="angezeigten Empfehlungen",
        success_predicate=("angeklickt", "werden", "wird"),
        failure_predicate=("nicht angeklickt", "werden", "wird"),
        success_plural="angeklickte Empfehlungen",
        failure_plural="nicht angeklickte Empfehlungen",
        success_event_accusative="eine angeklickte Empfehlung",
        success_genitive_plural="angeklickten Empfehlungen",
    ),
    ScenarioTemplate(
        intro_prefix="Ein Versandhändler legt zufällig ausgewählten Paketen einen Gutschein bei.",
        sample_object_plural="Pakete",
        objects_definite_plural="Pakete",
        success_predicate=("einen Gutschein", "enthalten", "enthält"),
        failure_predicate=("keinen Gutschein", "enthalten", "enthält"),
        success_plural="Pakete mit Gutschein",
        failure_plural="Pakete ohne Gutschein",
        success_event_accusative="ein Paket mit Gutschein",
    ),
    ScenarioTemplate(
        intro_prefix="Ein Verlag prüft Drucke auf Rechtschreibfehler.",
        sample_object_plural="gedruckte Seiten",
        objects_definite_plural="Seiten",
        success_predicate=("Rechtschreibfehler", "enthalten", "enthält"),
        failure_predicate=("keine Rechtschreibfehler", "enthalten", "enthält"),
        success_plural="Seiten mit Rechtschreibfehler",
        failure_plural="fehlerfreie Seiten",
        success_event_accusative="eine Seite mit Rechtschreibfehler",
    ),
    ScenarioTemplate(
        intro_prefix="Ein Labor prüft, ob Wasserproben einen Grenzwert überschreiten.",
        sample_object_plural="Wasserproben",
        objects_definite_plural="Wasserproben",
        success_predicate=("auffällig", "sind", "ist"),
        failure_predicate=("unauffällig", "sind", "ist"),
        success_plural="auffällige Wasserproben",
        failure_plural="unauffällige Wasserproben",
        success_event_accusative="eine auffällige Wasserprobe",
        success_genitive_plural="auffälligen Wasserproben",
    ),
    ScenarioTemplate(
        intro_prefix="Ein Kundendienst erfasst Anfragen, die im Erstkontakt gelöst werden.",
        sample_object_plural="Serviceanfragen",
        objects_definite_plural="Anfragen",
        success_predicate=("im Erstkontakt gelöst", "werden", "wird"),
        failure_predicate=("nicht im Erstkontakt gelöst", "werden", "wird"),
        success_plural="im Erstkontakt gelöste Anfragen",
        failure_plural="nicht im Erstkontakt gelöste Anfragen",
        success_event_accusative="eine im Erstkontakt gelöste Anfrage",
        success_genitive_plural="im Erstkontakt gelösten Anfragen",
    ),
    ScenarioTemplate(
        intro_prefix="Eine Lehrerin kontrolliert, ob die Hausaufgaben ihrer Klasse vollständig sind.",
        sample_object_plural="Hausaufgaben",
        objects_definite_plural="Hausaufgaben",
        success_predicate=("unvollständig", "sind", "ist"),
        failure_predicate=("vollständig", "sind", "ist"),
        success_plural="unvollständige Hausaufgaben",
        failure_plural="vollständige Hausaufgaben",
        success_event_accusative="eine unvollständige Hausaufgabe",
        success_genitive_plural="unvollständigen Hausaufgaben",
    ),
]
