---
title: CTF dla chatbota LLM
description: Projekt zespołowy z kursu AI Exploration na AGH, czyli Red/Blue CTF wokół chatbota firmy audio. Odpowiadam za backend i zabezpieczenia.
sidebar:
  order: 3
---

Projekt z kursu AI Exploration na AGH, od 2026 roku do teraz. Pracujemy w trzy osoby. Repozytorium jest prywatne.

## Problem

Chatbot firmy z branży sprzętu nagłośnieniowego (fikcyjnej) musi odpowiadać klientom i jednocześnie nie dać się namówić do zdradzenia tego, czego zdradzać nie powinien. Zadanie ma dwie strony. Blue Team zabezpiecza chatbota, a Red Team próbuje go złamać. W CTF jest 10 flag, które trzeba wyciągnąć z systemu. Później dochodzi faza Red Team, w której atakujemy chatbota innej grupy.

## Moja rola

Jestem Backend & AI Security Lead. Napisałem bramę w FastAPI, filtry wejścia i wyjścia przeciw prompt injection, tokeny HMAC, integrację z LiteLLM i Ollamą oraz pipeline do red teamingu. Flagi i bazę danych zrobił Bartek z mojego zespołu.

## Stack

FastAPI, LiteLLM, Ollama, llm-guard, wyrażenia regularne, tokeny HMAC.

## Architektura

```mermaid
flowchart LR
  U[Użytkownik lub atakujący] --> GW[Brama FastAPI + tokeny HMAC]
  GW --> IN[Filtr wejścia: regex + klasyfikator llm-guard]
  IN --> L[LiteLLM]
  L --> O[Ollama, model lokalny]
  O --> OUT[Filtr wyjścia]
  OUT --> GW
  RT[Pipeline red teamingu] -->|automatyczne ataki| GW
```

## Decyzje bezpieczeństwa

Filtr wejścia ma dwie warstwy. Wyrażenia regularne tanio odrzucają znane schematy prompt injection, a klasyfikator z llm-guard łapie to, co regexy przepuszczą. Odpowiedź modelu przechodzi jeszcze przez filtr wyjścia, bo zła odpowiedź jest problemem niezależnie od tego, jak dostała się do modelu. Dostęp do bramy chronią tokeny HMAC. Pipeline red teamingu pozwala sprawdzać zabezpieczenia seryjnie po każdej zmianie, zamiast ręcznie klikać po jednym ataku.

## Wyniki

Gotowa brama z filtrami po obu stronach modelu i pipeline, którym testujemy obronę. Projekt trwa, więc nie podaję tu wyników z fazy Red Team przeciwko innej grupie.

## Screeny

:::note[Zrzuty ekranu w przygotowaniu]
Tu pojawią się zrzuty z rozmów z chatbotem i z pipeline'u red teamingu, bez sekretów i tokenów. Pliki wrzucam do `src/assets/screens/llm-ctf/`.
:::

<!-- Odkomentuj i podmień nazwę pliku (ścieżka względem tego pliku):
![Odrzucona próba prompt injection](../../../assets/screens/llm-ctf/odrzucony-prompt.png)
-->

## Czego nie pokazuję

Kodu, flag i konfiguracji. Repozytorium jest prywatne, a flagi przestałyby być flagami.
