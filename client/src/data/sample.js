// Données d'exemple : à remplacer par l'API
export const user = { name: 'Dhouha' }
export const tasks = [
  { id: 1, title: 'Réviser le cours de sécurité réseau', done: true },
  { id: 2, title: 'Avancer sur Bloom 22', done: false },
  { id: 3, title: 'Marcher 20 minutes', done: false },
]
export const habits = [
  { id: 1, title: "Boire de l'eau", done: true },
  { id: 2, title: 'Lire 10 pages', done: false },
]
export const goals = [
  { id: 1, title: 'Finir le portfolio', progress: 70 },
  { id: 2, title: 'Améliorer mon anglais', progress: 35 },
]
export const week = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map((day, i) => ({ day, taches: [3, 5, 2, 6, 4, 1, 3][i] }))
