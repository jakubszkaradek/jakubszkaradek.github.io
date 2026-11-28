---
title: Homelab
description: Serwer domowy na Debianie 12 z Docker Compose, około 25 usługami open source, kopiami restic i VPN-em Tailscale.
sidebar:
  order: 2
---

Homelab to projekt prywatny. Nie podaję tu adresów, nazw hostów ani domen.

## Problem

Potrzebowałem serwera, który działa bez przerwy i na którym mogę w praktyce ćwiczyć sieci, kopie zapasowe i zabezpieczanie usług. Dlatego uruchomiłem na nim własne narzędzia: menedżer haseł, archiwum dokumentów, synchronizację plików, RSS i monitoring kamer.

## Moja rola

Stawiam i utrzymuję go ja: konfigurację, sieć, kopie zapasowe i monitoring.

## Stack

Serwerem jest laptop Lenovo, który pracuje 24 godziny na dobę pod Debianem 12. Usługi chodzą w Docker Compose, w 9 stackach, razem około 25 usług open source.

Ruch przyjmuje Caddy jako reverse proxy z wewnętrznym TLS. DNS obsługuje Pi-hole, a mesh VPN Tailscale ze split DNS łączy moje urządzenia z usługami. Dalej są Vaultwarden, Forgejo, Uptime Kuma, ntfy, Paperless-ngx, Syncthing, Navidrome, FreshRSS, SearXNG, code-server, CyberChef i IT-Tools. Napisałem też własny NVR do kamer CCTV razem z watchdogiem, który go pilnuje.

## Architektura

```mermaid
flowchart LR
  C[Moje urządzenia] -->|Tailscale, split DNS| P[Pi-hole]
  C -->|Tailscale| R[Caddy, wewnętrzny TLS]
  R --> S1[Vaultwarden, Forgejo, Paperless-ngx]
  R --> S2[Uptime Kuma, ntfy, FreshRSS]
  R --> S3[Syncthing, Navidrome, SearXNG]
  R --> S4[code-server, CyberChef, IT-Tools]
  NVR[Własny NVR + watchdog] --> K[Kamery CCTV]
  S1 --> BK[Nocny backup restic]
  S2 --> BK
  S3 --> BK
```

Diagram pokazuje podział, nie dokładną listę stacków.

## Decyzje bezpieczeństwa

Do usług wchodzę przez Tailscale, a Caddy szyfruje ruch wewnętrznym TLS. Hasła trzyma Vaultwarden. Kopie zapasowe robi restic co noc. Jest też workflow CI.

Audyt całego środowiska wykrył panel Dockge bez uwierzytelniania. Usunąłem go.

## Wyniki

Serwer działa całą dobę, kopie robią się co noc, a stan usług pokazuje Uptime Kuma. Audyt pokazał, że jeden zapomniany panel bez hasła wystarczy, żeby cała reszta zabezpieczeń nie miała znaczenia.

## Screeny

:::note[Zrzuty ekranu w przygotowaniu]
Tu pojawią się zrzuty paneli, na przykład Uptime Kuma. Pliki wrzucam do `src/assets/screens/homelab/`, po zamazaniu adresów i nazw hostów.
:::

<!-- Odkomentuj i podmień nazwę pliku (ścieżka względem tego pliku):
![Panel monitoringu](../../../assets/screens/homelab/monitoring.png)
-->

## Czego nie pokazuję

Adresów, nazw hostów i konfiguracji sieci. Repozytorium jest prywatne.
