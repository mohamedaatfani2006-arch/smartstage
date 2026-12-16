const URL = `${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/stages`;

async function request(path = '', method = 'GET', body) {
  const res = await fetch(URL + path, {
    method,
    headers: body && { 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  }).catch(() => { throw new Error('Serveur indisponible. Vérifiez que NestJS est démarré.'); });
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new Error([data?.message ?? `Erreur ${res.status}`].flat().join(', '));
  return data;
}

export const getStages = () => request();
export const getStageById = (id) => request(`/${id}`);
export const createStage = (stage) => request('', 'POST', stage);
export const updateStage = (id, stage) => request(`/${id}`, 'PATCH', stage);
export const deleteStage = (id) => request(`/${id}`, 'DELETE');
