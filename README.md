# DS – Seitenleisten & Angriffs-Alarm

Zwei Tampermonkey-Skripte für **Die Stämme**. Beide lassen sich unabhängig voneinander installieren und in Tampermonkey einzeln an- und ausschalten.

## Seitenleisten

Die Leisten aus der Dorfübersicht (Deine Truppen, Produktion, Bauschleife, Einheiten, Account-Manager) werden auf allen anderen Seiten links und rechts neben dem Spielbereich angezeigt. Jede Leiste lässt sich ein- und ausklappen, Countdowns laufen live weiter.

**[Seitenleisten installieren](https://github.com/Maltox-DS/ds-seitenleisten/raw/main/ds-seitenleisten.user.js)**

Danach im Spiel einmal pro Dorf die **Dorfübersicht** öffnen, damit die Leisten gespeichert werden.

## Angriffs-Alarm

Bei eingehenden Angriffen erscheint unten ein großer roter Balken, der Tab-Titel blinkt. Mit ✕ lässt er sich wegklicken und taucht wieder auf, sobald neue Angriffe dazukommen.

**[Angriffs-Alarm installieren](https://github.com/Maltox-DS/ds-seitenleisten/raw/main/ds-angriffsalarm.user.js)**

## Installation

1. [Tampermonkey](https://www.tampermonkey.net/) im Browser installieren.
2. Chrome: `chrome://extensions` → Tampermonkey → Details → „Nutzerskripts zulassen“ einschalten.
3. Einen oder beide Links oben öffnen, auf „Installieren“ klicken und den Zugriff auf api.github.com erlauben.

Beide Skripte laden ihren Code immer in der neuesten Version von GitHub. Updates kommen automatisch, spätestens nach 5 Minuten.

## Hinweise

- Die Skripte schicken **keine zusätzlichen Anfragen** an den Spielserver. Die Leisten zeigen den Stand deines letzten Besuchs der Dorfübersicht (pro Dorf gespeichert).
- Der Angriffs-Alarm liest nur den Angriffszähler, den das Spiel ohnehin im Kopf anzeigt.
- Ausschalten: im Tampermonkey-Menü einfach den Schalter beim jeweiligen Skript umlegen.
