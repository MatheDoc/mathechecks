from dataclasses import dataclass


@dataclass
class Task:
    einleitung: str
    fragen: list[str]
    antworten: list[str]
    visual: dict | None = None
    # Arbeitsauftrag für Eingaben in der Darstellung (visual.spec.felder), z. B. „Vervollständige die
    # Vier-Felder-Tafel.“; erscheint als erste Teilaufgabe ohne Eingabe, nicht in der Einleitung.
    auftrag: str | None = None

    def to_dict(self) -> dict:
        payload = {
            "einleitung": self.einleitung,
            "fragen": self.fragen,
            "antworten": self.antworten,
        }
        if self.auftrag:
            payload["auftrag"] = self.auftrag
        if self.visual is not None:
            payload["visual"] = self.visual
        return payload
