"""Szenarien und Satzbausteine der Binomialverteilung.

Jedes Szenario bringt seine Sätze ausformuliert mit; zusammengesetzt werden nur ganze Sätze und die
Ereignisse („Genau 9 der Gäste nehmen Streusel.“). Dazu gehört ein Bereich für p, der zur Sache passt.
"""

import random
from dataclasses import dataclass


@dataclass(frozen=True)
class ScenarioTemplate:
    # Situation mit Trefferwahrscheinlichkeit; Platzhalter {p} („46%“)
    share_sentence: str
    # Dieselbe Situation ohne Trefferwahrscheinlichkeit (p gesucht oder im Diagramm abzulesen)
    setting_sentence: str
    # Anlass und Umfang der Stichprobe; Platzhalter {n}, muss für etwa 30 bis 290 passen
    sample_sentence: str
    # Objekte im Plural nach „der“ („9 der Gäste“), dazu ein einzelnes im Nominativ
    objects: str
    single_object: str
    # Satzaussage je Ausgang: (Ergänzung, Verb Plural, Verb Singular)
    success_predicate: tuple[str, str, str]
    failure_predicate: tuple[str, str, str]
    # Trefferwahrscheinlichkeit in Prozent, kleinster und größter plausibler Wert
    p_range: tuple[int, int]
    # Anlass für kleine Stichproben (bis 30), wenn der übliche dafür zu groß klingt
    small_sample_sentence: str = ""

    def sample(self, n: int | None) -> str:
        if n is None:
            return ""
        small = self.small_sample_sentence if n <= 30 else ""
        return (small or self.sample_sentence).format(n=n)


def sample_p(rng: random.Random, scenario: ScenarioTemplate) -> float:
    return rng.randint(*scenario.p_range) / 100


def percent_text(p: float) -> str:
    return f"{int(round(p * 100))}%"


def join_sentences(*parts: str) -> str:
    return " ".join(part.strip() for part in parts if part and part.strip())


def intro_with_p(scenario: ScenarioTemplate, p: float, n: int | None = None) -> str:
    return join_sentences(
        scenario.share_sentence.format(p=percent_text(p)),
        scenario.sample(n),
    )


def intro_without_p(scenario: ScenarioTemplate, n: int | None = None) -> str:
    return join_sentences(
        scenario.setting_sentence,
        scenario.sample(n),
    )


def random_variable_sentence(scenario: ScenarioTemplate, n_unknown: bool = False, binomial: bool = True) -> str:
    """„Die binomialverteilte Zufallsgröße $X$ gibt an, wie viele der Gäste Streusel nehmen.“"""
    complement, verb_plural, _ = scenario.success_predicate
    kind = "binomialverteilte Zufallsgröße" if binomial else "Zufallsgröße"
    count = "$n$ " if n_unknown else ""
    return f"Die {kind} $X$ gibt an, wie viele der {count}{scenario.objects} {complement} {verb_plural}."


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
    """Ereignis als Satz: „Genau 9 der Gäste nehmen Streusel.“ (quantity z. B. „genau 9“)."""
    quantity = _normalize_quantity(quantity)
    complement, verb_plural, verb_singular = (
        scenario.success_predicate if success else scenario.failure_predicate
    )
    if quantity in ("genau 1", "höchstens 1", "mindestens 1"):
        word = _capitalize(quantity.split()[0])
        return f"{word} {scenario.single_object} {verb_singular} {complement}."
    return f"{_capitalize(quantity)} der {scenario.objects} {verb_plural} {complement}."


def edge_sentence(scenario: ScenarioTemplate, edge_word: str, count: int, success: bool = True) -> str:
    """„Die letzten 3 Gäste nehmen Streusel.“"""
    complement, verb_plural, _ = scenario.success_predicate if success else scenario.failure_predicate
    return f"Die {edge_word} {count} {scenario.objects} {verb_plural} {complement}."


def condition_sentence(scenario: ScenarioTemplate, quantity: str, probability: str) -> str:
    """„Die Wahrscheinlichkeit, dass mindestens 30 der Gäste Streusel nehmen, soll mindestens 80% betragen.“"""
    complement, verb_plural, _ = scenario.success_predicate
    return (
        f"Die Wahrscheinlichkeit, dass {quantity} der {scenario.objects} {complement} {verb_plural}, "
        f"soll {probability} betragen."
    )


