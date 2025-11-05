export function estimateDeliveryDays(baseDays: number, isExpress: boolean, international: boolean) {
  let days = baseDays;
  if (isExpress) days = Math.max(1, baseDays - 2);
  if (international) days += 4;
  return days;
}

