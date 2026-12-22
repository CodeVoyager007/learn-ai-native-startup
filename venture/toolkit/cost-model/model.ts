// Cost model for one month of expiry tracking for one independent medical store (v1).
// All costs are in PKR. Model prices are quoted in USD per million tokens and
// converted to PKR using the single USD-to-PKR rate held in the prices object.

export type Label = 'measured' | 'quoted' | 'guessed';

const ALLOWED_LABELS: readonly Label[] = ['measured', 'quoted', 'guessed'];

export interface ModelPrice {
  /** USD per 1,000,000 input tokens. */
  inputPerMillion: number;
  /** USD per 1,000,000 output tokens. */
  outputPerMillion: number;
  label: Label;
  /** Date the price was read. */
  readOn: string;
}

export interface UsdToPkrRate {
  /** PKR per 1 USD. */
  rate: number;
  source: string;
  readOn: string;
  label: Label;
}

export interface ModelPrices {
  usdToPkr: UsdToPkrRate;
  [modelName: string]: ModelPrice | UsdToPkrRate;
}

export interface WorkKind {
  name: string;
  itemsPerMonth: number;
  tokensInPerItem: number;
  tokensOutPerItem: number;
  model: string;
  label: Label;
}

export interface ReviewLine {
  name: string;
  minutesPerMonth: number;
  label: Label;
}

export interface JobInputs {
  workKinds: WorkKind[];
  modelPrices: ModelPrices;
  runtimePerMonth: number;
  runtimeLabel: Label;
  reviewLines: ReviewLine[];
  reviewerHourlyRate: number;
  reviewerRateLabel: Label;
  pricePerResult: number;
  priceLabel: Label;
}

export interface LabeledInput {
  name: string;
  label: Label;
}

export interface JobCost {
  modelCostByKind: Record<string, number>;
  modelCost: number;
  runtimeCost: number;
  reviewMinutes: number;
  reviewCost: number;
  totalCost: number;
  contribution: number;
  inputLabels: LabeledInput[];
}

function assertLabel(label: Label, name: string): void {
  if (!ALLOWED_LABELS.includes(label)) {
    throw new Error(`Input "${name}" has an invalid label: ${String(label)}`);
  }
}

function getModelPrice(prices: ModelPrices, modelName: string): ModelPrice {
  if (modelName === 'usdToPkr') {
    throw new Error('Work kind cannot use the usdToPkr rate as a model');
  }
  const entry = prices[modelName];
  if (!entry || !('inputPerMillion' in entry) || !('outputPerMillion' in entry)) {
    throw new Error(`No model price found for "${modelName}"`);
  }
  return entry;
}

export function costOneJob(inputs: JobInputs): JobCost {
  const rate = inputs.modelPrices.usdToPkr;
  assertLabel(rate.label, 'rate:usdToPkr');

  const inputLabels: LabeledInput[] = [];
  const modelCostByKind: Record<string, number> = {};
  let modelCost = 0;

  for (const kind of inputs.workKinds) {
    assertLabel(kind.label, `work:${kind.name}`);
    inputLabels.push({ name: `work:${kind.name}`, label: kind.label });

    const price = getModelPrice(inputs.modelPrices, kind.model);
    const usdCost =
      kind.itemsPerMonth *
      ((kind.tokensInPerItem / 1_000_000) * price.inputPerMillion +
        (kind.tokensOutPerItem / 1_000_000) * price.outputPerMillion);
    const pkrCost = usdCost * rate.rate;

    modelCostByKind[kind.name] = pkrCost;
    modelCost += pkrCost;
  }

  for (const [modelName, entry] of Object.entries(inputs.modelPrices)) {
    if (modelName === 'usdToPkr') continue;
    assertLabel(entry.label, `price:${modelName}`);
    inputLabels.push({ name: `price:${modelName}`, label: entry.label });
  }
  inputLabels.push({ name: 'rate:usdToPkr', label: rate.label });

  assertLabel(inputs.runtimeLabel, 'runtime');
  inputLabels.push({ name: 'runtime', label: inputs.runtimeLabel });
  const runtimeCost = inputs.runtimePerMonth;

  let reviewMinutes = 0;
  for (const line of inputs.reviewLines) {
    assertLabel(line.label, `review:${line.name}`);
    inputLabels.push({ name: `review:${line.name}`, label: line.label });
    reviewMinutes += line.minutesPerMonth;
  }

  assertLabel(inputs.reviewerRateLabel, 'reviewerHourlyRate');
  inputLabels.push({ name: 'reviewerHourlyRate', label: inputs.reviewerRateLabel });
  const reviewCost = (reviewMinutes / 60) * inputs.reviewerHourlyRate;

  assertLabel(inputs.priceLabel, 'pricePerResult');
  inputLabels.push({ name: 'pricePerResult', label: inputs.priceLabel });

  const totalCost = modelCost + runtimeCost + reviewCost;
  const contribution = inputs.pricePerResult - totalCost;

  return {
    modelCostByKind,
    modelCost,
    runtimeCost,
    reviewMinutes,
    reviewCost,
    totalCost,
    contribution,
    inputLabels,
  };
}
