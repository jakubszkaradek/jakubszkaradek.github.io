---
title: Głośniej
description: Produkcyjna platforma operacyjna dla firmy eventowej i AV, używana codziennie przez 15 do 20 osób.
sidebar:
  order: 1
---

Głośniej działa produkcyjnie pod adresem glosniej.com.pl. Repozytorium jest prywatne.

## Problem

Firma eventowa i AV musi ogarniać naraz grafik wydarzeń, sprzęt, wynajem, salę prób i rozliczanie godzin pracy. Głośniej zbiera to w jednym miejscu: harmonogram wydarzeń, magazyn sprzętu z rezerwacjami, wypożyczalnię, rezerwacje sali prób i raporty godzin pracy. Codziennie korzysta z niego 15 do 20 osób.

## Moja rola

Aplikację piszę z pomocą agentów programistycznych (Claude Code). Mówię o tym wprost, bo to część mojego sposobu pracy. Agent pisze kod, a ja odpowiadam za architekturę, przegląd zmian, wdrożenia i bezpieczeństwo. To ja decyduję, co trafia na produkcję, i ja ponoszę za to odpowiedzialność.

## Stack

Frontend: React 19, Vite, Tailwind, React Query, PWA. Backend: Supabase (PostgreSQL, Auth, Storage, polityki RLS) i 14 funkcji Edge w Deno i TypeScripcie. Funkcje synchronizują Google Calendar, wysyłają powiadomienia mailowe, zakładają i usuwają użytkowników, obsługują asystenta AI do wydarzeń i generują tygodniowe oraz miesięczne raporty godzin.

Do tego 58 migracji SQL od grudnia 2024, CI/CD w GitHub Actions (lint, Vitest z około 678 testami, build, wdrożenie przez FTPS), codzienny backup bazy, Sentry i SonarQube.

## Architektura

```mermaid
flowchart LR
  U[Użytkownicy: PWA w React]
  subgraph SB[Supabase]
    A[Auth + JWT]
    D[(PostgreSQL + RLS)]
    ST[Storage]
    E[14 funkcji Edge, Deno]
  end
  U --> A
  U --> D
  U --> ST
  E --> D
  E --> G[Google Calendar]
  E --> M[Powiadomienia e-mail]
  GH[GitHub Actions] -->|lint, testy, build| H[Hosting przez FTPS]
  GH -->|codzienny backup| B[Kopia bazy]
  U -.->|błędy| SE[Sentry]
```

## Decyzje bezpieczeństwa

Dostęp do danych pilnują polityki RLS w PostgreSQL, a nie samo ukrywanie przycisków w interfejsie. Migracja `prevent_role_self_promote` zamknęła dziurę, przez którą użytkownik mógł sam podnieść sobie rolę. Wspólny kod autoryzacji w funkcjach Edge waliduje JWT.

Zrobiłem też audyt własnego kodu i znalazłem w nim 47 problemów. 28 listopada 2026 zabezpieczyłem otwarty cors-proxy, który groził SSRF: teraz wymaga JWT pracownika i przepuszcza tylko hosty z listy dozwolonych. W funkcji invite-user dodałem wycofywanie osieroconych kont, czyli sprzątanie po zaproszeniu, które nie doszło do końca.

## Wyniki

System działa na produkcji i używa go 15 do 20 osób dziennie. Każda zmiana przechodzi lint, około 678 testów i build, zanim trafi na serwer. Baza ma codzienną kopię zapasową.

## Screeny

:::note[Zrzuty ekranu w przygotowaniu]
Tu pojawią się zrzuty z aplikacji z zamazanymi danymi. Pliki wrzucam do `src/assets/screens/glosniej/`.
:::

<!-- Odkomentuj i podmień nazwę pliku (ścieżka względem tego pliku):
![Harmonogram wydarzeń](../../../assets/screens/glosniej/harmonogram.png)
-->

## Czego nie pokazuję

Kodu, bo repozytorium jest prywatne.
