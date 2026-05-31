export const CATEGORY_COLORS = [
  'bg-indigo-50 text-indigo-700',
  'bg-emerald-50 text-emerald-700',
  'bg-amber-50 text-amber-700',
  'bg-sky-50 text-sky-700',
  'bg-pink-50 text-pink-700',
  'bg-violet-50 text-violet-700',
  'bg-orange-50 text-orange-700',
  'bg-teal-50 text-teal-700',
  'bg-rose-50 text-rose-700',
  'bg-cyan-50 text-cyan-700',
] as const;

export function getCategoryColorClass(name: string): string {
  return CATEGORY_COLORS[name.charCodeAt(0) % CATEGORY_COLORS.length] ?? CATEGORY_COLORS[0];
}
