import { useState, useCallback } from 'react';
import {
  initialUserData,
  levelRoadmap,
  earningActivities,
  initialRecentActivities,
  initialDailyChecklist
} from '../data/levelData';

const HIGH_SCORE_STORAGE_KEY = 'veloop_xp_catcher_high_score';

const getSavedHighScore = (fallback) => {
  try {
    const raw = window.localStorage.getItem(HIGH_SCORE_STORAGE_KEY);
    if (raw) {
      const parsed = Number(raw);
      if (!Number.isNaN(parsed) && parsed > 0) {
        return Math.max(parsed, fallback);
      }
    }
  } catch {
    // Ignore storage access errors
  }
  return fallback;
};

/**
 * Resolves current tier, next tier, and next reward configuration cleanly from levelRoadmap.
 */
const resolveTierProgress = (xp, currentLevelFallback) => {
  const sorted = [...levelRoadmap].sort((a, b) => a.level - b.level);
  let activeTier = sorted.find((t) => xp >= t.minXP && xp < t.maxXP);

  if (!activeTier) {
    if (xp >= sorted[sorted.length - 1].maxXP) {
      activeTier = sorted[sorted.length - 1];
    } else {
      activeTier = sorted.find((t) => t.level === currentLevelFallback) || sorted[0];
    }
  }

  const nextTier = sorted.find((t) => t.level === activeTier.level + 1) || null;
  return { activeTier, nextTier };
};

