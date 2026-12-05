import React, { useState, useEffect } from 'react';
import styles from './Game.module.css';
import GameStart from './GameStart';
import GamePlay from './GamePlay';
import ReflexSprintPlay from './ReflexSprintPlay';
import GameResult from './GameResult';
import { Magnet, Zap } from 'lucide-react';

export const GameContainer = ({
  currentXP,
  requiredXP,
  currentLevel,
  nextLevel,
  onRewardEarned,
  onBackToOverview,
  highScore = 92,
  onOpenRulesInfo,
  selectedMode = 'catcher',
  onModeChange
}) => {
  const [gameState, setGameState] = useState('start');
  const [lastResult, setLastResult] = useState(null);
  const [roundsPlayed, setRoundsPlayed] = useState(0);
  const [activeMode, setActiveMode] = useState(selectedMode);

  useEffect(() => {
    setActiveMode(selectedMode);
    setGameState('start');
  }, [selectedMode]);

  const switchMode = (mode) => {
    setActiveMode(mode);
    setGameState('start');
    if (onModeChange) onModeChange(mode);
  };

  const handleStart = () => {
    setGameState('playing');
  };

  const handleGameOver = (resultData) => {
    setRoundsPlayed((r) => r + 1);
    setLastResult({
      ...resultData,
      previousBest: highScore
    });
    setGameState('result');
    if (onRewardEarned) {
      onRewardEarned(resultData);
    }
  };

  const handlePlayAgain = () => {
    setGameState('playing');
  };

  const handleBackToLobby = () => {
    setGameState('start');
  };

  return (
    <div style={{ width: '100%' }}>
      <div className={styles.gameWrapper}>
        <span className="hud-corner-bl" aria-hidden="true" />
        <span className="hud-corner-br" aria-hidden="true" />
        {/* Game Mode Selector Tabs (Always crisp & interactive) */}
        <div className={styles.modeTabsBar} role="tablist" aria-label="Mini-Game Mode Selector">
          <button
            role="tab"
            aria-selected={activeMode === 'catcher'}
            onClick={() => switchMode('catcher')}
            className={`${styles.modeTabBtn} ${activeMode === 'catcher' ? styles.modeTabActive : ''}`}
          >
            <Magnet size={14} />
            <span>XP Catcher</span>
          </button>
          <button
            role="tab"
            aria-selected={activeMode === 'sprint'}
            onClick={() => switchMode('sprint')}
            className={`${styles.modeTabBtn} ${activeMode === 'sprint' ? styles.modeTabActive : ''}`}
          >
            <Zap size={14} />
            <span>VE Reflex Sprint</span>
          </button>
        </div>

        {gameState === 'start' && (
          <GameStart
            gameMode={activeMode}
            onStart={handleStart}
            onOpenRules={onOpenRulesInfo}
            highScore={highScore}
            roundsPlayed={roundsPlayed}
          />
        )}

        {gameState === 'playing' && activeMode === 'catcher' && (
          <GamePlay
            onGameOver={handleGameOver}
            onQuit={handleBackToLobby}
            onOpenInfo={onOpenRulesInfo}
          />
        )}

        {gameState === 'playing' && activeMode === 'sprint' && (
          <ReflexSprintPlay
            onGameOver={handleGameOver}
            onQuit={handleBackToLobby}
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
            onBackToStart={handleBackToLobby}
            onBackToDashboard={onBackToOverview}
          />
        )}
      </div>
    </div>
  );
};

export default GameContainer;
