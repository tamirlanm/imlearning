
async function post(path, body, signal) {
  const response = await fetch(path, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body),
    signal
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      data?.message || data?.title || 'Request failed'
    );
  }

  return data;
}

export function startRound(moves, signal) {
  return post('/api/game/start', { moves }, signal);
}

export function playRound(roundId, playerIndex) {
  return post('/api/game/play', {
    roundId,
    playerIndex
  });
}