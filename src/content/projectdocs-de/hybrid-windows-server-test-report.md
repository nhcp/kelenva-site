---
project: "hybrid-windows-server"
title: "Test- und Fehlerbericht"
summary: "Testergebnisse und die drei Störfälle."
order: 2
updated: 2026-12-15
---
### DNS und DHCP

Ergebnis: PASS (Abb. 1–2).

### Organisationseinheiten und UPN-Suffix

Ergebnis: PASS (Abb. 3–4).

### Vorprüfung und Entra Connect

Ergebnis: PASS (Abb. 5–8).

### Prüfung der Synchronisierung

Ergebnis: PASS (Abb. 9–11).

### Self-Service-Kennwortzurücksetzung

Ergebnis: PASS (Abb. 12–13).

### Gruppenrichtlinien und Dateizugriff

Ergebnis: PASS (Abb. 14–16).

<h3 id="troubleshooting">Störfälle</h3>

#### BF-01: Benutzer mit falschem Anmeldenamen synchronisiert

Änderung: Ein Testbenutzer erhielt ein UPN-Suffix, das in Entra ID keine verifizierte Domäne ist.

Ursache: Das Suffix passte zu keiner verifizierten Domäne, daher verwendete Entra ID die onmicrosoft.com-Adresse.

Untersuchung: Benutzerliste in Entra ID und UPN im Active Directory.

Behebung und Prüfung: Suffix korrigiert, Delta-Synchronisierung ausgeführt und Anmeldenamen in Entra ID geprüft.

#### BF-02: Änderungen kamen nicht mehr in der Cloud an

Änderung: Der Dienst ADSync wurde angehalten.

Ursache: Der Dienst, der die Synchronisierung ausführt, lief nicht.

Untersuchung: Dienststatus und Zeitpunkt der letzten Synchronisierung.

Behebung und Prüfung: Dienst gestartet, Delta-Synchronisierung ausgeführt und Änderung in Entra ID bestätigt.

#### BF-03: Benutzer aus Entra ID verschwunden

Änderung: Ein Benutzer wurde aus der synchronisierten Organisationseinheit verschoben.

Ursache: Ein Objekt außerhalb des Synchronisierungsbereichs gilt in der Cloud als gelöscht.

Untersuchung: Gelöschte Benutzer in Entra ID und Speicherort im Active Directory.

Behebung und Prüfung: Benutzer zurückverschoben, Delta-Synchronisierung ausgeführt und Konto als aktiv bestätigt.
