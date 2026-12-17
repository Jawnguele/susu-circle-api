import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { db } from "../data/db.js";

const SALT_ROUNDS = 10;

function readDetails(body) {
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";
  return { email, password };
}

export async function register(req, res, next) {
  try {
    const { email, password } = readDetails(req.body);
    if (!email.includes("@") || password.length < 8) {
      return res
        .status(400)
        .json({ error: "Use a real email and a password of 8 characters or more" });
    }
    if (db.users.some((user) => user.email === email)) {
      return res.status(409).json({ error: "That email is already registered" });
    }
    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
    const user = { id: db.nextUserId++, email, passwordHash };
    db.users.push(user);
    res.status(201).json({ id: user.id, email: user.email });
  } catch (err) {
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = readDetails(req.body);
    const user = db.users.find((u) => u.email === email);
    const matches = user && (await bcrypt.compare(password, user.passwordHash));
    // One message for both cases, so nobody can test which emails exist.
    if (!matches) return res.status(401).json({ error: "Wrong email or password" });
    const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, {
      expiresIn: "2h",
    });
    res.json({ token });
  } catch (err) {
    next(err);
  }
}

export function me(req, res) {
  res.json({ id: req.user.id, email: req.user.email });
}