def single_clause(scenario: ScenarioTemplate) -> str:
    """„dass ein Gast Streusel nimmt“."""
    complement, _, verb_singular = scenario.success_predicate
    return f"dass {scenario.single_object} {complement} {verb_singular}"


def mean_sentence(scenario: ScenarioTemplate, mean_text: str) -> str:
    """„Im Durchschnitt nehmen 67,5 der Gäste Streusel.“"""
    complement, verb_plural, _ = scenario.success_predicate
    return f"Im Durchschnitt {verb_plural} {mean_text} der {scenario.objects} {complement}."


def mean_question(scenario: ScenarioTemplate) -> str:
    complement, verb_plural, _ = scenario.success_predicate
    return f"Bestimme, wie viele der {scenario.objects} im Durchschnitt {complement} {verb_plural}."


def n_question(scenario: ScenarioTemplate) -> str:
    return f"Bestimme die Anzahl $n$ der {scenario.objects}."


def p_question(scenario: ScenarioTemplate) -> str:
    return f"Bestimme die Wahrscheinlichkeit, {single_clause(scenario)}."


SCENARIOS: list[ScenarioTemplate] = [
    ScenarioTemplate(
        share_sentence="An einem Eisstand nehmen erfahrungsgemäß {p} der Gäste Streusel.",
        setting_sentence="An einem Eisstand können die Gäste Streusel zu ihrem Eis nehmen.",
        sample_sentence="An einem Nachmittag kommen {n} Gäste.",
        objects="Gäste",
        single_object="ein Gast",
        success_predicate=("Streusel", "nehmen", "nimmt"),
        failure_predicate=("keine Streusel", "nehmen", "nimmt"),
        p_range=(35, 60),
        small_sample_sentence="In einer halben Stunde kommen {n} Gäste.",
    ),
    ScenarioTemplate(
        share_sentence="Eine Basketballerin verwandelt {p} ihrer Freiwürfe.",
        setting_sentence="Eine Basketballerin übt Freiwürfe.",
        sample_sentence="Im Training wirft sie {n}-mal.",
        objects="Freiwürfe",
        single_object="ein Freiwurf",
        success_predicate=("in den Korb", "gehen", "geht"),
        failure_predicate=("daneben", "gehen", "geht"),
        p_range=(55, 80),
    ),
    ScenarioTemplate(
        share_sentence="Bei der theoretischen Führerscheinprüfung fallen {p} der Prüflinge durch.",
        setting_sentence="An einer Prüfstelle wird die theoretische Führerscheinprüfung abgenommen.",
        sample_sentence="In einem Monat treten {n} Prüflinge an.",
        objects="Prüflinge",
        single_object="ein Prüfling",
        success_predicate=("die Prüfung nicht", "bestehen", "besteht"),
        failure_predicate=("die Prüfung", "bestehen", "besteht"),
        p_range=(35, 50),
        small_sample_sentence="An einem Vormittag treten {n} Prüflinge an.",
    ),
    ScenarioTemplate(
        share_sentence="In einer Kantine wählen {p} der Gäste das vegetarische Gericht.",
        setting_sentence="In einer Kantine gibt es jeden Mittag auch ein vegetarisches Gericht.",
        sample_sentence="Heute essen dort {n} Gäste.",
        objects="Gäste",
        single_object="ein Gast",
        success_predicate=("das vegetarische Gericht", "wählen", "wählt"),
        failure_predicate=("das vegetarische Gericht nicht", "wählen", "wählt"),
        p_range=(25, 45),
        small_sample_sentence="In den ersten zehn Minuten kommen {n} Gäste.",
    ),
    ScenarioTemplate(
        share_sentence="In einer Bäckerei zahlen {p} der Kunden mit Karte.",
        setting_sentence="In einer Bäckerei kann man bar oder mit Karte zahlen.",
        sample_sentence="An einem Vormittag kommen {n} Kunden.",
        objects="Kunden",
        single_object="ein Kunde",
        success_predicate=("mit Karte", "zahlen", "zahlt"),
        failure_predicate=("bar", "zahlen", "zahlt"),
        p_range=(40, 75),
        small_sample_sentence="In der ersten halben Stunde kommen {n} Kunden.",
    ),
    ScenarioTemplate(
        share_sentence="An einer großen Schule kommen {p} der Jugendlichen mit dem Fahrrad.",
        setting_sentence="An einer großen Schule kommen manche Jugendliche mit dem Fahrrad, andere mit dem Bus oder zu Fuß.",
        sample_sentence="Die Schülerzeitung befragt {n} zufällig ausgewählte Jugendliche.",
        objects="Jugendlichen",
        single_object="ein Jugendlicher",
        success_predicate=("mit dem Fahrrad", "kommen", "kommt"),
        failure_predicate=("nicht mit dem Fahrrad", "kommen", "kommt"),
        p_range=(25, 55),
    ),
    ScenarioTemplate(
        share_sentence="Auf einer Videoplattform werden {p} der Werbeclips übersprungen.",
        setting_sentence="Auf einer Videoplattform kann man Werbeclips überspringen.",
        sample_sentence="Für eine Statistik werden {n} Werbeclips zufällig ausgewählt.",
        objects="Werbeclips",
        single_object="ein Werbeclip",
        success_predicate=("übersprungen", "werden", "wird"),
        failure_predicate=("nicht übersprungen", "werden", "wird"),
        p_range=(60, 85),
    ),
    ScenarioTemplate(
        share_sentence="Bei einem Onlineshop für Schuhe werden {p} der Bestellungen zurückgeschickt.",
        setting_sentence="Bei einem Onlineshop für Schuhe ist die Rücksendung kostenlos.",
        sample_sentence="An einem Tag gehen {n} Bestellungen ein.",
        objects="Bestellungen",
        single_object="eine Bestellung",
        success_predicate=("zurückgeschickt", "werden", "wird"),
        failure_predicate=("behalten", "werden", "wird"),
        p_range=(30, 50),
    ),
    ScenarioTemplate(
        share_sentence="An einem Bahnhof sind erfahrungsgemäß {p} der Züge pünktlich.",
        setting_sentence="An einem Bahnhof wird erfasst, ob die Züge pünktlich sind.",
        sample_sentence="An einem Tag halten dort {n} Züge.",
        objects="Züge",
        single_object="ein Zug",
        success_predicate=("pünktlich", "sind", "ist"),
        failure_predicate=("verspätet", "sind", "ist"),
        p_range=(60, 80),
        small_sample_sentence="An einem Vormittag halten dort {n} Züge.",
    ),
    ScenarioTemplate(
        share_sentence="Der Kundendienst eines Internetanbieters löst {p} der Probleme gleich beim ersten Anruf.",
        setting_sentence="Der Kundendienst eines Internetanbieters löst manche Probleme gleich beim ersten Anruf.",
        sample_sentence="In einer Stunde werden {n} Probleme gemeldet.",
        objects="Probleme",
        single_object="ein Problem",
        success_predicate=("beim ersten Anruf gelöst", "werden", "wird"),
        failure_predicate=("nicht beim ersten Anruf gelöst", "werden", "wird"),
        p_range=(55, 75),
    ),
    ScenarioTemplate(
        share_sentence="In einer Gärtnerei keimen {p} der Paprikasamen in der ersten Woche.",
        setting_sentence="Eine Gärtnerei zieht Paprikapflanzen aus Samen.",
        sample_sentence="Heute werden {n} Samen ausgesät.",
        objects="Samen",
        single_object="ein Samen",
        success_predicate=("in der ersten Woche", "keimen", "keimt"),
        failure_predicate=("nicht in der ersten Woche", "keimen", "keimt"),
        p_range=(60, 80),
    ),
    ScenarioTemplate(
        share_sentence="In einem Sportverein lesen {p} der Mitglieder den Newsletter.",
        setting_sentence="Ein Sportverein verschickt jeden Monat einen Newsletter.",
        sample_sentence="Der Vorstand befragt {n} zufällig ausgewählte Mitglieder.",
        objects="Mitglieder",
        single_object="ein Mitglied",
        success_predicate=("den Newsletter", "lesen", "liest"),
        failure_predicate=("den Newsletter nicht", "lesen", "liest"),
        p_range=(20, 40),
    ),
    ScenarioTemplate(
        share_sentence="In einer Region haben {p} der Menschen die Blutgruppe A.",
        setting_sentence="Bei der Blutspende wird die Blutgruppe bestimmt.",
        sample_sentence="Zu einem Blutspendetermin kommen {n} Personen.",
        objects="Personen",
        single_object="eine Person",
        success_predicate=("die Blutgruppe A", "haben", "hat"),
        failure_predicate=("eine andere Blutgruppe als A", "haben", "hat"),
        p_range=(37, 45),
        small_sample_sentence="In der ersten Stunde eines Blutspendetermins kommen {n} Personen.",
    ),
    ScenarioTemplate(
        share_sentence="In einer Regionalbahn haben {p} der Fahrgäste ein Monatsticket.",
        setting_sentence="In einer Regionalbahn werden die Fahrscheine kontrolliert.",
        sample_sentence="An einem Morgen zeigen {n} Fahrgäste ihren Fahrschein.",
        objects="Fahrgäste",
        single_object="ein Fahrgast",
        success_predicate=("ein Monatsticket", "haben", "hat"),
        failure_predicate=("kein Monatsticket", "haben", "hat"),
        p_range=(40, 70),
    ),
    ScenarioTemplate(
        share_sentence="In einem Kino kaufen {p} der Besucher Popcorn.",
        setting_sentence="In einem Kino gibt es vor dem Film Popcorn zu kaufen.",
        sample_sentence="Zur Abendvorstellung kommen {n} Besucher.",
        objects="Besucher",
        single_object="ein Besucher",
        success_predicate=("Popcorn", "kaufen", "kauft"),
        failure_predicate=("kein Popcorn", "kaufen", "kauft"),
        p_range=(35, 60),
    ),
    ScenarioTemplate(
        share_sentence="In einer Stadt tragen {p} der Radfahrer einen Helm.",
        setting_sentence="In einer Stadt fahren viele ohne Helm Rad.",
        sample_sentence="Bei einer Verkehrszählung werden {n} Radfahrer erfasst.",
        objects="Radfahrer",
        single_object="ein Radfahrer",
        success_predicate=("einen Helm", "tragen", "trägt"),
        failure_predicate=("keinen Helm", "tragen", "trägt"),
        p_range=(30, 50),
    ),
    ScenarioTemplate(
        share_sentence="Eine Wetter-App hat ein helles und ein dunkles Design. Das dunkle verwenden {p} der Nutzer.",
        setting_sentence="Eine Wetter-App hat ein helles und ein dunkles Design.",
        sample_sentence="Für eine Auswertung werden {n} Nutzer zufällig ausgewählt.",
        objects="Nutzer",
        single_object="ein Nutzer",
        success_predicate=("das dunkle Design", "verwenden", "verwendet"),
        failure_predicate=("das helle Design", "verwenden", "verwendet"),
        p_range=(50, 80),
    ),
    ScenarioTemplate(
        share_sentence="Auf einem Schulfest gewinnt man am Glücksrad mit einer Wahrscheinlichkeit von {p}.",
        setting_sentence="Auf einem Schulfest kann man am Glücksrad gewinnen.",
        sample_sentence="Das Rad wird {n}-mal gedreht.",
        objects="Drehungen",
        single_object="eine Drehung",
        success_predicate=("einen Gewinn", "bringen", "bringt"),
        failure_predicate=("keinen Gewinn", "bringen", "bringt"),
        p_range=(20, 40),
    ),
    ScenarioTemplate(
        share_sentence="In einem Hotel ist bei {p} der Buchungen das Frühstück dabei.",
        setting_sentence="In einem Hotel kann man das Frühstück dazubuchen.",
        sample_sentence="Im Mai gehen {n} Buchungen ein.",
        objects="Buchungen",
        single_object="eine Buchung",
        success_predicate=("das Frühstück", "enthalten", "enthält"),
        failure_predicate=("kein Frühstück", "enthalten", "enthält"),
        p_range=(55, 80),
        small_sample_sentence="An einem Tag gehen {n} Buchungen ein.",
    ),
    ScenarioTemplate(
        share_sentence="Ein Paketdienst stellt {p} der Pakete beim ersten Versuch zu.",
        setting_sentence="Ein Paketdienst trifft nicht immer jemanden zu Hause an.",
        sample_sentence="Eine Fahrerin liefert heute {n} Pakete aus.",
        objects="Pakete",
        single_object="ein Paket",
        success_predicate=("beim ersten Versuch zugestellt", "werden", "wird"),
        failure_predicate=("nicht beim ersten Versuch zugestellt", "werden", "wird"),
        p_range=(60, 80),
        small_sample_sentence="In einer Straße liefert eine Fahrerin heute {n} Pakete aus.",
    ),
]
