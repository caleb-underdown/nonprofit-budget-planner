# Nonprofit Budget Planner

How much enrollment protects reserves?

[Open Nonprofit Budget Planner](https://calebunderdown.com/planner.html) · Private preview, access required

![Nonprofit Budget Planner overview](screenshots/overview.jpg)

## Run locally

From the repository root, run `python -m http.server 8000 --bind 127.0.0.1 --directory dist` and open http://127.0.0.1:8000/. The interface uses HTML, CSS and JavaScript without a build step. Links back to the portfolio require permission.

## Method and findings

The browser model in `dist/planner.js` uses ten monthly tuition payments, per-child supplies, fixed costs and annual payroll. Each program rounds break-even seats up to the next whole child. Combined reserves start at $40,000. Two months of expenses is an illustrative benchmark.

Base enrollment yields a $7,000 surplus, including a $1,000 shortfall at Brook. The enrollment dip turns the combined result into a $14,300 deficit. Verify deposits, staffing needs and transfer restrictions before committing payroll. All programs and assumptions are fictional.

Run `node --test` to check all four presets and reserve amounts. Use the CSV button to inspect the individual budgets.

## Data guide

| Field | Meaning |
| --- | --- |
| Enrollment | Children per program |
| Tuition | Monthly fee per child over ten payments |
| Break-even enrollment | Whole seats needed to cover fixed costs after variable supplies |
| Closing reserves | Opening reserves plus annual surplus or deficit |

## Limitations

The annual model omits cash flow timing. Check classroom capacity and staffing thresholds before assuming extra seats are available.

## Scope

Caleb Underdown developed these portfolio examples with assistance from ChatGPT Sites and Codex for implementation, synthetic data, documentation and validation. The demonstration records contain no employer, church or client data.

[Executive brief](reports/executive-brief.pdf)

![Executive report preview](screenshots/brief.png)
