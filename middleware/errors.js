const DUPLICATE_KEY = 11000; // MongoDB's code for "this unique value already exists"

// Reached only when no route matched.
export function notFound(req, res) {
  res.status(404).json({ error: `No route for ${req.method} ${req.originalUrl}` });
}

// Turns errors we understand into an answer the user can act on.
function explain(err) {
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((error) => error.message);
    return { status: 400, message: messages.join(". ") };
  }
  if (err.name === "CastError") return { status: 400, message: `"${err.path}" is not valid` };
  if (err.code === DUPLICATE_KEY) return { status: 409, message: "That already exists" };
  if (err.type === "entity.parse.failed") return { status: 400, message: "That is not valid JSON" };
  if (err.expose && err.status < 500) return { status: err.status, message: err.message };
  return null;
}

// Four arguments is how Express knows this one handles errors.
export function errorHandler(err, req, res, next) {
  const known = explain(err);
  if (known) return res.status(known.status).json({ error: known.message });

  console.error(err);
  const isLive = process.env.NODE_ENV === "production";
  res
    .status(500)
    .json({ error: isLive ? "Something went wrong on our side. Please try again." : err.message });
}
