import React from 'react';
import { EyeOff, Eye } from 'lucide-react';
import { Player } from '../types/game.types';
import AdBanner from './AdBanner/AdBanner';

interface PlayerCardProps {
  player: Player;
  onReveal: (playerId: number) => void;
}

const PlayerCard: React.FC<PlayerCardProps> = ({ player, onReveal }) => {
  return (
    <div className="relative w-full">
      {/* 🔹 Card do jogador */}
      <div
        onClick={() => onReveal(player.id)}
        className="cursor-pointer transform transition-all duration-500 hover:scale-105"
        style={{ perspective: '1000px' }}
      >
        <div
          className={`relative w-full aspect-[3/4] transition-transform duration-700 ${
            player.revealed ? 'rotate-y-180' : ''
          }`}
          style={{
            transformStyle: 'preserve-3d',
            transform: player.revealed ? 'rotateY(180deg)' : 'rotateY(0)',
          }}
        >
          {/* Verso do Card */}
          <div
            className="absolute inset-0 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl shadow-2xl flex items-center justify-center"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <div className="text-center">
              <EyeOff className="w-16 h-16 text-white/80 mx-auto mb-3" />
              <p className="text-3xl font-bold text-white">Jogador {player.id}</p>
              <p className="text-white/70 mt-2">Clique para revelar</p>
            </div>
          </div>

          {/* Frente do Card */}
          <div
            className={`absolute inset-0 rounded-2xl shadow-2xl flex flex-col items-center justify-center p-6 ${
              player.isImpostor
                ? 'bg-gradient-to-br from-red-600 to-orange-600'
                : 'bg-gradient-to-br from-green-600 to-teal-600'
            }`}
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
          >
            <div className="text-center">
              <p className="text-xl font-semibold text-white/80 mb-4">
                Jogador {player.id}
              </p>
              <div className="bg-white/20 rounded-xl p-4 mb-4">
                <p className="text-3xl font-bold text-white">{player.word}</p>
              </div>
              {player.isImpostor && (
                <div className="bg-black/30 rounded-lg px-4 py-2 mb-3">
                  <p className="text-sm text-white font-semibold">
                    🎭 VOCÊ É O IMPOSTOR!
                  </p>
                </div>
              )}
              <div className="flex items-center justify-center gap-2 text-white/70 text-sm mt-2">
                <Eye className="w-4 h-4" />
                <p>Clique para esconder</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 🔹 Banner lateral fixo no canto inferior direito */}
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

export default PlayerCard;
