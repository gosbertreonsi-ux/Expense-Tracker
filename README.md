# Expense Tracker

A lightweight browser-based expense tracker built with HTML, CSS and vanilla JavaScript. Add and delete expenses and calculate the running total. No backend, database or account system.

## Architecture

```mermaid
flowchart LR
    U[User] --> H[index.html / inputs]
    H --> J[script.js / event handlers]
    J --> A[In-memory expenses array]
    A --> R[renderExpenses]
    A --> T[updateTotal]
    R --> D[DOM expense list]
    T --> D2[DOM total]
    C[style.css] --> H
```

## Actual folder structure

```text
Expense-Tracker/
├── .vscode/
│   └── settings.json
├── index.html
├── script.js
├── style.css
└── README.md
```

## System flow

```mermaid
flowchart TD
    U[Click Add or press Enter in amount field] --> P[Read name and convert amount to Number]
    P --> V{Name and amount truthy?}
    V -->|No| X[Return without feedback]
    V -->|Yes| A[Append expense with timestamp ID]
    A --> C[Clear inputs]
    C --> R[Render list and sum amounts]
    R --> D[Delete button]
    D --> F[Filter array by ID]
    F --> R
```

## Data model

Each expense contains id (Date.now timestamp), name (string) and amount (number). The total is computed with Array.reduce. Data is held in memory and lost on reload. Currency display is hardcoded to dollars.

## Run locally

No dependency installation or build step is needed. From the repository folder in PowerShell:

```powershell
Start-Process .\index.html
```

Alternatively use a local static server (if Python is installed):

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Open http://localhost:8000. No verified public deployment URL.

## Security and engineering audit

- High: user-controlled names are interpolated into innerHTML, creating a DOM injection/XSS risk. Render text with textContent and attach event listeners programmatically.
- High: no persistence; reload loses expenses.
- Amount validation accepts negative numbers and does not explicitly reject nonfinite values. Define positive finite amount rules and display validation feedback.
- Floating-point arithmetic can produce inaccurate currency totals; use integer minor units or decimal arithmetic.
- Date.now IDs may collide; use collision-resistant IDs.
- Duplicate add logic in click and Enter handlers; consolidate into one form submit handler.
- Repeated delete button IDs violate HTML uniqueness; use a class.
- Remove expense data logging; add accessible input labels, visible focus indicators and responsive layout checks.

## Testing and deployment

Manual verification: add and delete expenses, check totals, reject invalid amounts, test decimal rounding, verify keyboard navigation and mobile layout, and confirm input is rendered as text after fixing DOM injection. No automated test framework or CI is present in the inspected tree. Static hosting is possible after repairs and verification.

## Screenshots and evidence

Capture genuine screenshots of the empty tracker, populated list and updated total after deletion. No runtime tests, screenshots or deployment checks were performed in this source inspection. Application code is unchanged.
