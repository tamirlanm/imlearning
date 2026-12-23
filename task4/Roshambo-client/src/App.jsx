import { useState, useEffect, useCallback } from 'react';
import { startRound, playRound } from './services/gameApi';
import { calculateHmac } from './services/hmac';
import SettingsModal from './components/SettingsModal.jsx';
const DEFAULT_MOVES = ['Rock', 'Paper', 'Scissors'];

const MOVE_ICONS = {
  Rock: '🪨',
  Paper: '📄',
  Scissors: '✂️'
};

function App() {
  const [round, setRound] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [verification, setVerification] = useState(null);
  const [verifying, setVerifying] = useState(false);

  const [moves, setMoves] = useState(DEFAULT_MOVES);
  const [showSettings, setShowSettings] = useState(false);

  const newRound = useCallback(async (selectedMoves, signal) => {
    setLoading(true);
    setRound(null);
    setResult(null);
    setVerification(null);
    setError('');

    try {
      const data = await startRound(selectedMoves, signal);

      if (!signal?.aborted) {
        setRound(data);
      }
    } catch (err) {
      if (!signal?.aborted) {
        setError(err.message);
      }
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    newRound(DEFAULT_MOVES, controller.signal);

    return () => controller.abort();
  }, [newRound]);

  function handleSaveSettings(updatedMoves) {
    setMoves(updatedMoves);
    setShowSettings(false);

    newRound(updatedMoves);
  }
  async function handleMove(index) {
    if (!round || loading || result) return;

    setLoading(true);
    setError('');

    try {
      const data = await playRound(round.roundId, index);

      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleVerify() {
  if (!round || !result) return;

  setVerifying(true);
  setError('');
  setVerification(null);

  try {
    const computedHmac = await calculateHmac(
      result.computerMove,
      result.key
    );

    setVerification({
      computedHmac,
      isValid: computedHmac === round.hmac
    });
  } catch (err) {
    setError(err.message);
  } finally {
    setVerifying(false);
  }
}

  return (
    <main className="min-h-screen bg-slate-950 text-white
                     flex items-center justify-center p-6">

      <div className="w-full max-w-2xl space-y-6">

        <h1 className="text-4xl font-bold text-center text-cyan-400">
          ROSHAMBO
        </h1>

        <button
          onClick={() => setShowSettings(true)}
          disabled={loading || verifying}
          className="bg-slate-800 hover:bg-slate-700
                    px-4 py-2 rounded-lg
                    disabled:opacity-50"
        >
          ⚙ Settings
        </button>

        {}
        {round && (
          <div className="bg-slate-900 rounded-xl p-4">
            <p className="text-sm text-slate-400 mb-2">
              HMAC commitment
            </p>

            <p className="break-all font-mono text-sm text-cyan-300">
              {round.hmac}
            </p>
          </div>
        )}

        <h2 className="text-xl text-center font-semibold">
          {loading ? 'Loading...' : 'Choose your move'}
        </h2>

        {}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {(round?.moves || moves).map((move, index) => (
            <button
              key={move}
              onClick={() => handleMove(index)}
              disabled={loading || !!result || !round}
              className="bg-slate-800 hover:bg-slate-700 p-6
                         rounded-xl border border-slate-700
                         transition cursor-pointer
                         disabled:opacity-50
                         disabled:cursor-not-allowed"
            >
              <div className="text-4xl mb-3">
                {MOVE_ICONS[move] || '⚔️'}
              </div>

              <span className="font-semibold">
                {move}
              </span>
            </button>
          ))}
        </div>

        {}
        {result && (
          <div className="bg-slate-900 rounded-xl p-6 space-y-4">
            <div className="flex justify-between text-center">
              <div>
                <p className="text-slate-400">You</p>
                <p className="font-bold text-xl">
                  {result.playerMove}
                </p>
              </div>

              <div>
                <p className="text-slate-400">Computer</p>
                <p className="font-bold text-xl">
                  {result.computerMove}
                </p>
              </div>
            </div>

            <h2 className={`text-center text-3xl font-bold ${
              result.result === 'Win'
                ? 'text-green-400'
                : result.result === 'Lose'
                  ? 'text-red-400'
                  : 'text-yellow-400'
            }`}>
              {result.result === 'Win'
                ? 'YOU WIN!'
                : result.result === 'Lose'
                  ? 'YOU LOSE!'
                  : 'DRAW!'}
            </h2>

            <div>
              <p className="text-sm text-slate-400">
                Secret key
              </p>

              <p className="break-all font-mono text-sm">
                {result.key}
              </p>
              <button
                onClick={handleVerify}
                disabled={verifying}
                className="w-full bg-slate-700 hover:bg-slate-600
                          rounded-lg py-3 font-semibold
                          disabled:opacity-50"
              >
                {verifying ? 'Verifying...' : 'Verify HMAC'}
              </button>

              {verification && (
                <div className="bg-slate-800 rounded-lg p-4 space-y-2">
                  <p className="text-sm text-slate-400">
                    Computed HMAC
                  </p>

                  <p className="break-all font-mono text-sm">
                    {verification.computedHmac}
                  </p>

                  <p className={`font-bold ${
                    verification.isValid
                      ? 'text-green-400'
                      : 'text-red-400'
                  }`}>
                    {verification.isValid
                      ? '✓ Verified! HMAC matches.'
                      : '✗ Verification failed!'}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {}
        {error && (
          <p className="text-red-400 text-center">
            {error}
          </p>
        )}

        <button
          onClick={() => newRound(moves)}
          disabled={loading}
          className="w-full bg-cyan-600 hover:bg-cyan-500
                     py-3 rounded-xl font-semibold
                     disabled:opacity-50"
        >
          New round
        </button>

      </div>

      {showSettings && (
        <SettingsModal
          moves={moves}
          onSave={handleSaveSettings}
          onClose={() => setShowSettings(false)}
        />
      )}
    </main>
  );
}

export default App;