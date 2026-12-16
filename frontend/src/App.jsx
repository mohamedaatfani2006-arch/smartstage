import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import StageCard from './components/StageCard.jsx';
import StageForm from './components/StageForm.jsx';
import * as api from './services/stageService.js';

export default function App() {
  const [stages, setStages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filtres, setFiltres] = useState({ titre: '', ville: '' });
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState(null); // null, {} (ajout) ou offre (modification)

  // Exécute une opération et affiche l'erreur éventuelle
  async function run(action) {
    setError('');
    try { await action(); } catch (e) { setError(e.message); }
  }
  const charger = async () => setStages(await api.getStages());

  useEffect(() => { run(charger).finally(() => setLoading(false)); }, []);

  const voir = (id) => run(async () => {
    setSelected(null);
    setForm(null);
    setSelected(await api.getStageById(id));
    window.scrollTo({ top: 0 });
  });

  const enregistrer = (data) => run(async () => {
    if (form.id) await api.updateStage(form.id, data);
    else await api.createStage(data);
    setForm(null);
    setSelected(null);
    await charger();
  });

  const supprimer = (id) => {
    if (!window.confirm('Supprimer cette offre ?')) return;
    run(async () => {
      await api.deleteStage(id);
      setSelected(null);
      await charger();
    });
  };

  const villes = [...new Set(stages.map((s) => s.ville))];
  const resultats = stages.filter((s) =>
    s.titre.toLowerCase().includes(filtres.titre.toLowerCase()) &&
    (!filtres.ville || s.ville === filtres.ville));

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl space-y-5 px-4 py-6">
        {error && <p role="alert" className="rounded bg-red-100 p-3 text-red-800">{error}</p>}

        <div className="grid gap-3 rounded-2xl bg-white p-4 shadow-sm sm:grid-cols-[1fr_220px_auto]">
          <input aria-label="Recherche par titre" placeholder="Rechercher un titre" value={filtres.titre}
            onChange={(e) => setFiltres({ ...filtres, titre: e.target.value })} />
          <select aria-label="Ville" value={filtres.ville} onChange={(e) => setFiltres({ ...filtres, ville: e.target.value })}>
            <option value="">Toutes les villes</option>
            {villes.map((v) => <option key={v}>{v}</option>)}
          </select>
          <button className="rounded-lg border border-slate-300 px-4 py-2" onClick={() => setFiltres({ titre: '', ville: '' })}>Réinitialiser</button>
        </div>

        <button onClick={() => { setSelected(null); setForm({}); }} className="w-full rounded-lg bg-indigo-700 px-5 py-2.5 font-medium text-white hover:bg-indigo-800 sm:w-auto">Ajouter une offre</button>

        {form && <StageForm key={form.id ?? 'new'} initial={form.id ? form : null} onSave={enregistrer} onCancel={() => setForm(null)} />}

        {selected && (
          <section className="space-y-3 break-words rounded-2xl border-l-4 border-indigo-700 bg-white p-5 shadow-md">
            <h2 className="text-xl font-bold">{selected.titre}</h2>
            <p>{selected.entreprise}, {selected.ville} | {selected.domaine} | {selected.duree}</p>
            <p className="whitespace-pre-line">{selected.description}</p>
            <div className="flex flex-wrap gap-3">
              <button className="rounded-lg bg-indigo-50 px-4 py-2 text-indigo-800" onClick={() => { setForm(selected); setSelected(null); }}>Modifier</button>
              <button onClick={() => supprimer(selected.id)} className="rounded-lg bg-red-50 px-4 py-2 text-red-700">Supprimer</button>
              <button className="rounded-lg border border-slate-300 px-4 py-2" onClick={() => setSelected(null)}>Fermer</button>
            </div>
          </section>
        )}

        {loading ? <p>Chargement...</p> : (
          <>
            <p>{resultats.length} résultat(s)</p>
            {resultats.length === 0 && <p>Aucune offre ne correspond.</p>}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {resultats.map((s) => <StageCard key={s.id} stage={s} onSelect={voir} />)}
            </div>
          </>
        )}
      </main>
    </>
  );
}
