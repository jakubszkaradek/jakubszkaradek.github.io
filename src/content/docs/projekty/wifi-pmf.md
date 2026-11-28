---
title: Laboratorium ataków na Wi-Fi
description: Projekt z kursu BBSK, w którym testowałem PMF (802.11w) w Mininet-WiFi. Beacon CSA injection obszedł PMF na hostapd 2.6 i 2.10.
sidebar:
  order: 4
---

Projekt z kursu BBSK, 2025 do 2026, w zespole trzyosobowym. Repozytorium jest publiczne: [jakubszkaradek/bbsk-projekt](https://github.com/jakubszkaradek/bbsk-projekt). Główne publiczne repozytorium zespołu BBSK, poświęcone obejściom izolacji klientów w Wi-Fi (client isolation bypass), jest tutaj: [Client-Isolation-Bypass-Attacks-in-WiFi](https://github.com/Tharon23/Client-Isolation-Bypass-Attacks-in-WiFi).

## Problem

Ochrona ramek zarządzających (PMF, 802.11w) ma zatrzymywać ataki w rodzaju fałszowania deauth. Chcieliśmy sprawdzić w kontrolowanym laboratorium, które ataki PMF naprawdę blokuje, a które przepuszcza.

## Moja rola

Odpowiadałem za testy PMF. Resztę laboratorium robili koledzy z zespołu.

## Stack

Kali Linux, Mininet-WiFi, mac80211_hwsim (wirtualne karty Wi-Fi), hostapd w wersjach 2.6 i 2.10 oraz scapy do budowania własnych ramek.

## Architektura

```mermaid
flowchart LR
  A[Kali: atakujący, scapy] -->|ramki 802.11| M[Mininet-WiFi + mac80211_hwsim]
  M --> AP[hostapd 2.6 lub 2.10, PMF=required]
  AP --- ST[Stacja kliencka]
```

## Decyzje bezpieczeństwa

Wszystkie ataki szły na wirtualne sieci w laboratorium, bez dotykania prawdziwych urządzeń. PMF ustawiłem na `required`, czyli najostrzejszy tryb, żeby test pokazał górną granicę ochrony. Każdy atak powtarzałem na dwóch wersjach hostapd, żeby wynik nie zależał od jednego wydania.

## Wyniki

Przy PMF=required zablokowane zostały fałszowanie deauth i flood SA Query. Obejście znalazłem przez Beacon CSA injection: ten atak ominął PMF na hostapd 2.6 i na 2.10. Ramka beacon ogłasza zmianę kanału, a stacja ją wykonuje, ponieważ beacony nie są objęte tą ochroną.

Wniosek praktyczny: samo włączenie PMF nie zamyka tematu ataków na zarządzanie siecią Wi-Fi.

## Screeny

:::note[Zrzuty ekranu w przygotowaniu]
Tu pojawią się zrzuty z terminala z przebiegiem testów. Pliki wrzucam do `src/assets/screens/wifi-pmf/`.
:::

<!-- Odkomentuj i podmień nazwę pliku (ścieżka względem tego pliku):
![Beacon CSA injection przy PMF=required](../../../assets/screens/wifi-pmf/csa.png)
-->
