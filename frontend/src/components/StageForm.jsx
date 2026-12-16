import { useState } from 'react';
const champs = { titre: 150, entreprise: 100, ville: 100, domaine: 100, duree: 50, description: undefined };

export default function StageForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(() =>
    Object.fromEntries(Object.keys(champs).map((c) => [c, initial?.[c] ?? ''])));

  const submit = (e) => { e.preventDefault(); onSave(form); };

  return (
    <form onSubmit={submit} className="grid gap-3 rounded-2xl bg-white p-5 shadow-md sm:grid-cols-2">
      <h2 className="font-semibold sm:col-span-2">{initial ? "Modifier l'offre" : 'Ajouter une offre'}</h2>
      {Object.entries(champs).map(([nom, max]) => {
        const Champ = nom === 'description' ? 'textarea' : 'input';
        return (
          <label key={nom} className={nom === 'description' ? 'sm:col-span-2' : ''}>
            {nom}
            <Champ required maxLength={max} value={form[nom]} onChange={(e) => setForm({ ...form, [nom]: e.target.value })} />
          </label>
        );
      })}
      <div className="flex gap-3">
        <button className="rounded bg-indigo-700 px-4 py-2 text-white">Enregistrer</button>
        <button type="button" onClick={onCancel}>Annuler</button>
      </div>
    </form>
  );
}
