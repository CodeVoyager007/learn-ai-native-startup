import { describe, expect, it } from 'vitest';
import { costOneJob, type JobInputs, type Label } from './model';

const ALLOWED_LABELS: Label[] = ['measured', 'quoted', 'guessed'];

// Test fixtures only: hand-worked numbers used to check the arithmetic.
// They are not venture assumptions from SPEC.md.
function baseInputs(): JobInputs {
  return {
    workKinds: [
      {
        name: 'Read bill photo',
        itemsPerMonth: 4,
        tokensInPerItem: 10_000,
        tokensOutPerItem: 1_000,
        model: 'vision',
        label: 'guessed',
      },
      {
        name: 'Match unmatched names',
        itemsPerMonth: 12,
        tokensInPerItem: 500,
        tokensOutPerItem: 100,
        model: 'text',
        label: 'guessed',
      },
      {
        name: 'Owner replies',
        itemsPerMonth: 15,
        tokensInPerItem: 200,
        tokensOutPerItem: 100,
        model: 'text',
        label: 'guessed',
      },
    ],
    modelPrices: {
      usdToPkr: {
        rate: 1,
        source: 'test fixture (unit rate, not a venture assumption)',
        readOn: '2026-12-22',
        label: 'quoted',
      },
      vision: {
        inputPerMillion: 1,
        outputPerMillion: 2,
        label: 'quoted',
        readOn: '2026-12-22',
      },
      text: {
        inputPerMillion: 0.5,
        outputPerMillion: 1,
        label: 'quoted',
        readOn: '2026-12-22',
      },
    },
    runtimePerMonth: 0.0448,
    runtimeLabel: 'guessed',
    reviewLines: [
      { name: 'Flagged bill lines', minutesPerMonth: 24, label: 'guessed' },
      { name: 'Unmatched medicine names', minutesPerMonth: 12, label: 'guessed' },
      { name: 'Monthly expiry-loss report', minutesPerMonth: 15, label: 'guessed' },
      { name: 'Unmatched owner replies', minutesPerMonth: 3, label: 'guessed' },
    ],
    reviewerHourlyRate: 60,
    reviewerRateLabel: 'guessed',
    pricePerResult: 60,
    priceLabel: 'guessed',
  };
}

describe('cost model for one month of expiry tracking for one shop', () => {
  it('1. sums the parts of one job and labels every input', () => {
    const result = costOneJob(baseInputs());

    // Hand-worked:
    // Read bill photo:   4 × (10,000/1M × 1 + 1,000/1M × 2)   = 0.048
    // Match names:      12 × (500/1M × 0.5 + 100/1M × 1)      = 0.0042
    // Owner replies:    15 × (200/1M × 0.5 + 100/1M × 1)      = 0.003
    // Model total                                               = 0.0552
    // Runtime                                                   = 0.0448
    // Review: 54 min × (60/hour ÷ 60 min)                       = 54
    // Total cost                                                = 54.1
    // Contribution at price 60                                  = 5.9
    expect(result.modelCostByKind['Read bill photo']).toBeCloseTo(0.048, 10);
    expect(result.modelCostByKind['Match unmatched names']).toBeCloseTo(0.0042, 10);
    expect(result.modelCostByKind['Owner replies']).toBeCloseTo(0.003, 10);
    expect(result.modelCost).toBeCloseTo(0.0552, 10);
    expect(result.runtimeCost).toBeCloseTo(0.0448, 10);
    expect(result.reviewMinutes).toBe(54);
    expect(result.reviewCost).toBeCloseTo(54, 10);
    expect(result.totalCost).toBeCloseTo(54.1, 10);
    expect(result.contribution).toBeCloseTo(5.9, 10);

    const expectedLabeledInputs = [
      'work:Read bill photo',
      'work:Match unmatched names',
      'work:Owner replies',
      'price:vision',
      'price:text',
      'runtime',
      'review:Flagged bill lines',
      'review:Unmatched medicine names',
      'review:Monthly expiry-loss report',
      'review:Unmatched owner replies',
      'reviewerHourlyRate',
      'pricePerResult',
    ];
    const labelsByName = new Map(result.inputLabels.map((entry) => [entry.name, entry.label]));

    for (const name of expectedLabeledInputs) {
      expect(labelsByName.has(name)).toBe(true);
      expect(ALLOWED_LABELS).toContain(labelsByName.get(name));
    }
  });

  it('2. shows a negative Contribution I when the price is below cost', () => {
    const inputs = baseInputs();
    inputs.pricePerResult = 50; // below the hand-worked cost of 54.1

    const result = costOneJob(inputs);

    expect(result.totalCost).toBeCloseTo(54.1, 10);
    expect(result.contribution).toBeCloseTo(-4.1, 10);
    expect(result.contribution).toBeLessThan(0);
  });

  it('3. changes only the lines affected when one assumption changes', () => {
    const base = costOneJob(baseInputs());

    // Change one review assumption: Flagged bill lines 24 -> 48 minutes.
    const moreReviewInputs = baseInputs();
    moreReviewInputs.reviewLines[0].minutesPerMonth = 48;
    const moreReview = costOneJob(moreReviewInputs);

    expect(moreReview.modelCostByKind).toEqual(base.modelCostByKind);
    expect(moreReview.modelCost).toBeCloseTo(base.modelCost, 10);
    expect(moreReview.runtimeCost).toBeCloseTo(base.runtimeCost, 10);
    expect(moreReview.reviewMinutes).toBe(78);
    expect(moreReview.reviewCost).toBeCloseTo(78, 10);
    expect(moreReview.totalCost).toBeCloseTo(78.1, 10);
    expect(moreReview.contribution).toBeCloseTo(-18.1, 10);

    // Change one volume assumption: Read bill photo items 4 -> 8 per month.
    const moreBillsInputs = baseInputs();
    moreBillsInputs.workKinds[0].itemsPerMonth = 8;
    const moreBills = costOneJob(moreBillsInputs);

    expect(moreBills.modelCostByKind['Read bill photo']).toBeCloseTo(0.096, 10);
    expect(moreBills.modelCostByKind['Match unmatched names']).toBeCloseTo(0.0042, 10);
    expect(moreBills.modelCostByKind['Owner replies']).toBeCloseTo(0.003, 10);
    expect(moreBills.modelCost).toBeCloseTo(0.1032, 10);
    expect(moreBills.runtimeCost).toBeCloseTo(base.runtimeCost, 10);
    expect(moreBills.reviewMinutes).toBe(base.reviewMinutes);
    expect(moreBills.reviewCost).toBeCloseTo(base.reviewCost, 10);
    expect(moreBills.totalCost).toBeCloseTo(54.148, 10);
    expect(moreBills.contribution).toBeCloseTo(5.852, 10);
  });
});
