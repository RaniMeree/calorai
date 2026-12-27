// Same formula as the app (expo-mobile/src/utils/profile.js): Mifflin-St Jeor × activity, then the goal.
// The limits below are the website's own: no weight-loss number for low weights or below 1200/1500 kcal.
export type Sex = 'female' | 'male';
export const activityFactors = [1.2, 1.4, 1.6, 1.8] as const;
const MIN_LOSS = { female: 1200, male: 1500 };
const LOW_BMI = 20;

const round = (n: number) => Math.round(n / 10) * 10;

export type Result = { keep: number; gain: number; lose: number | null; note: 'low' | 'floor' | null; min: number };

export function dailyCalories(sex: Sex, age: number, cm: number, kg: number, activity: number): Result {
  const keep = (10 * kg + 6.25 * cm - 5 * age + (sex === 'male' ? 5 : -161)) * activityFactors[activity];
  const min = MIN_LOSS[sex];
  const bmi = kg / (cm / 100) ** 2;
  const result = { keep: round(keep), gain: round(keep + 500), min };
  if (bmi < LOW_BMI) return { ...result, lose: null, note: 'low' };
  const lose = keep * 0.8;
  if (lose >= min) return { ...result, lose: round(lose), note: null };
  // Raised to the minimum, or hidden when the minimum is not below what keeps the weight.
  return { ...result, lose: min < result.keep ? min : null, note: 'floor' };
}

// "٧٠٫٥", "۷۰" and "70,5" all become a number.
export function parseNumber(text: string): number {
  const s = text.trim()
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x6f0))
    .replace(/[٫,،]/g, '.');
  return /^\d+(\.\d+)?$/.test(s) ? Number(s) : NaN;
}
