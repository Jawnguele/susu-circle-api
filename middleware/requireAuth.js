import jwt from "jsonwebtoken";

// Expects "Authorization: Bearer <token>". Puts the user on req.user.
export function requireAuth(req, res, next) {
  const [scheme, token] = (req.headers.authorization || "").split(" ");
  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ error: "Please log in first" });
  }
  try {
    const { id, email } = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id, email };
    next();
  } catch {
    res.status(401).json({ error: "Your login has expired. Please log in again" });
  }
}
