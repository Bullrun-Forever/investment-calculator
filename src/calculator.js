/**
 * Investment / Compound Interest Calculator
 * Calculates investment growth with monthly compounding and regular contributions.
 *
 * @license MIT
 * @see https://tools.bullrunforever.com/investment-calculator
 */

/**
 * Calculate investment growth with compound interest.
 *
 * @param {Object} params
 * @param {number} params.initialAmount - Starting investment (lump sum)
 * @param {number} params.monthlyContribution - Amount added each month
 * @param {number} params.annualReturn - Expected annual return percentage (e.g., 8 for 8%)
 * @param {number} params.years - Investment period in years
 * @returns {Object} Projection results with yearly breakdown
 */
export function calculateInvestment({
  initialAmount = 0,
  monthlyContribution = 0,
  annualReturn = 8,
  years = 20,
}) {
  if (years <= 0) {
    throw new Error('Investment period must be at least 1 year');
  }

  const rate = annualReturn / 100;
  const monthlyRate = rate / 12;
  const months = years * 12;

  // FV = P(1+r)^n + PMT × [((1+r)^n - 1) / r]
  const futureValueInitial = initialAmount * Math.pow(1 + monthlyRate, months);
  const futureValueContributions =
    monthlyContribution > 0 && monthlyRate > 0
      ? monthlyContribution * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate)
      : monthlyContribution * months;
  const totalValue = futureValueInitial + futureValueContributions;

  const valueWithoutContributions = initialAmount * Math.pow(1 + monthlyRate, months);
  const totalContributions = initialAmount + monthlyContribution * months;
  const totalEarnings = totalValue - totalContributions;

  // Year-by-year breakdown
  const yearlyBreakdown = [];
  let currentBalance = initialAmount;
  let totalContributedSoFar = initialAmount;

  for (let year = 1; year <= years; year++) {
    const yearStartBalance = currentBalance;
    let yearContributions = 0;
    let yearInterest = 0;

    for (let month = 1; month <= 12; month++) {
      const monthInterest = currentBalance * monthlyRate;
      yearInterest += monthInterest;
      currentBalance += monthInterest + monthlyContribution;
      yearContributions += monthlyContribution;
    }

    totalContributedSoFar += yearContributions;

    yearlyBreakdown.push({
      year,
      startingBalance: yearStartBalance,
      contributions: yearContributions,
      interest: yearInterest,
      endingBalance: currentBalance,
      totalContributed: totalContributedSoFar,
      totalEarnings: currentBalance - totalContributedSoFar,
    });
  }

  return {
    totalValue,
    totalContributions,
    totalEarnings,
    valueWithoutContributions,
    contributionImpact: totalValue - valueWithoutContributions,
    yearlyBreakdown,
    returnOnInvestment: totalContributions > 0 ? (totalEarnings / totalContributions) * 100 : 0,
    effectiveAnnualReturn: annualReturn,
  };
}

export default calculateInvestment;
