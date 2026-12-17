export const isBlank = (value) => typeof value !== "string" || !value.trim();
export const isPositive = (value) => Number.isFinite(value) && value > 0;
