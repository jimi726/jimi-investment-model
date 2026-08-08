# Jimi Investment Model

A Google Sheets + Google Apps Script based investment planning and compound growth simulator.

> Build long-term wealth scenarios, compare multiple annual return assumptions, and visualize your financial milestones.

---

## Features

### Dashboard

- Initial Asset
- Initial Year
- Investment Schedule
- Multiple Annual Return Scenarios

### Growth Engine

Simulate asset growth from 2026–2060.

Features:

- Compound growth
- Recurring investment cycle
- Multi-scenario comparison
- Automatic recalculation

### Analysis

Automatically summarizes:

- Final Asset
- Total Contribution
- Total Profit

### Milestone

Automatically calculates the first year reaching:

- NT$3 Million
- NT$5 Million
- NT$10 Million
- NT$20 Million
- NT$30 Million
- NT$50 Million

### Charts

Automatically generates:

- Asset Growth Curve
- Multi-Scenario Comparison

---

# Project Structure

```
apps-script/

├── Main.gs
├── Dashboard.gs
├── Growth.gs
├── Analysis.gs
├── Milestone.gs
├── Charts.gs
└── Format.gs
```

---

# Workflow

```
Dashboard
      │
      ▼
Growth Engine
      │
      ▼
Analysis
      │
      ▼
Milestone
      │
      ▼
Charts
```

---

# Installation

1. Create a new Google Spreadsheet.

2. Open

```
Extensions
→ Apps Script
```

3. Create the following files.

```
Main.gs
Dashboard.gs
Growth.gs
Analysis.gs
Milestone.gs
Charts.gs
Format.gs
```

4. Copy the corresponding source code.

5. Run

```javascript
buildJimiInvestmentModel()
```

---

# Current Version

## v1.5 Stable

Completed:

- Dashboard
- Growth Engine
- Analysis
- Milestone
- Charts

---

# Roadmap

## v2.0

Dashboard 2.0

- Configurable investment settings
- Configurable investment period
- Dynamic return scenarios

---

## v2.1

Monthly DCA

- Monthly contribution simulation
- Flexible contribution schedule

---

## v2.2

Inflation

- Real purchasing power
- Inflation-adjusted asset value

---

## v2.3

FIRE

- FIRE target
- Retirement age estimation
- 4% Rule

---

## v2.4

Monte Carlo Simulation

Random market return simulation.

- Bull Market
- Bear Market
- Sideways Market

Risk distribution analysis.

---

## v2.5

AI Advisor

Interactive investment assistant.

Example:

> What happens if I invest an extra NT$5,000 every month?

or

> When can I reach financial independence?

---

# Technologies

- Google Sheets
- Google Apps Script
- JavaScript (ES6)

---

# License

MIT License

---

# Author

Jimi

Built with Google Apps Script for long-term investment planning.
