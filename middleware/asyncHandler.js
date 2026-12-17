// Sends a rejected promise to errorHandler, so controllers do not need try/catch.
export const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);
