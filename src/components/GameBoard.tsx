import React from 'react';
import { RefreshCw } from 'lucide-react';
import { GameData } from '../types/game.types';
import PlayerCard from './PlayerCard';
import AdBanner from './AdBanner/AdBanner';

interface GameBoardProps {
  gameData: GameData;
  onRevealCard: (playerId: number) => void;
  onResetGame: () => void;
}

const GameBoard: React.FC<GameBoardProps> = ({ gameData, onRevealCard, onResetGame }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 pt-8">
          <h1 className="text-5xl font-bold text-white mb-2">🕵️ Quem é o Impostor?</h1>
          <p className="text-2xl text-white/80 mb-4">
            Tema: <span className="font-bold text-yellow-300">{gameData.theme}</span>
          </p>
          <p className="text-white/70">Cada jogador deve clicar em seu card para revelar sua palavra</p>
          <button
            onClick={onResetGame}
            className="mt-4 px-6 py-2 bg-white/20 hover:bg-white/30 text-white rounded-xl transition flex items-center gap-2 mx-auto"
          >
            <RefreshCw className="w-4 h-4" />
            Novo Jogo
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 pb-8">
          {gameData.players.map((player) => (
            <PlayerCard
              key={player.id}
              player={player}
              onReveal={onRevealCard}
            />
          ))}
        </div>
      </div>
<div className="mt-8 flex justify-center w-full">
  <div className="max-w-[320px] w-full">
    <AdBanner />
  </div>
</div>
    </div>
  );
};

export default GameBoard;