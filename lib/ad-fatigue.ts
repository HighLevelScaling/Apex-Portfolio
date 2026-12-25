export type FatigueInput = {
  /** Monthly ad spend in dollars. */
  spend: number;
  /** Cost per 1,000 impressions in dollars. */
  cpm: number;
  /** Click-through rates in percent (1.8 means 1.8%). */
  bestCtr: number;
  currentCtr: number;
};

/**
 * Cost of falling click-through rate, holding spend and CPM constant.
 *   impressions = spend / cpm * 1000
 *   clicks      = impressions * ctr / 100
 *   cpc         = spend / clicks = cpm / (10 * ctr)
 *   excessSpend = spend - currentClicks * bestCpc = spend * (1 - currentCtr / bestCtr)
 * Returns null when the inputs cannot describe a real account.
 */
export function adFatigue({ spend, cpm, bestCtr, currentCtr }: FatigueInput) {
  if (![spend, cpm, bestCtr, currentCtr].every((n) => Number.isFinite(n) && n > 0)) return null;
  if (bestCtr > 100 || currentCtr > 100) return null;

  const impressions = (spend / cpm) * 1000;
  const bestCpc = cpm / (10 * bestCtr);
  const currentCpc = cpm / (10 * currentCtr);
  const fatigued = currentCtr < bestCtr;

  return {
    fatigued,
    bestCpc,
    currentCpc,
    lostClicks: fatigued ? (impressions * (bestCtr - currentCtr)) / 100 : 0,
    excessSpend: fatigued ? spend * (1 - currentCtr / bestCtr) : 0,
  };
}
