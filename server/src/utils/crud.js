import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";

// CRUD limité aux données de l'utilisateur connecté
export function crud(model, createSchema, updateSchema) {
  const router = Router();
  router.use(requireAuth);
  const mine = (req) => ({ id: req.params.id, userId: req.userId });

  router.get("/", async (req, res) => {
    res.json({ items: await model.findMany({ where: { userId: req.userId }, orderBy: { createdAt: "asc" } }) });
  });
  router.post("/", async (req, res) => {
    res.status(201).json({ item: await model.create({ data: { ...createSchema.parse(req.body), userId: req.userId } }) });
  });
  router.patch("/:id", async (req, res) => {
    const { count } = await model.updateMany({ where: mine(req), data: updateSchema.parse(req.body) });
    res.status(count ? 204 : 404).end();
  });
  router.delete("/:id", async (req, res) => {
    await model.deleteMany({ where: mine(req) });
    res.status(204).end();
  });
  return router;
}
