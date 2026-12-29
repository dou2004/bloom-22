import { Router } from "express";
import bcrypt from "bcrypt";
import { rateLimit } from "express-rate-limit";
import { z } from "zod";
import { prisma } from "../../config/prisma.js";
import { requireAuth } from "../../middleware/auth.js";

const router = Router();
router.use(requireAuth, rateLimit({ windowMs: 15 * 60 * 1000, limit: 20 }));

const password = z.string().min(8, "8 caractères minimum.").refine((p) => Buffer.byteLength(p) <= 72, "Trop long.");
const check = async (id, value) => bcrypt.compare(value, (await prisma.user.findUniqueOrThrow({ where: { id } })).passwordHash);

router.patch("/name", async (req, res) => {
  const data = z.object({ name: z.string().trim().min(2).max(50) }).parse(req.body);
  await prisma.user.update({ where: { id: req.userId }, data });
  res.status(204).end();
});
router.patch("/password", async (req, res) => {
  const body = z.object({ current: z.string().max(200), next: password }).parse(req.body);
  if (!(await check(req.userId, body.current))) return res.status(400).json({ message: "Mot de passe actuel incorrect." });
  await prisma.user.update({ where: { id: req.userId }, data: { passwordHash: await bcrypt.hash(body.next, 12) } });
  res.status(204).end();
});
router.delete("/", async (req, res) => {
  const body = z.object({ current: z.string().max(200) }).parse(req.body);
  if (!(await check(req.userId, body.current))) return res.status(400).json({ message: "Mot de passe incorrect." });
  await prisma.user.delete({ where: { id: req.userId } });
  res.clearCookie("token").status(204).end();
});

export default router;
