import { useState, useCallback, useEffect, useRef } from 'react';
import {
  initialUserData,
  levelRoadmap,
  earningActivities,
  initialRecentActivities,
  initialDailyChecklist,
  achievementBadges
} from '../data/levelData';

const STORAGE_KEY = 'veloop_levelup_state_v2';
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

const loadSavedState = () => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch {
    // Ignore parse errors
  }
  return null;
};

/**
 * Resolves current tier, next tier, and next reward configuration cleanly from levelRoadmap (Levels 01-15).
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

const evaluateBadgeCondition = (badge, userData, unlockedCount, claimedRewardsCount) => {
  switch (badge.metric) {
    case 'gamesPlayed':
      return (userData.gamesPlayed || 0) >= badge.target;
    case 'currentXP':
      return (userData.currentXP || 0) >= badge.target;
    case 'dailyTasksCompleted':
      return (userData.dailyTasksCompleted || 0) >= badge.target;
    case 'streakDays':
      return (userData.streakDays || 0) >= badge.target;
    case 'referralsCount':
      return (userData.referralsCount || 0) >= badge.target;
    case 'bestMemoryMovesInv':
      return (userData.bestMemoryMoves || 99) <= badge.target;
    case 'bestReactionMsInv':
      return (userData.bestReactionMs || 9999) <= badge.target;
    case 'maxComboReached':
      return (userData.maxComboReached || 0) >= badge.target;
    case 'highScoreXPGame':
      return (userData.highScoreXPGame || 0) >= badge.target;
    case 'gemsBalance':
      return (userData.gemsBalance || 0) >= badge.target;
    case 'claimedRewardsCount':
      return claimedRewardsCount >= badge.target;
    case 'currentLevel':
      return (userData.currentLevel || 1) >= badge.target;
    case 'veBalance':
      return (userData.veBalance || 0) >= badge.target;
    case 'unlockedBadgesCount':
      return unlockedCount >= badge.target;
    default:
      return false;
  }
};

export const useLevelProgress = () => {
  const saved = loadSavedState();

  const [userData, setUserData] = useState(() => {
    if (saved?.userData) return saved.userData;
    return {
      ...initialUserData,
      highScoreXPGame: getSavedHighScore(initialUserData.highScoreXPGame || 92)
    };
  });

  const [activitiesList, setActivitiesList] = useState(() => saved?.activitiesList || earningActivities);
  const [recentActivitiesList, setRecentActivitiesList] = useState(
    () => saved?.recentActivitiesList || initialRecentActivities
  );
  const [dailyChecklist, setDailyChecklist] = useState(() => saved?.dailyChecklist || initialDailyChecklist);
  const [unlockedBadgeIds, setUnlockedBadgeIds] = useState(
    () => saved?.unlockedBadgeIds || ['first-victory', 'xp-hunter', 'daily-warrior', 'streak-guardian', 'gold-champion', 'combo-ace', 'social-catalyst', 'memory-maestro', 'reflex-titan']
  );
  const [claimedRewardIds, setClaimedRewardIds] = useState(() => saved?.claimedRewardIds || []);
  const [dailyBonusClaimed, setDailyBonusClaimed] = useState(() => saved?.dailyBonusClaimed || false);
  const [activeBooster, setActiveBooster] = useState(() => saved?.activeBooster || null);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [uiPreviewMode, setUiPreviewMode] = useState('normal'); // 'normal' | 'loading' | 'empty' | 'error'
  const [pendingLevelUp, setPendingLevelUp] = useState(null);
  const [achievementToast, setAchievementToast] = useState(null);
  const [vaultReveal, setVaultReveal] = useState(null);
  const prevLevelRef = useRef(userData.currentLevel);

  // Detect automatic level-ups outside state updaters (React 19 StrictMode safe)
  useEffect(() => {
    if (userData.currentLevel > prevLevelRef.current) {
      const sorted = [...levelRoadmap].sort((a, b) => a.level - b.level);
      const reachedTier = sorted.find((t) => t.level === userData.currentLevel);
      if (reachedTier) {
        setPendingLevelUp({
          level: reachedTier.level,
          reward: {
            veAmount: reachedTier.reward?.veAmount || 500,
            gemsAmount: reachedTier.reward?.gemsAmount || 25,
            spins: reachedTier.reward?.spins || 2,
            perks: reachedTier.perks || []
          }
        });
      }
    }
    prevLevelRef.current = userData.currentLevel;
  }, [userData.currentLevel]);

  // Persist to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          userData,
          activitiesList,
          recentActivitiesList: recentActivitiesList.slice(0, 30),
          dailyChecklist,
          unlockedBadgeIds,
          claimedRewardIds,
          dailyBonusClaimed,
          activeBooster
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [
    userData,
    activitiesList,
    recentActivitiesList,
    dailyChecklist,
    unlockedBadgeIds,
    claimedRewardIds,
    dailyBonusClaimed,
    activeBooster
  ]);

  // Evaluate newly unlocked achievement badges dynamically
  useEffect(() => {
    const newlyUnlocked = [];
    let countSnapshot = unlockedBadgeIds.length;

    for (const badge of achievementBadges) {
      if (!unlockedBadgeIds.includes(badge.id)) {
        if (evaluateBadgeCondition(badge, userData, countSnapshot, claimedRewardIds.length)) {
          newlyUnlocked.push(badge);
          countSnapshot += 1;
        }
      }
    }

    if (newlyUnlocked.length > 0) {
      setUnlockedBadgeIds((prev) => [...prev, ...newlyUnlocked.map((b) => b.id)]);
      const latest = newlyUnlocked[0];
      setAchievementToast(latest);
      setTimeout(() => {
        setAchievementToast((curr) => (curr?.id === latest.id ? null : curr));
      }, 4200);
    }
  }, [userData, unlockedBadgeIds, claimedRewardIds]);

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

  const getEffectiveMultiplier = useCallback(() => {
    if (activeBooster && activeBooster.remainingUses > 0) {
      return activeBooster.multiplier;
    }
    return 1;
  }, [activeBooster]);

  const addRewards = useCallback(
    ({ xp = 0, ves = 0, gems = 0, score, gameTitle, statsPatch = {}, applyBooster = true }) => {
      const boosterMult = applyBooster ? getEffectiveMultiplier() : 1;
      const finalXP = Math.round(xp * boosterMult);

      if (applyBooster && activeBooster && activeBooster.remainingUses > 0 && xp > 0) {
        setActiveBooster((prev) => {
          if (!prev) return null;
          const nextUses = prev.remainingUses - 1;
          return nextUses > 0 ? { ...prev, remainingUses: nextUses } : null;
        });
      }

      setUserData((prev) => {
        const nextXP = prev.currentXP + finalXP;
        const { activeTier, nextTier } = resolveTierProgress(nextXP, prev.currentLevel);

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
          ...statsPatch,
          currentLevel: activeTier.level,
          currentTierName: activeTier.name,
          currentXP: nextXP,
          nextLevel: nextTier ? nextTier.level : activeTier.level,
          requiredXP: activeTier.maxXP,
          tierMinXP: activeTier.minXP,
          veBalance: prev.veBalance + ves,
          gemsBalance: prev.gemsBalance + gems,
          todayXPEarned: prev.todayXPEarned + finalXP,
          todayVEsEarned: prev.todayVEsEarned + ves,
          highScoreXPGame: updatedHighScore,
          nextLevelReward
        };
      });

      if (gameTitle) {
        pushRecentActivity({
          type: 'game',
          title: gameTitle,
          xp: finalXP ? `+${finalXP} XP` : null,
          ves: ves ? `+${ves} VEs` : null,
          category: 'Games',
          icon: ves >= finalXP ? 'coins' : 'gamepad'
        });
      }

      return finalXP;
    },
    [activeBooster, getEffectiveMultiplier, pushRecentActivity]
  );

  const handleGameRewardEarned = useCallback(
    ({ score, xpEarned, veEarned, gemsEarned, gameName = 'XP Catcher', stats = {}, reactionMs, memoryMoves }) => {
      setUserData((prev) => {
        const nextBestReaction =
          typeof reactionMs === 'number' && reactionMs > 0
            ? Math.min(prev.bestReactionMs || 9999, reactionMs)
            : prev.bestReactionMs;
        const nextBestMemory =
          typeof memoryMoves === 'number' && memoryMoves > 0
            ? Math.min(prev.bestMemoryMoves || 99, memoryMoves)
            : prev.bestMemoryMoves;
        const nextMaxCombo = Math.max(prev.maxComboReached || 0, stats.maxCombo || 0);

        return {
          ...prev,
          gamesPlayed: (prev.gamesPlayed || 0) + 1,
          bestReactionMs: nextBestReaction,
          bestMemoryMoves: nextBestMemory,
          maxComboReached: nextMaxCombo
        };
      });

      addRewards({
        xp: xpEarned,
        ves: veEarned,
        gems: gemsEarned || 0,
        score,
        gameTitle: `${gameName} (${score} pts)`
      });
    },
    [addRewards]
  );

  const handleCompleteMissionItem = useCallback(
    (missionId) => {
      const targetMission = dailyChecklist.find((m) => m.id === missionId && !m.completed);
      if (!targetMission) return null;

      setDailyChecklist((prev) =>
        prev.map((m) => (m.id === missionId ? { ...m, completed: true } : m))
      );

      setUserData((prev) => ({
        ...prev,
        dailyTasksCompleted: Math.min(prev.dailyTasksTotal, prev.dailyTasksCompleted + 1)
      }));

      const creditedXP = addRewards({ xp: targetMission.xp, ves: targetMission.ves });
      pushRecentActivity({
        type: 'task',
        title: targetMission.title,
        xp: `+${creditedXP} XP`,
        ves: `+${targetMission.ves} VEs`,
        category: 'Tasks',
        icon: 'check-circle'
      });
      return targetMission;
    },
    [addRewards, dailyChecklist, pushRecentActivity]
  );

  const handleClaimActivityReward = useCallback(
    (act, customNote) => {
      if (act.id === 'refer-earn') {
        setUserData((prev) => ({
          ...prev,
          referralsCount: (prev.referralsCount || 0) + 1
        }));
      }

      const creditedXP = addRewards({
        xp: act.xpReward,
        ves: act.veReward || 0
      });

      if (act.id === 'watch-earn') {
        setActivitiesList((prev) =>
          prev.map((item) => {
            if (item.id !== 'watch-earn') return item;
            const currentCount = parseInt((item.cooldown || '5').split('/')[0], 10) || 5;
            const nextCount = Math.min(10, currentCount + 1);
            return { ...item, cooldown: `${nextCount}/10 clips today` };
          })
        );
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
        xp: `+${creditedXP} XP`,
        ves: act.veReward ? `+${act.veReward} VEs` : null,
        category:
          act.id === 'refer-earn'
            ? 'Referral'
            : act.category === 'Tasks'
              ? 'Tasks'
              : act.category === 'Games'
                ? 'Games'
                : 'Tasks',
        icon:
          act.iconType === 'tasks'
            ? 'check-circle'
            : act.iconType === 'video'
              ? 'play'
              : act.iconType === 'refer'
                ? 'users'
                : 'gamepad'
      });
    },
    [addRewards, pushRecentActivity]
  );

  const handleClaimRewardItem = useCallback(
    (rewardItem) => {
      if (claimedRewardIds.includes(rewardItem.id)) {
        return { ok: false, reason: 'Already claimed' };
      }
      if (rewardItem.minLevelRequired && userData.currentLevel < rewardItem.minLevelRequired) {
        return { ok: false, reason: `Requires Level ${String(rewardItem.minLevelRequired).padStart(2, '0')}` };
      }
      if (rewardItem.costType === 'VEs' && userData.veBalance < rewardItem.costAmount) {
        return { ok: false, reason: 'Insufficient VE Coins' };
      }
      if (rewardItem.costType === 'Gems' && userData.gemsBalance < rewardItem.costAmount) {
        return { ok: false, reason: 'Insufficient Gems' };
      }

      setClaimedRewardIds((prev) => [...prev, rewardItem.id]);

      setUserData((prev) => ({
        ...prev,
        veBalance:
          prev.veBalance - (rewardItem.costType === 'VEs' ? rewardItem.costAmount : 0),
        gemsBalance:
          prev.gemsBalance - (rewardItem.costType === 'Gems' ? rewardItem.costAmount : 0)
      }));

      const { xp = 0, gems = 0, ves = 0 } = rewardItem.guaranteedReward || {};
      const creditedXP = addRewards({ xp, ves, gems, applyBooster: false });

      pushRecentActivity({
        type: 'milestone',
        title: `Redeemed: ${rewardItem.title}`,
        xp: creditedXP ? `+${creditedXP} XP` : null,
        ves: ves ? `+${ves} VEs` : null,
        category: 'Tasks',
        icon: 'sparkles'
      });

      setVaultReveal({
        ...rewardItem,
        creditedXP,
        gems,
        ves
      });

      return { ok: true };
    },
    [addRewards, claimedRewardIds, pushRecentActivity, userData.currentLevel, userData.gemsBalance, userData.veBalance]
  );

  const handleClaimDailyBonus = useCallback(() => {
    if (dailyBonusClaimed) return false;
    setDailyBonusClaimed(true);
    const bonusXP = Math.round(60 * (userData.streakMultiplier || 1.25));
    const bonusVEs = 30;
    const bonusGems = 5;
    addRewards({ xp: bonusXP, ves: bonusVEs, gems: bonusGems, applyBooster: false });
    pushRecentActivity({
      type: 'streak',
      title: `Daily Login Bonus (${userData.streakDays}D Streak)`,
      xp: `+${bonusXP} XP`,
      ves: `+${bonusVEs} VEs`,
      category: 'Streak',
      icon: 'flame'
    });
    return true;
  }, [addRewards, dailyBonusClaimed, pushRecentActivity, userData.streakDays, userData.streakMultiplier]);

  const handleActivateBooster = useCallback(
    (booster) => {
      if (userData.gemsBalance < booster.gemCost) {
        return { ok: false, reason: 'Not enough Gems' };
      }
      setUserData((prev) => ({
        ...prev,
        gemsBalance: prev.gemsBalance - booster.gemCost
      }));
      setActiveBooster({
        id: booster.id,
        name: booster.name,
        multiplier: booster.multiplier,
        remainingUses: booster.uses
      });
      pushRecentActivity({
        type: 'booster',
        title: `Activated ${booster.name}`,
        xp: `${booster.multiplier}x`,
        ves: null,
        category: 'Tasks',
        icon: 'sparkles'
      });
      return { ok: true };
    },
    [pushRecentActivity, userData.gemsBalance]
  );

  const handleUpdateProfile = useCallback(({ name, avatarId }) => {
    setUserData((prev) => ({
      ...prev,
      name: name?.trim() ? name.trim() : prev.name,
      avatarId: avatarId || prev.avatarId
    }));
  }, []);

  const handleClaimLevelUp = useCallback(() => {
    setUserData((prev) => {
      const targetLevelNum = pendingLevelUp?.level || Math.min(levelRoadmap.length, prev.nextLevel);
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

  const handleResetProgress = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    setUserData({
      ...initialUserData,
      highScoreXPGame: getSavedHighScore(initialUserData.highScoreXPGame || 92)
    });
    setActivitiesList(earningActivities);
    setRecentActivitiesList(initialRecentActivities);
    setDailyChecklist(initialDailyChecklist);
    setUnlockedBadgeIds(['first-victory', 'xp-hunter', 'daily-warrior', 'streak-guardian', 'gold-champion', 'combo-ace', 'social-catalyst', 'memory-maestro', 'reflex-titan']);
    setClaimedRewardIds([]);
    setDailyBonusClaimed(false);
    setActiveBooster(null);
    setPendingLevelUp(null);
    setUiPreviewMode('normal');
  }, []);

  const retryLoad = useCallback(() => {
    setError(null);
    setUiPreviewMode('normal');
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 600);
  }, []);

  return {
    userData,
    activitiesList,
    recentActivitiesList: uiPreviewMode === 'empty' ? [] : recentActivitiesList,
    dailyChecklist,
    unlockedBadgeIds,
    claimedRewardIds,
    dailyBonusClaimed,
    activeBooster,
    isLoading: isLoading || uiPreviewMode === 'loading',
    error: uiPreviewMode === 'error' ? "We couldn't load your level information right now." : error,
    uiPreviewMode,
    setUiPreviewMode,
    pendingLevelUp,
    setPendingLevelUp,
    achievementToast,
    setAchievementToast,
    vaultReveal,
    setVaultReveal,
    setIsLoading,
    setError,
    retryLoad,
    handleGameRewardEarned,
    handleClaimActivityReward,
    handleCompleteMissionItem,
    handleClaimLevelUp,
    handleClaimRewardItem,
    handleClaimDailyBonus,
    handleActivateBooster,
    handleUpdateProfile,
    handleResetProgress
  };
};

export default useLevelProgress;
