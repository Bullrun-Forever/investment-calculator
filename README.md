# Investment Calculator

**Free, open-source compound interest calculator with monthly contributions and year-by-year projections.**

Calculate how your investments grow over time with compound interest, regular contributions, and customizable return rates.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-tools.bullrunforever.com-gold?style=for-the-badge)](https://tools.bullrunforever.com/investment-calculator)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)

---

## Try the Full Version

**[Use the Investment Calculator on BullRun Forever Tools](https://tools.bullrunforever.com/investment-calculator)** — includes interactive charts, scenario comparison, CSV export, and dark mode.

---

## Features

- Compound interest with monthly compounding
- Lump sum + recurring monthly contributions
- Year-by-year growth breakdown
- Compare growth with vs. without contributions
- Return on investment (ROI) calculation
- Rule of 72 doubling time
- Zero dependencies — pure JavaScript math

---

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:5173` to use the calculator locally.

---

## The Math

### Core Formula

The future value of an investment with regular contributions:

```
FV = P(1 + r)^n + PMT × [((1 + r)^n - 1) / r]
```

Where:
- **FV** = Future value
- **P** = Principal (initial investment)
- **r** = Monthly interest rate (annual rate / 12 / 100)
- **n** = Total months (years × 12)
- **PMT** = Monthly contribution

### Part 1: Initial Investment Growth

```
FV_initial = P × (1 + r)^n
```

**Example:** $10,000 at 8% for 10 years
```
r = 8 / 12 / 100 = 0.006667
n = 10 × 12 = 120

FV = $10,000 × (1.006667)^120 = $22,196.40
```

### Part 2: Monthly Contributions Growth

```
FV_contributions = PMT × [((1 + r)^n - 1) / r]
```

**Example:** $500/month at 8% for 10 years
```
FV = $500 × [((1.006667)^120 - 1) / 0.006667] = $91,473.12
```

### Combined Total

```
Total = $22,196.40 + $91,473.12 = $113,669.52
Total Contributed = $10,000 + ($500 × 120) = $70,000
Total Earnings = $113,669.52 - $70,000 = $43,669.52
```

### Full Walkthrough

**Inputs:**
- Initial: $5,000
- Monthly: $300
- Return: 7%
- Period: 20 years

```
Monthly Rate: 7 / 12 / 100 = 0.005833
Total Months: 20 × 12 = 240

Initial Growth:       $5,000 × (1.005833)^240  = $20,187.67
Contribution Growth:  $300 × [((1.005833)^240 - 1) / 0.005833] = $156,247.80

Total Future Value:   $176,435.47
Total Contributed:    $5,000 + ($300 × 240) = $77,000
Total Earnings:       $99,435.47
ROI:                  129.14%
```

### The Rule of 72

Quick estimate for how long it takes to double your money:

```
Years to Double ≈ 72 / Annual Return Rate
```

| Return Rate | Years to Double |
|-------------|----------------|
| 6% | 12 years |
| 8% | 9 years |
| 10% | 7.2 years |
| 12% | 6 years |

### Key Formulas

| Calculation | Formula |
|-------------|---------|
| Future Value (full) | `P(1+r)^n + PMT×[((1+r)^n-1)/r]` |
| Lump Sum Only | `P(1+r)^n` |
| Contributions Only | `PMT×[((1+r)^n-1)/r]` |
| Monthly Rate | `annualRate / 12 / 100` |
| Total Months | `years × 12` |
| Total Contributions | `initial + (monthly × months)` |
| Total Earnings | `futureValue - totalContributions` |
| ROI | `(earnings / contributions) × 100` |

---

## Usage (JavaScript)

```javascript
import { calculateInvestment } from './src/calculator.js';

const result = calculateInvestment({
  initialAmount: 10000,
  monthlyContribution: 500,
  annualReturn: 8,
  years: 20
});

console.log(result.totalValue);          // Future value
console.log(result.totalEarnings);       // Interest earned
console.log(result.contributionImpact);  // Extra value from monthly contributions
console.log(result.yearlyBreakdown);     // Year-by-year data
```

### Output Object

```javascript
{
  totalValue: number,               // Final portfolio value
  totalContributions: number,       // Total money invested
  totalEarnings: number,            // Interest earned
  valueWithoutContributions: number, // Growth of initial only
  contributionImpact: number,       // Extra value from contributions
  returnOnInvestment: number,       // ROI percentage
  yearlyBreakdown: [
    {
      year: number,
      startingBalance: number,
      contributions: number,        // That year's contributions
      interest: number,             // That year's interest earned
      endingBalance: number,
      totalContributed: number,
      totalEarnings: number
    }
  ]
}
```

---

## The Power of Compound Interest

Albert Einstein reportedly called compound interest the "eighth wonder of the world." Here's why:

### $100/month for 30 years at 8%

| Method | Total Invested | Earnings | Final Value |
|--------|---------------|----------|-------------|
| Simple Interest | $36,000 | $86,400 | $122,400 |
| Compound Interest | $36,000 | $113,283 | $149,283 |

Compounding earns **$26,883 more** (22% extra) by earning returns on your returns.

### Starting Early vs. Starting Late

**Goal:** $1,000,000 at retirement

| Start Age | Monthly Needed | Total Contributed | Earnings |
|-----------|---------------|-------------------|----------|
| 25 (40 years) | $286 | $137,280 | $868,988 |
| 35 (30 years) | $671 | $241,560 | $758,440 |
| 45 (20 years) | $1,051 | $252,240 | $753,499 |

Starting at 25 requires **less than 1/3** the monthly contribution of starting at 45.

---

## FAQ

**What is a good rate of return?**
The S&P 500 has historically averaged ~10% before inflation (~7% after). Use 7-8% for conservative long-term planning.

**How much should I invest monthly?**
Financial experts recommend 10-20% of gross income. Start with what you can afford — consistency matters more than amount.

**What is dollar-cost averaging?**
Investing a fixed amount at regular intervals regardless of market conditions. Reduces volatility risk and removes emotion from investing.

**Lump sum or spread it out?**
Lump sum beats DCA about 2/3 of the time statistically, but DCA provides psychological comfort. Best approach: invest what you have now, set up automatic monthly contributions.

---

## More Free Financial Tools

This calculator is part of the **[BullRun Forever Toolkit](https://tools.bullrunforever.com)** — 16 free financial calculators including:

- [Roth IRA Calculator](https://tools.bullrunforever.com/roth-ira-calculator) — Tax-free retirement growth
- [401(k) Calculator](https://tools.bullrunforever.com/401k-calculator) — Employer match & retirement
- [Freedom Number Calculator](https://tools.bullrunforever.com/freedom-number) — FIRE number & 4% rule
- [Net Worth Calculator](https://tools.bullrunforever.com/net-worth-calculator) — Track your total net worth
- [Debt Strategy Planner](https://tools.bullrunforever.com/debt-strategy) — Snowball vs. avalanche

---

## License

MIT License — use freely in your own projects.

---

## Disclaimer

This calculator is for educational and informational purposes only. It is not financial or investment advice. Past performance does not guarantee future results. Consult a qualified financial advisor for personalized recommendations.

---

<p align="center">
  <strong>Built by <a href="https://bullrunforever.com">BullRun Forever</a></strong><br/>
  Free financial tools for everyone.
</p>
