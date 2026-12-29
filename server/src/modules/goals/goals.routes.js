import { z } from "zod";
import { prisma } from "../../config/prisma.js";
import { crud } from "../../utils/crud.js";

const create = z.object({ title: z.string().trim().min(1).max(150), category: z.enum(["personal", "professional"]) });

export default crud(prisma.goal, create, z.object({ progress: z.number().int().min(0).max(100) }));
