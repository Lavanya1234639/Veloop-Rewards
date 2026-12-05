import React, { useState, useEffect } from 'react';
import styles from './Game.module.css';
import GameStart from './GameStart';
import GamePlay from './GamePlay';
import MemoryMatchPlay from './MemoryMatchPlay';
import ReactionSpeedPlay from './ReactionSpeedPlay';
import ReflexSprintPlay from './ReflexSprintPlay';
import GameResult from './GameResult';
import { Magnet, Zap, Brain, Gauge, Sparkles } from 'lucide-react';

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
  onModeChange,
  isUnavailable = false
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
        {/* 4-Mode Skill Arcade Selector */}
        <div className={styles.modeTabsBar} role="tablist" aria-label="Mini-Game Mode Selector">
          <button
            role="tab"
            aria-selected={activeMode === 'catcher'}
            onClick={() => switchMode('catcher')}
            className={`${styles.modeTabBtn} ${activeMode === 'catcher' ? styles.modeTabActive : ''}`}
          >
            <Magnet size={13} />
            <span>Catcher</span>
          </button>
          <button
            role="tab"
            aria-selected={activeMode === 'memory'}
            onClick={() => switchMode('memory')}
            className={`${styles.modeTabBtn} ${activeMode === 'memory' ? styles.modeTabActive : ''}`}
          >
            <Brain size={13} />
            <span>Memory</span>
          </button>
          <button
            role="tab"
            aria-selected={activeMode === 'reaction'}
            onClick={() => switchMode('reaction')}
            className={`${styles.modeTabBtn} ${activeMode === 'reaction' ? styles.modeTabActive : ''}`}
          >
            <Gauge size={13} />
            <span>Reaction</span>
          </button>
          <button
            role="tab"
            aria-selected={activeMode === 'sprint'}
            onClick={() => switchMode('sprint')}
            className={`${styles.modeTabBtn} ${activeMode === 'sprint' ? styles.modeTabActive : ''}`}
          >
            <Zap size={13} />
            <span>Sprint</span>
          </button>
        </div>

        {isUnavailable ? (
          <div className={styles.startScreen} style={{ justifyContent: 'center', gap: '12px' }}>
            <div
              style={{
                width: '58px',
                height: '58px',
                borderRadius: '18px',
                background: 'rgba(168, 85, 247, 0.16)',
                border: '1px solid rgba(168, 85, 247, 0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#C084FC'
              }}
            >
              <Sparkles size={26} />
            </div>
            <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.3rem', fontWeight: 900, color: '#FFFFFF', margin: 0 }}>
              New challenge coming soon.
            </h3>
            <p style={{ color: '#94A3B8', fontSize: '0.84rem', maxWidth: '300px', margin: 0, lineHeight: 1.5 }}>
              This arcade arena is rotating seasonal challenges. Switch modes or check back shortly.
            </p>
          </div>
        ) : (
          <>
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

            {gameState === 'playing' && activeMode === 'memory' && (
              <MemoryMatchPlay
                onGameOver={handleGameOver}
                onQuit={handleBackToLobby}
                onOpenInfo={onOpenRulesInfo}
              />
            )}

            {gameState === 'playing' && activeMode === 'reaction' && (
              <ReactionSpeedPlay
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
          </>
        )}
      </div>
    </div>
  );
};

export default GameContainer;
