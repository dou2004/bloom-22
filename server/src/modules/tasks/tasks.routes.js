import { z } from "zod";
import { prisma } from "../../config/prisma.js";
import { crud } from "../../utils/crud.js";

const title = z.string().trim().min(1, "Titre requis.").max(150);
const dueDate = z.iso.date().transform((d) => new Date(d));

export default crud(
  prisma.task,
  z.object({ title, dueDate: dueDate.optional() }),
  z.object({ title: title.optional(), dueDate: dueDate.nullable().optional(), done: z.boolean().optional() }),
);