export const useLevelProgress = () => {
  const [userData, setUserData] = useState(() => ({
    ...initialUserData,
    highScoreXPGame: getSavedHighScore(initialUserData.highScoreXPGame || 92)
  }));
  const [activitiesList, setActivitiesList] = useState(earningActivities);
  const [recentActivitiesList, setRecentActivitiesList] = useState(initialRecentActivities);
  const [dailyChecklist, setDailyChecklist] = useState(initialDailyChecklist);
  const [clipsWatchedToday, setClipsWatchedToday] = useState(5);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pendingLevelUp, setPendingLevelUp] = useState(null);

  const pushRecentActivity = useCallback((entry) => {
    setRecentActivitiesList((prev) => [
      {
        id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        time: 'Just now',
        ...entry
      },
      ...prev
    ]);
  }, []);

  const addRewards = useCallback(({ xp = 0, ves = 0, gems = 0, score, gameTitle }) => {
    setUserData((prev) => {
      const nextXP = prev.currentXP + xp;
      const { activeTier, nextTier } = resolveTierProgress(nextXP, prev.currentLevel);
      const leveledUp = activeTier.level > prev.currentLevel;

      const updatedHighScore =
        typeof score === 'number'
          ? Math.max(prev.highScoreXPGame || 0, score)
          : prev.highScoreXPGame;

      if (typeof score === 'number' && updatedHighScore > (prev.highScoreXPGame || 0)) {
        try {
          window.localStorage.setItem(HIGH_SCORE_STORAGE_KEY, String(updatedHighScore));
        } catch {
          // Ignore storage errors
        }
      }

      if (leveledUp) {
        setPendingLevelUp({
          level: activeTier.level,
          reward: {
            veAmount: activeTier.reward?.veAmount || 500,
            gemsAmount: activeTier.reward?.gemsAmount || 25,
            spins: activeTier.reward?.spins || 2,
            perks: activeTier.perks || []
          }
        });
      }

      const nextLevelReward = nextTier
        ? {
            type: `${nextTier.name} Vault`,
            title: `${nextTier.name} Vault`,
            veAmount: nextTier.reward?.veAmount || 500,
            gemsAmount: nextTier.reward?.gemsAmount || 25,
            spins: nextTier.reward?.spins || 2,
            badgeName: nextTier.name,
            perks: nextTier.perks || []
          }
        : prev.nextLevelReward;

      return {
        ...prev,
        currentLevel: activeTier.level,
        currentTierName: activeTier.name,
        currentXP: nextXP,
        nextLevel: nextTier ? nextTier.level : activeTier.level,
        requiredXP: activeTier.maxXP,
        tierMinXP: activeTier.minXP,
        veBalance: prev.veBalance + ves,
        gemsBalance: prev.gemsBalance + gems,
        todayXPEarned: prev.todayXPEarned + xp,
        todayVEsEarned: prev.todayVEsEarned + ves,
        highScoreXPGame: updatedHighScore,
        nextLevelReward
      };
    });

    if (gameTitle) {
      pushRecentActivity({
        type: 'game',
        title: gameTitle,
        xp: xp ? `+${xp} XP` : null,
        ves: ves ? `+${ves} VEs` : null,
        category: 'Games',
        icon: ves >= xp ? 'coins' : 'gamepad'
      });
    }
  }, [pushRecentActivity]);

  const handleGameRewardEarned = useCallback(({ score, xpEarned, veEarned, gemsEarned, gameName = 'XP Catcher' }) => {
    addRewards({
      xp: xpEarned,
      ves: veEarned,
      gems: gemsEarned || 0,
      score,
      gameTitle: `${gameName} (${score} pts)`
    });
  }, [addRewards]);

  const handleCompleteMissionItem = useCallback((missionId) => {
    let targetMission = null;
    setDailyChecklist((prev) =>
      prev.map((m) => {
        if (m.id === missionId && !m.completed) {
          targetMission = m;
          return { ...m, completed: true };
        }
        return m;
      })
    );

    if (targetMission) {
      setUserData((prev) => ({
        ...prev,
        dailyTasksCompleted: Math.min(prev.dailyTasksTotal, prev.dailyTasksCompleted + 1)
      }));
      addRewards({ xp: targetMission.xp, ves: targetMission.ves });
      pushRecentActivity({
        type: 'task',
        title: targetMission.title,
        xp: `+${targetMission.xp} XP`,
        ves: `+${targetMission.ves} VEs`,
        category: 'Tasks',
        icon: 'check-circle'
      });
    }
    return targetMission;
  }, [addRewards, pushRecentActivity]);

  const handleClaimActivityReward = useCallback((act, customNote) => {
    addRewards({
      xp: act.xpReward,
      ves: act.veReward || 0
    });

    if (act.id === 'watch-earn') {
      setClipsWatchedToday((c) => {
        const nextCount = Math.min(10, c + 1);
        setActivitiesList((prev) =>
          prev.map((item) =>
            item.id === 'watch-earn' ? { ...item, cooldown: `${nextCount}/10 clips today` } : item
          )
        );
        return nextCount;
      });
    }

    if (act.id === 'daily-tasks') {
      setUserData((prev) => ({
        ...prev,
        dailyTasksCompleted: Math.min(prev.dailyTasksTotal, prev.dailyTasksCompleted + 1)
      }));
    }

    pushRecentActivity({
      type: act.iconType,
      title: customNote || act.title,
      xp: `+${act.xpReward} XP`,
      ves: act.veReward ? `+${act.veReward} VEs` : null,
      category: act.id === 'refer-earn' ? 'Referral' : act.category === 'Tasks' ? 'Tasks' : act.category === 'Games' ? 'Games' : 'Tasks',
      icon:
        act.iconType === 'tasks'
          ? 'check-circle'
          : act.iconType === 'video'
            ? 'play'
            : act.iconType === 'refer'
              ? 'users'
              : 'gamepad'
    });
  }, [addRewards, pushRecentActivity]);

  const handleClaimLevelUp = useCallback(() => {
    setUserData((prev) => {
      const targetLevelNum = pendingLevelUp?.level || Math.min(8, prev.nextLevel);
      const sorted = [...levelRoadmap].sort((a, b) => a.level - b.level);
      const reachedTier = sorted.find((t) => t.level === targetLevelNum) || sorted[sorted.length - 1];
      const nextTier = sorted.find((t) => t.level === reachedTier.level + 1) || null;

      const rewardVEs = pendingLevelUp?.reward?.veAmount ?? prev.nextLevelReward?.veAmount ?? 500;
      const rewardGems = pendingLevelUp?.reward?.gemsAmount ?? prev.nextLevelReward?.gemsAmount ?? 25;

      const nextXP = Math.max(prev.currentXP, reachedTier.minXP);

      return {
        ...prev,
        currentLevel: reachedTier.level,
        currentTierName: reachedTier.name,
        currentXP: nextXP,
        nextLevel: nextTier ? nextTier.level : reachedTier.level,
        requiredXP: reachedTier.maxXP,
        tierMinXP: reachedTier.minXP,
        veBalance: prev.veBalance + rewardVEs,
        gemsBalance: prev.gemsBalance + rewardGems,
        todayVEsEarned: prev.todayVEsEarned + rewardVEs,
        nextLevelReward: nextTier
          ? {
              type: `${nextTier.name} Vault`,
              title: `${nextTier.name} Vault`,
              veAmount: nextTier.reward?.veAmount || 500,
              gemsAmount: nextTier.reward?.gemsAmount || 25,
              spins: nextTier.reward?.spins || 2,
              badgeName: nextTier.name,
              perks: nextTier.perks || []
            }
          : prev.nextLevelReward
      };
    });

    pushRecentActivity({
      type: 'milestone',
      title: `Tier Milestone Claimed`,
      xp: null,
      ves: `+${pendingLevelUp?.reward?.veAmount || userData.nextLevelReward?.veAmount || 500} VEs`,
      category: 'Streak',
      icon: 'flame'
    });
    setPendingLevelUp(null);
  }, [pendingLevelUp, pushRecentActivity, userData.nextLevelReward]);

  const retryLoad = useCallback(() => {
    setError(null);
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 600);
  }, []);

  return {
    userData,
    activitiesList,
    recentActivitiesList,
    dailyChecklist,
    clipsWatchedToday,
    isLoading,
    error,
    pendingLevelUp,
    setPendingLevelUp,
    setIsLoading,
    setError,
    retryLoad,
    handleGameRewardEarned,
    handleClaimActivityReward,
    handleCompleteMissionItem,
    handleClaimLevelUp
  };
};

export default useLevelProgress;
