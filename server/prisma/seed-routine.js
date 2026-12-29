import "dotenv/config";
import { prisma } from "../src/config/prisma.js";

const routine = [
  "07:00 Réveil, hydratation et étirements",
  "07:30 Athkâr du matin",
  "08:00 Petit-déjeuner nutritif",
  "08:30 Révision 1 (Pomodoro 25/5)",
  "10:30 Pause active",
  "10:45 Révision 2 (Pomodoro)",
  "12:15 Déjeuner et athkâr du midi",
  "13:00 Temps libre (1 h maximum)",
  "14:00 Révision 3 : exercices pratiques",
  "15:30 Pause thé et athkâr de l’après-midi",
  "15:45 Administratif, e-mails et planification",
  "17:00 Sport ou marche",
  "18:00 Athkâr du soir",
  "18:30 Dîner léger",
  "19:30 Relecture des fiches",
  "20:30 Détente ou appel à un proche",
  "21:00 Athkâr du coucher",
  "21:15 Lecture plaisir",
  "22:00 Coucher",
];

const email = process.argv[2]?.trim().toLowerCase();
const user = email && (await prisma.user.findUnique({ where: { email } }));
if (!user) {
  console.error("Compte introuvable. Usage : node prisma/seed-routine.js votre@email");
  process.exit(1);
}

const existing = await prisma.habit.findMany({ where: { userId: user.id } });
const titles = new Set(existing.map((h) => h.title));
const now = Date.now();
const data = routine
  .map((title, i) => ({ title, userId: user.id, createdAt: new Date(now + i) }))
  .filter((h) => !titles.has(h.title));

const { count } = await prisma.habit.createMany({ data });
console.log(`${count} habitudes ajoutées.`);
await prisma.$disconnect();