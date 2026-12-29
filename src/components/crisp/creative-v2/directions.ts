export const creativeV2Directions = ["light-graphic-alpine", "precision-editorial", "ascent"] as const;

export function isCreativeV2Direction(value: string): value is typeof creativeV2Directions[number] {
  return creativeV2Directions.some((direction) => direction === value);
}
