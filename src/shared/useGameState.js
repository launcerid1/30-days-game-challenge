import { create } from 'zustand'

export const useGameState = create((set) => ({
  score: 0,
  lives: 3,
  stage: 1,
  gameOver: false,
  isPlaying: false,

  startGame: () => set({ isPlaying: true, gameOver: false }),
  endGame: () => set({ isPlaying: false, gameOver: true }),
  resetGame: () => set({ score: 0, lives: 3, stage: 1, gameOver: false, isPlaying: true }),
  addScore: (points = 1) => set((state) => ({ score: state.score + points })),
  loseLife: () => set((state) => {
    const newLives = state.lives - 1
    return {
      lives: newLives,
      gameOver: newLives <= 0,
      isPlaying: newLives > 0,
    }
  }),
  nextStage: () => set((state) => ({ stage: Math.min(state.stage + 1, 5) })),
}))
