import React, { useState } from 'react';
import styles from './Game.module.css';
import GameStart from './GameStart';
import GamePlay from './GamePlay';
import GameResult from './GameResult';

export const GameContainer = ({ 
  currentXP, 
  requiredXP, 
  currentLevel, 
  nextLevel, 
  onRewardEarned, 
  onClose, 
  highScore = 92,
  onOpenRulesInfo
}) => {
  const [gameState, setGameState] = useState('start');
  const [lastResult, setLastResult] = useState(null);

  const handleStart = () => {
    setGameState('playing');
  };

  const handleGameOver = (resultData) => {
    setLastResult({ ...resultData, highScore });
    setGameState('result');
    if (onRewardEarned) {
      onRewardEarned(resultData);
    }
  };

  const handlePlayAgain = () => {
    setGameState('playing');
  };

  return (
    <div style={{ width: '100%' }}>
      {gameState === 'start' && (
        <div className={styles.gameWrapper}>
          <GameStart 
            onStart={handleStart} 
            onBack={onClose} 
            highScore={highScore}
          />
        </div>
      )}

      {gameState === 'playing' && (
        <GamePlay 
          onGameOver={handleGameOver} 
          onQuit={() => setGameState('start')} 
          onOpenInfo={onOpenRulesInfo}
        />
      )}

      {gameState === 'result' && lastResult && (
        <GameResult 
          result={lastResult}
          currentXP={currentXP}
          requiredXP={requiredXP}
          currentLevel={currentLevel}
          nextLevel={nextLevel}
          onPlayAgain={handlePlayAgain}
          onBackToDashboard={onClose}
        />
      )}
    </div>
  );
};
export default GameContainer;
