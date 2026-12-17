import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

const SALT_ROUNDS = 10;
const MIN_PASSWORD_LENGTH = 8;
const TOKEN_LIFETIME = "2h";

function readDetails(body) {
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";
  return { email, password };
}

export const register = asyncHandler(async (req, res) => {
  const { email, password } = readDetails(req.body);
  if (!email.includes("@") || password.length < MIN_PASSWORD_LENGTH) {
    return res
      .status(400)
      .json({
        error: `Use a real email and a password of ${MIN_PASSWORD_LENGTH} characters or more`,
      });
  }
  if (await User.exists({ email })) {
    return res.status(409).json({ error: "That email is already registered" });
  }
  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await User.create({ email, passwordHash });
  res.status(201).json({ id: user.id, email: user.email });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = readDetails(req.body);
  const user = await User.findOne({ email });
  const matches = user && (await bcrypt.compare(password, user.passwordHash));
  // One message for both cases, so nobody can test which emails exist.
  if (!matches) return res.status(401).json({ error: "Wrong email or password" });
  const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, {
    expiresIn: TOKEN_LIFETIME,
  });
  res.json({ token });
});

export function me(req, res) {
  res.json({ id: req.user.id, email: req.user.email });
}
