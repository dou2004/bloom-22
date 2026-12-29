import { Router } from "express";
import { z } from "zod";
import { prisma } from "../../config/prisma.js";
import { requireAuth } from "../../middleware/auth.js";

const router = Router();
router.use(requireAuth);

router.get("/", async (req, res) => {
  res.json({ items: await prisma.habit.findMany({ where: { userId: req.userId }, include: { logs: true }, orderBy: { createdAt: "asc" } }) });
});
router.post("/", async (req, res) => {
  const { title } = z.object({ title: z.string().trim().min(1).max(100) }).parse(req.body);
  res.status(201).json({ item: await prisma.habit.create({ data: { title, userId: req.userId } }) });
});
router.post("/:id/toggle", async (req, res) => {
  const date = new Date(z.object({ date: z.iso.date() }).parse(req.body).date);
  const habit = await prisma.habit.findFirst({ where: { id: req.params.id, userId: req.userId } });
  if (!habit) return res.status(404).end();
  const where = { habitId: habit.id, date };
  const { count } = await prisma.habitLog.deleteMany({ where });
  if (!count) await prisma.habitLog.create({ data: where });
  res.status(204).end();
});
router.delete("/:id", async (req, res) => {
  await prisma.habit.deleteMany({ where: { id: req.params.id, userId: req.userId } });
  res.status(204).end();
});

export default router;
