export function calculateParcelCost(baseCost: number, weightKg: number, expressExtra = 0, customsFee = 0) {
  const weightSurcharge = Math.max(0, weightKg - 1) * 1.5; // $1.5 per kg after first
  return Math.round((baseCost + weightSurcharge + expressExtra + customsFee) * 100) / 100;
}

