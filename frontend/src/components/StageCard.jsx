export default function StageCard({ stage, onSelect }) {
  return (
    <article onClick={() => onSelect(stage.id)} className="flex cursor-pointer flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-500 hover:shadow-lg">
      <h2 className="text-lg font-bold break-words">{stage.titre}</h2>
      <p className="mt-1 text-slate-700">{stage.entreprise}, {stage.ville}</p>
      <p className="mt-3 flex flex-wrap gap-2 text-sm">
        <span className="rounded-full bg-indigo-100 px-3 py-1 text-indigo-800">{stage.domaine}</span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">{stage.duree}</span>
      </p>
      {/* le clic remonte à l'article : un seul appel à onSelect */}
      <button className="mt-5 w-full rounded-lg bg-indigo-50 py-2 font-medium text-indigo-800 hover:bg-indigo-100">Voir les détails</button>
    </article>
  );
}
