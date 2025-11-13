import { GroqResponse } from '../types/game.types';

const GROQ_API_KEY = process.env.REACT_APP_GROQ_API_KEY;
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

export const generateGameWords = async (
  theme: string,
  playerCount: number
): Promise<GroqResponse> => {
  const impostorCount = playerCount <= 5 ? 1 : 2;

  const response = await fetch(GROQ_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${GROQ_API_KEY}`
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [
        {
          role: 'system',
          content: 'Você é um assistente que gera palavras para o jogo "Quem é o Impostor". Responda APENAS com JSON válido, sem texto adicional.'
        },
        {
          role: 'user',
          content: `Tema: ${theme}. Gere ${playerCount - impostorCount} palavras relacionadas ao tema (palavras IGUAIS para todos os jogadores normais) e ${impostorCount} palavra(s) diferente(s) e sutilmente relacionada(s) para o(s) impostor(es). Responda em formato JSON: {"normalWord": "palavra", "impostorWords": ["palavra1", "palavra2"]}`
        }
      ],
      temperature: 0.8,
      max_tokens: 200
    })
  });

  if (!response.ok) {
    throw new Error('Erro ao conectar com a API');
  }

  const data = await response.json();
  const content = data.choices[0].message.content;
  
  const jsonMatch = content.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error('Resposta inválida da IA');
  }
  
  return JSON.parse(jsonMatch[0]);
};