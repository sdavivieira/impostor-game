import React, { useState } from 'react';
import { GameData, Player } from '../types/game.types';
import { generateGameWords } from '../services/groqService';
import GameSetup from '../components/GameSetup';
import GameBoard from '../components/GameBoard';

const Home: React.FC = () => {
  const [gameData, setGameData] = useState<GameData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [gameStarted, setGameStarted] = useState(false);

  const handleStartGame = async (theme: string, playerCount: number) => {
    if (playerCount < 3 || playerCount > 10) {
      setError('O número de jogadores deve estar entre 3 e 10');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const impostorCount = playerCount <= 5 ? 1 : 2;
      const words = await generateGameWords(theme, playerCount);
      
      const players: Player[] = [];
      const impostorIndices = new Set<number>();
      
      while (impostorIndices.size < impostorCount) {
        impostorIndices.add(Math.floor(Math.random() * playerCount));
      }
      
      for (let i = 0; i < playerCount; i++) {
        const isImpostor = impostorIndices.has(i);
        players.push({
          id: i + 1,
          word: isImpostor 
            ? (words.impostorWords[Array.from(impostorIndices).indexOf(i)] || words.impostorWords[0])
            : words.normalWord,
          isImpostor,
          revealed: false
        });
      }

      setGameData({ theme, players });
      setGameStarted(true);
      setLoading(false);
    } catch (err) {
      setError('Erro ao gerar o jogo. Verifique sua chave API do Groq.');
      setLoading(false);
      console.error(err);
    }
  };

 const handleRevealCard = (playerId: number) => {
  if (!gameData) return;
  
  setGameData({
    ...gameData,
    players: gameData.players.map(p => 
      p.id === playerId ? { ...p, revealed: !p.revealed } : p  // Mudança aqui: !p.revealed
    )
  });
};

  const handleResetGame = () => {
    setGameData(null);
    setGameStarted(false);
    setError('');
  };

  if (!gameStarted || !gameData) {
    return (
      <GameSetup
        onStartGame={handleStartGame}
        loading={loading}
        error={error}
      />
    );
  }

  return (
    <GameBoard
      gameData={gameData}
      onRevealCard={handleRevealCard}
      onResetGame={handleResetGame}
    />
  );
};

export default Home;