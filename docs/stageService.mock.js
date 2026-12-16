// Version simulée de la partie 3 (à placer dans src/services pour la tester)
import stages from '../data/stages.js';
const attendre = (valeur) => new Promise((ok) => setTimeout(() => ok(valeur), 500));
export const getStages = async () => attendre([...stages]);
export const getStageById = async (id) => attendre(stages.find((s) => s.id === Number(id)));
