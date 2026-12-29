import { z } from "zod";
import { prisma } from "../../config/prisma.js";
import { crud } from "../../utils/crud.js";

const entry = z.object({ content: z.string().trim().min(1, "Écris quelque chose.").max(5000), mood: z.number().int().min(1).max(5) });

export default crud(prisma.journalEntry, entry, entry.partial());
