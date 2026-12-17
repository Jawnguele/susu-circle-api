// Adds in pesewas, because 0.1 + 0.2 is not exactly 0.3 in JavaScript.
export function sumContributions(contributions) {
  const pesewas = contributions.reduce((sum, { amount }) => sum + Math.round(amount * 100), 0);
  return pesewas / 100;
}
