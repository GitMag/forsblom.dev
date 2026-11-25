---
title: Sähköennuste
subtitle: Electricity price forecast
tagline: Finnish spot electricity prices for the coming week, hour by hour, and the cheapest time to run the washing machine.
description: "Sähköennuste: hourly Finnish spot electricity price forecasts 2–7 days ahead, with 80 % ranges, tested on a 20-month backtest. Python, LightGBM, React."
tags: [Forecasting, Machine learning, Web app]
card: featured
group: web
order: 2
stack: [Python, pandas, LightGBM, scikit-learn, React, TypeScript, Vite, vitest, systemd, Home Assistant]
accent: "#eb6834"
why: "I'm on a spot-price contract, and I wanted to know which day this week the laundry is cheapest, not only tomorrow."
diagram:
  inputs:
    - "Day-ahead prices since 2015"
    - "Weather forecasts from three models: ECMWF, ICON and GFS"
    - "Wind and nuclear power, outages, neighbouring areas' prices"
  core:
    - "Features from only what was known at forecast time"
    - "Wind power submodel"
    - "Two LightGBM models and a robust linear level model"
    - "Calibrated 80 % ranges and spike risk"
  outputs:
    - "Public web app: forecast, planner, accuracy"
    - "Home Assistant sensors"
    - "Price tile on my home panel"
history:
  - { date: "2026-11-04", rev: "A", change: "Data: prices since 2015, archived runs of three weather models, generation and neighbouring prices; a walk-forward backtest that retrains every month." }
  - { date: "2026-11-04", rev: "B", change: "Model experiments: wind power submodel, supply features, ensemble, calibrated ranges and cheapest-hour ranking; look-ahead leaks found and fixed." }
  - { date: "2026-11-04", rev: "C", change: "In use: forecasts four times a day on a home server, the web app and Home Assistant sensors." }
  - { date: "2026-11-05", rev: "D", change: "Fault-tolerant runs: a failed data source gives a marked fallback, never a silently wrong forecast; live accuracy log." }
  - { date: "2026-11-25", rev: "E", change: "Public at sahko.forsblom.dev; accuracy page against a naive baseline; data sources listed in the app." }
application: "On a Wednesday: the planner says the laundry is cheapest on Monday night, what it saves, and the delay to set on the machine's timer."
specs:
  - { label: Platform, value: "Phone-first web app; the model runs on a home server" }
  - { label: Accuracy, value: "Backtest 3/2025–11/2026: mean error 26.5 €/MWh, 38 % below a same-hour-last-week guess" }
  - { label: Ranges, value: "The 80 % range held the real price in 84 % of hours" }
  - { label: Forecast, value: "Hourly prices 2–7 days ahead with 80 % ranges, four runs a day" }
  - { label: Hosting, value: "Cloudflare Pages, published after every forecast run" }
  - { label: Language, value: "Finnish" }
  - { label: Status, value: "Live, public" }
  - { label: Built, value: "2026" }
links:
  - label: Open Sähköennuste
    url: https://sahko.forsblom.dev/
code: private
images:
  - src: ./01-forecast.png
    alt: "The forecast screen: the price now, today's and tomorrow's averages with the cheapest three hours, and a warning about an expensive stretch."
    frame: phone
  - src: ./02-week.png
    alt: "The week chart: real prices so far in blue, the forecast in orange with its 80 % range, and the coming days with their average and range."
    frame: phone
  - src: ./03-planner.png
    alt: "The planner: the cheapest time for cooking and laundry in the coming days, the saving, and when to start."
    frame: phone
  - src: ./04-accuracy.png
    alt: "The accuracy page: over the 20-month backtest, the mean error and the cheapest-hours miss against a naive same-hour-last-week guess."
    frame: phone
---

## The problem

On a spot-price contract the price changes every hour, but tomorrow's prices are published only at about two in the
afternoon. To plan the laundry, the dishwasher or the sauna further ahead, you need a forecast, and you need to know how
far to trust it.

## What it does

- An hourly price forecast for the next 2–7 days, with an 80 % range and the chance of a price spike for every hour,
  updated four times a day. Tomorrow's real prices replace the forecast as soon as they are published.
- Warnings for expensive stretches and for days with a high spike risk.
- A planner: for each chore the cheapest start in the coming days, what it saves, the best time if it has to be today,
  and the delay to set on the appliance's timer.
- An accuracy page with the backtest and the live record.
- Home Assistant sensors (the price now, the cheapest three hours, the spike risk) feed the price tile on my home panel.

## How it's built

- Every forecast uses only what was known at 13:00 UTC on the day it was made: weather from model runs already
  published, prices up to the end of tomorrow. The weather archive is a day older than live data, so the backtest is on
  the cautious side.
- The backtest walks forward over 20 months and retrains every month. Mean absolute error 26.5 €/MWh against 43.0 for
  "the same hour a week ago". Picking the day's three cheapest hours from the forecast costs 5.9 €/MWh more than the
  true cheapest three, against 12.3 for the naive guess.
- I hunted look-ahead leaks: weather runs published after the forecast time, a fill step that used the test month's
  median, daylight-saving shifts in the lag features. Fixing them made the numbers worse and honest.
- The live record is the real out-of-sample test. In its first 20 days of use, in November 2026, the mean error was
  42.2 €/MWh against 69.7 for the naive guess: windy, cold weeks make every forecast harder.
- The prices are modelled on an asinh scale with two LightGBM models and a robust linear model for the price level, with
  a wind power submodel fed by three weather models. A calibration layer turns past errors into the 80 % ranges and the
  spike probabilities.
- A failed data source never gives a silently wrong forecast: every run is marked ok, degraded or stale, and the app and
  Home Assistant show it.
- Python and pandas under systemd timers on a home server. After every run the React and TypeScript web app is
  published to Cloudflare Pages with the new forecast.
