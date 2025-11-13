import React, { useState } from 'react';
import { Users, Eye } from 'lucide-react';
import AdBanner from './AdBanner/AdBanner';

interface GameSetupProps {
  onStartGame: (theme: string, playerCount: number) => void;
  loading: boolean;
  error: string;
}

const GameSetup: React.FC<GameSetupProps> = ({ onStartGame, loading, error }) => {
  const [theme, setTheme] = useState('');
  const [playerCount, setPlayerCount] = useState(6);

  const handleSubmit = () => {
    if (!theme.trim()) return;
    onStartGame(theme, playerCount);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4 relative">
      {/* 🔹 Card principal */}
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 max-w-md w-full shadow-2xl border border-white/20">
        <div className="text-center mb-8">
          <div className="inline-block p-4 bg-white/20 rounded-full mb-4">
            <Eye className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">Quem é o Impostor?</h1>
          <p className="text-white/80">
            Configure o jogo e descubra quem é o impostor!
          </p>
        </div>

        <div className="space-y-6">
          {/* Tema */}
          <div>
            <label className="block text-white font-medium mb-2">Tema do Jogo</label>
            <input
              type="text"
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              placeholder="Ex: Escola, Animais, Profissões..."
              className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50 transition"
            />
          </div>

          {/* Jogadores */}
          <div>
            <label className="block text-white font-medium mb-2">
              Número de Jogadores: {playerCount}
            </label>
            <input
              type="range"
              min="3"
              max="10"
              value={playerCount}
              onChange={(e) => setPlayerCount(Number(e.target.value))}
              className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-purple-500"
            />
            <div className="flex justify-between text-white/60 text-sm mt-1">
              <span>3</span>
              <span>10</span>
            </div>
          </div>

          {/* Erro */}
          {error && (
            <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-3 rounded-xl">
              {error}
            </div>
          )}

          {/* Botão */}
          <button
            onClick={handleSubmit}
            disabled={loading || !theme.trim()}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-4 rounded-xl transition transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Gerando...
              </>
            ) : (
              <>
                <Users className="w-5 h-5" />
                Iniciar Jogo
              </>
            )}
          </button>
        </div>
      </div>

      {/* 🔹 Banner lateral (canto inferior direito) */}
      <div className="fixed bottom-4 right-4 z-50">
        <div className="bg-black/30 backdrop-blur-md rounded-lg p-1 shadow-lg">
          <div className="w-[160px] h-[60px] overflow-hidden rounded-md">
            <AdBanner />
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameSetup;
