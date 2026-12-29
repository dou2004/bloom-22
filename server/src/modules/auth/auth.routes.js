import { Router } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { rateLimit } from "express-rate-limit";
import { z } from "zod";
import { prisma } from "../../config/prisma.js";
import { requireAuth } from "../../middleware/auth.js";

const router = Router();
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, message: { message: "Trop d'essais, réessaie dans 15 minutes." } });

const email = z.string().trim().toLowerCase().pipe(z.email("E-mail invalide."));
const password = z.string()
  .min(8, "Mot de passe : 8 caractères minimum.")
  .refine((p) => Buffer.byteLength(p) <= 72, "Mot de passe trop long.");
const registerSchema = z.object({ name: z.string().trim().min(2, "Nom trop court.").max(50), email, password });
const loginSchema = z.object({ email, password });

const cookieOptions = { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production" };
const publicUser = ({ id, name, email }) => ({ id, name, email });
const dummyHash = bcrypt.hashSync("dummy-password", 12);

function startSession(res, user, status = 200) {
  const token = jwt.sign({}, process.env.JWT_SECRET, { subject: user.id, expiresIn: "1d" });
  res.cookie("token", token, { ...cookieOptions, maxAge: 24 * 60 * 60 * 1000 });
  res.status(status).json({ user: publicUser(user) });
}

router.post("/register", limiter, async (req, res) => {
  const { name, email, password } = registerSchema.parse(req.body);
  const passwordHash = await bcrypt.hash(password, 12);
  const user = await prisma.user.create({ data: { name, email, passwordHash } });
  startSession(res, user, 201);
});

router.post("/login", limiter, async (req, res) => {
  const data = loginSchema.parse(req.body);
  const user = await prisma.user.findUnique({ where: { email: data.email } });
  const valid = await bcrypt.compare(data.password, user?.passwordHash ?? dummyHash);
  if (!user || !valid) return res.status(401).json({ message: "E-mail ou mot de passe incorrect." });
  startSession(res, user);
});

router.get("/me", requireAuth, async (req, res) => {
  const user = await prisma.user.findUnique({ where: { id: req.userId } });
  if (!user) return res.status(401).json({ message: "Connexion requise." });
  res.json({ user: publicUser(user) });
});

router.post("/logout", (req, res) => {
  res.clearCookie("token", cookieOptions).status(204).end();
});

export default router;
