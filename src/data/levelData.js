// VELOOP Rewards - Level Progression, Achievements, Rewards & Earning Architecture

export const initialUserData = {
  name: "VeLooper",
  avatarId: "cyber-falcon",
  currentLevel: 5,
  currentTierName: "Platinum Champion",
  currentXP: 6420,
  nextLevel: 6,
  requiredXP: 8000,
  tierMinXP: 6000,
  veBalance: 1240,
  gemsBalance: 85,
  streakDays: 7,
  streakMultiplier: 1.25,
  dailyTasksCompleted: 4,
  dailyTasksTotal: 8,
  todayXPEarned: 215,
  todayVEsEarned: 35,
  highScoreXPGame: 92,
  bestReactionMs: 242,
  bestMemoryMoves: 14,
  gamesPlayed: 12,
  maxComboReached: 6,
  referralsCount: 2,
  nextLevelReward: {
    type: "Diamond Vault",
    title: "Diamond Master Vault",
    veAmount: 500,
    gemsAmount: 25,
    spins: 2,
    badgeName: "Diamond Master",
    perks: [
      "Higher daily XP earning ceiling (+500 XP/day)",
      "Unlocks Diamond-tier exclusive weekly tournaments",
      "Instant 2.5X multiplier on arcade mini-games",
      "Zero-fee priority gift card & token redemption"
    ]
  }
};

export const levelRoadmap = [
  {
    level: 1,
    name: "Rookie Loop",
    title: "Tier 1: Starter",
    theme: "steel",
    minXP: 0,
    maxXP: 1000,
    status: "completed",
    reward: { text: "50 VEs", veAmount: 50, gemsAmount: 0 },
    perks: [
      "Access to standard daily check-in",
      "Basic XP Catcher casual play",
      "Standard referral link generation"
    ],
    description: "Your initiation into the VELOOP ecosystem. Establish your profile and begin the loop."
  },
  {
    level: 2,
    name: "Bronze Scout",
    title: "Tier 2: Explorer",
    theme: "bronze",
    minXP: 1000,
    maxXP: 2500,
    status: "completed",
    reward: { text: "100 VEs", veAmount: 100, gemsAmount: 0 },
    perks: [
      "Daily mission checklists unlocked",
      "Streak bonus tracking with 1.1x boost",
      "Access to community leaderboards"
    ],
    description: "Stepping beyond the basics. Earn consistent XP through daily habits and explorer quests."
  },
  {
    level: 3,
    name: "Silver Striker",
    title: "Tier 3: Challenger",
    theme: "silver",
    minXP: 2500,
    maxXP: 4500,
    status: "completed",
    reward: { text: "150 VEs + 5 Gems", veAmount: 150, gemsAmount: 5 },
    perks: [
      "Arcade Mini-Games Hub fully unlocked",
      "First gem rewards for tournament entries",
      "Social referral bonus boosted to +100 XP"
    ],
    description: "A proven contender. Fast reflex arcade games and high-velocity daily tasks."
  },
  {
    level: 4,
    name: "Gold Achiever",
    title: "Tier 4: Elite Earner",
    theme: "gold",
    minXP: 4500,
    maxXP: 6000,
    status: "completed",
    reward: { text: "250 VEs + 10 Gems", veAmount: 250, gemsAmount: 10 },
    perks: [
      "Daily Supply Vault unlockable",
      "2X XP booster hours on weekends",
      "Discounted shop coupon redemptions"
    ],
    description: "Mastery of engagement. High gold yields and recognized prestige across VELOOP."
  },
  {
    level: 5,
    name: "Platinum Champion",
    title: "Tier 5: Current Rank",
    theme: "platinum",
    minXP: 6000,
    maxXP: 8000,
    status: "current",
    reward: { text: "350 VEs + 15 Gems", veAmount: 350, gemsAmount: 15 },
    perks: [
      "Current Active Status with 7-day streak lock",
      "VIP badge frame in leaderboard & tournaments",
      "Instant token withdrawal priority"
    ],
    description: "You Are Here! The revered rank of consistent champions with access to elite reward tiers."
  },
  {
    level: 6,
    name: "Diamond Master",
    title: "Tier 6: Next Target",
    theme: "diamond",
    minXP: 8000,
    maxXP: 12000,
    status: "next",
    reward: { text: "500 VEs + 25 Gems + 2 Spins", veAmount: 500, gemsAmount: 25, spins: 2 },
    perks: [
      "Diamond Master Grand Vault unlocked",
      "Permanent 1.25x XP multiplier on all activities",
      "Access to high-stakes Diamond weekly cups",
      "Guaranteed weekly bonus vault drops"
    ],
    description: "The next frontier! Unlocks the legendary Diamond Vault and elite tournament access."
  },
  {
    level: 7,
    name: "Elite Vanguard",
    title: "Tier 7: Master Strategist",
    theme: "vanguard",
    minXP: 12000,
    maxXP: 18000,
    status: "locked",
    reward: { text: "1,000 VEs + 50 Gems", veAmount: 1000, gemsAmount: 50 },
    perks: [
      "Quantum reactor earning multiplier (1.5x)",
      "Direct concierge customer support channel",
      "Early beta access to new mini-games"
    ],
    description: "Titanium-level mastery. Reserved for dedicated VELOOP network contributors."
  },
  {
    level: 8,
    name: "Apex Legend",
    title: "Tier 8: Hall of Legends",
    theme: "apex",
    minXP: 18000,
    maxXP: 25000,
    status: "locked",
    reward: { text: "1,500 VEs + 75 Gems", veAmount: 1500, gemsAmount: 75 },
    perks: [
      "Mythic Solar Halo Badge & Founder Seal",
      "Permanent 1.75x reward booster",
      "Private seasonal championship access"
    ],
    description: "Legendary status recognized across the global VELOOP leaderboard."
  },
  {
    level: 9,
    name: "Nova Architect",
    title: "Tier 9: Precision Elite",
    theme: "nova",
    minXP: 25000,
    maxXP: 34000,
    status: "locked",
    reward: { text: "2,000 VEs + 90 Gems", veAmount: 2000, gemsAmount: 90 },
    perks: [
      "Exclusive Nova Profile Aura",
      "Priority partner brand drops",
      "Monthly bonus Gem stipend (+20 Gems)"
    ],
    description: "Architectural command over your earning portfolio and streak velocity."
  },
  {
    level: 10,
    name: "Quantum Sentinel",
    title: "Tier 10: Milestone Crest",
    theme: "quantum",
    minXP: 34000,
    maxXP: 45000,
    status: "locked",
    reward: { text: "2,500 VEs + 120 Gems", veAmount: 2500, gemsAmount: 120 },
    perks: [
      "Milestone Tier 10 Collector Seal",
      "Zero-fee instant gift card conversion",
      "2.0x weekend tournament XP multiplier"
    ],
    description: "Double-digit prestige milestone unlocking sovereign fintech reward tiers."
  },
  {
    level: 11,
    name: "Obsidian Paragon",
    title: "Tier 11: Dark Diamond",
    theme: "obsidian",
    minXP: 45000,
    maxXP: 58000,
    status: "locked",
    reward: { text: "3,200 VEs + 150 Gems", veAmount: 3200, gemsAmount: 150 },
    perks: [
      "Obsidian Vault fee waiver",
      "Custom leaderboard crest badge",
      "Bonus daily mission slot unlocked"
    ],
    description: "Unshakeable consistency forged through high-precision arcade & quest mastery."
  },
  {
    level: 12,
    name: "Aether Monarch",
    title: "Tier 12: Royal Tier",
    theme: "aether",
    minXP: 58000,
    maxXP: 74000,
    status: "locked",
    reward: { text: "4,000 VEs + 180 Gems", veAmount: 4000, gemsAmount: 180 },
    perks: [
      "Aether Crown collectible emblem",
      "VIP seasonal mystery vault access",
      "2.25x permanent streak bonus cap"
    ],
    description: "Commanding presence in the upper echelon of VELOOP reward earners."
  },
  {
    level: 13,
    name: "Astral Luminary",
    title: "Tier 13: Stellar Rank",
    theme: "astral",
    minXP: 74000,
    maxXP: 92000,
    status: "locked",
    reward: { text: "5,000 VEs + 220 Gems", veAmount: 5000, gemsAmount: 220 },
    perks: [
      "Astral leaderboard spotlight card",
      "Direct partner merchandise redemptions",
      "Priority beta feature testing invites"
    ],
    description: "Guiding beacon for the community with unmatched weekly engagement."
  },
  {
    level: 14,
    name: "Chronos Guardian",
    title: "Tier 14: Grandmaster",
    theme: "chronos",
    minXP: 92000,
    maxXP: 115000,
    status: "locked",
    reward: { text: "6,500 VEs + 280 Gems", veAmount: 6500, gemsAmount: 280 },
    perks: [
      "Chronos Timekeeper animated badge",
      "2.5x permanent XP & VE multiplier",
      "Dedicated VIP support specialist"
    ],
    description: "One step below immortality. Mastery over time, streaks, and precision games."
  },
  {
    level: 15,
    name: "VELOOP Immortal",
    title: "Tier 15: Supreme Pinnacle",
    theme: "immortal",
    minXP: 115000,
    maxXP: 150000,
    status: "locked",
    reward: { text: "10,000 VEs + 500 Gems + Sovereign Key", veAmount: 10000, gemsAmount: 500, spins: 5 },
    perks: [
      "Permanent Immortal Sovereign Founder Status",
      "3.0x lifetime reward multiplier",
      "Governance council voting & private club access"
    ],
    description: "The ultimate pinnacle of the 15-tier VELOOP ecosystem. Forever etched in the Hall of Legends."
  }
];

export const achievementBadges = [
  {
    id: "first-victory",
    name: "First Victory",
    description: "Complete your first arcade challenge round and earn instant XP.",
    rarity: "Common",
    conditionLabel: "Play 1+ mini-game round",
    metric: "gamesPlayed",
    target: 1,
    xpBonus: 50,
    iconKey: "trophy"
  },
  {
    id: "xp-hunter",
    name: "XP Hunter",
    description: "Accumulate 5,000+ career XP across missions, spotlights, and games.",
    rarity: "Common",
    conditionLabel: "Reach 5,000 Total XP",
    metric: "currentXP",
    target: 5000,
    xpBonus: 75,
    iconKey: "zap"
  },
  {
    id: "daily-warrior",
    name: "Daily Warrior",
    description: "Complete at least 4 daily engagement quests in a single cycle.",
    rarity: "Common",
    conditionLabel: "Complete 4 Daily Quests",
    metric: "dailyTasksCompleted",
    target: 4,
    xpBonus: 60,
    iconKey: "check"
  },
  {
    id: "streak-guardian",
    name: "Streak Guardian",
    description: "Keep an active VELOOP attendance streak alive for 7 consecutive days.",
    rarity: "Rare",
    conditionLabel: "Maintain a 7-Day Streak",
    metric: "streakDays",
    target: 7,
    xpBonus: 120,
    iconKey: "flame"
  },
  {
    id: "social-catalyst",
    name: "Social Catalyst",
    description: "Grow the VELOOP community by referring peers with your invite link.",
    rarity: "Rare",
    conditionLabel: "Refer 2+ Friends",
    metric: "referralsCount",
    target: 2,
    xpBonus: 100,
    iconKey: "users"
  },
  {
    id: "mission-master",
    name: "Mission Master",
    description: "Finish all 8 daily mission slots in a single day for peak efficiency.",
    rarity: "Rare",
    conditionLabel: "Complete 8/8 Daily Quests",
    metric: "dailyTasksCompleted",
    target: 8,
    xpBonus: 180,
    iconKey: "target"
  },
  {
    id: "memory-maestro",
    name: "Memory Maestro",
    description: "Solve the Memory Match Challenge in 14 moves or fewer.",
    rarity: "Rare",
    conditionLabel: "Memory Match ≤ 14 Moves",
    metric: "bestMemoryMovesInv",
    target: 14,
    xpBonus: 150,
    iconKey: "brain"
  },
  {
    id: "reflex-titan",
    name: "Reflex Titan",
    description: "Clock an average reaction time under 250ms in the Reaction Speed Test.",
    rarity: "Epic",
    conditionLabel: "Reaction Speed ≤ 250ms",
    metric: "bestReactionMsInv",
    target: 250,
    xpBonus: 200,
    iconKey: "gauge"
  },
  {
    id: "combo-ace",
    name: "Combo Ace",
    description: "Chain 6+ consecutive catches without missing in XP Catcher.",
    rarity: "Epic",
    conditionLabel: "Reach 6x Catch Combo",
    metric: "maxComboReached",
    target: 6,
    xpBonus: 160,
    iconKey: "sparkles"
  },
  {
    id: "gold-champion",
    name: "Gold Champion",
    description: "Score 90+ points in a single XP Catcher or Reflex Sprint session.",
    rarity: "Epic",
    conditionLabel: "Score 90+ in Arcade",
    metric: "highScoreXPGame",
    target: 90,
    xpBonus: 220,
    iconKey: "crown"
  },
  {
    id: "gem-collector",
    name: "Gem Collector",
    description: "Build a reserve of 100+ Premium Gems in your VELOOP wallet.",
    rarity: "Epic",
    conditionLabel: "Hold 100+ Gems",
    metric: "gemsBalance",
    target: 100,
    xpBonus: 180,
    iconKey: "gem"
  },
  {
    id: "vault-explorer",
    name: "Vault Explorer",
    description: "Redeem your first reward or collectible inside the Rewards Center.",
    rarity: "Rare",
    conditionLabel: "Redeem 1+ Vault Reward",
    metric: "claimedRewardsCount",
    target: 1,
    xpBonus: 120,
    iconKey: "gift"
  },
  {
    id: "diamond-horizon",
    name: "Diamond Horizon",
    description: "Reach Level 06 (Diamond Master) and unlock the Diamond Vault.",
    rarity: "Epic",
    conditionLabel: "Reach Level 06",
    metric: "currentLevel",
    target: 6,
    xpBonus: 300,
    iconKey: "shield"
  },
  {
    id: "high-roller-vault",
    name: "Wealth Architect",
    description: "Hold 2,000+ VE Coins in your verified fintech rewards balance.",
    rarity: "Legendary",
    conditionLabel: "Accumulate 2,000+ VEs",
    metric: "veBalance",
    target: 2000,
    xpBonus: 350,
    iconKey: "coins"
  },
  {
    id: "legendary-player",
    name: "Legendary Player",
    description: "Ascend to Level 10 (Quantum Sentinel) in the 15-tier progression.",
    rarity: "Legendary",
    conditionLabel: "Reach Level 10",
    metric: "currentLevel",
    target: 10,
    xpBonus: 500,
    iconKey: "star"
  },
  {
    id: "sovereign-collector",
    name: "Sovereign Collector",
    description: "Unlock at least 12 distinct achievement badges across the platform.",
    rarity: "Legendary",
    conditionLabel: "Unlock 12+ Badges",
    metric: "unlockedBadgesCount",
    target: 12,
    xpBonus: 600,
    iconKey: "award"
  }
];

export const rewardCatalog = [
  {
    id: "vault-supply-silver",
    title: "Silver Supply Crate",
    category: "Mystery Vault",
    description: "Transparent fintech supply vault guaranteed to drop +120 XP & +15 Gems.",
    costType: "VEs",
    costAmount: 250,
    guaranteedReward: { xp: 120, gems: 15, ves: 0 },
    rarity: "Rare",
    claimOnce: true,
    accent: "#38BDF8"
  },
  {
    id: "vault-amethyst-core",
    title: "Amethyst Surge Vault",
    category: "Mystery Vault",
    description: "High-yield vault containing +320 XP, +30 Gems, and a surge bonus.",
    costType: "VEs",
    costAmount: 500,
    guaranteedReward: { xp: 320, gems: 30, ves: 0 },
    rarity: "Epic",
    claimOnce: true,
    accent: "#C084FC"
  },
  {
    id: "vault-diamond-apex",
    title: "Diamond Master Chest",
    category: "Mystery Vault",
    description: "Elite collector chest granting +750 XP & +60 Gems toward next tier.",
    costType: "VEs",
    costAmount: 950,
    guaranteedReward: { xp: 750, gems: 60, ves: 0 },
    rarity: "Legendary",
    claimOnce: true,
    accent: "#FBBF24"
  },
  {
    id: "collectible-platinum-crest",
    title: "Platinum Sovereign Frame",
    category: "Collectible",
    description: "Limited cosmetic avatar ring displayed on the global leaderboard.",
    costType: "Gems",
    costAmount: 25,
    guaranteedReward: { xp: 150, gems: 0, ves: 50 },
    rarity: "Rare",
    claimOnce: true,
    accent: "#E2E8F0"
  },
  {
    id: "collectible-zero-fee-pass",
    title: "Zero-Fee Redemption Pass",
    category: "Utility Perk",
    description: "Waives network processing fees on your next partner voucher payout.",
    costType: "Gems",
    costAmount: 40,
    guaranteedReward: { xp: 200, gems: 0, ves: 120 },
    rarity: "Epic",
    claimOnce: true,
    accent: "#10B981"
  },
  {
    id: "collectible-founder-key",
    title: "Celestial Vault Key",
    category: "Collectible",
    description: "Prestigious collectible artifact granting an instant +500 XP boost.",
    costType: "XP",
    costAmount: 0,
    minLevelRequired: 6,
    guaranteedReward: { xp: 500, gems: 20, ves: 200 },
    rarity: "Legendary",
    claimOnce: true,
    accent: "#F59E0B"
  }
];

export const xpBoosters = [
  {
    id: "booster-focus-15",
    name: "1.5x Focus Surge",
    multiplier: 1.5,
    durationLabel: "Next 3 Actions",
    uses: 3,
    gemCost: 15,
    description: "Amplifies XP earned from mini-games, daily missions, and spotlight videos by 1.5x."
  },
  {
    id: "booster-apex-20",
    name: "2.0x Apex Overdrive",
    multiplier: 2.0,
    durationLabel: "Next 5 Actions",
    uses: 5,
    gemCost: 30,
    description: "Doubles all XP gains across the platform for your next 5 verified activities."
  }
];

export const leaderboardData = {
  global: [
    { id: "lb-1", username: "AetherNova", level: 12, tierName: "Aether Monarch", xp: 64280, streak: 42, avatar: "solar-crown" },
    { id: "lb-2", username: "KairoVex", level: 10, tierName: "Quantum Sentinel", xp: 38940, streak: 29, avatar: "quantum-orb" },
    { id: "lb-3", username: "VegaPulse", level: 9, tierName: "Nova Architect", xp: 27410, streak: 21, avatar: "emerald-shield" },
    { id: "lb-4", username: "SolsticeFin", level: 7, tierName: "Elite Vanguard", xp: 14850, streak: 16, avatar: "amethyst-gem" },
    { id: "lb-5", username: "ZephVault", level: 6, tierName: "Diamond Master", xp: 9420, streak: 12, avatar: "diamond-crest" },
    { id: "lb-6", username: "OrionLoop", level: 5, tierName: "Platinum Champion", xp: 7180, streak: 9, avatar: "cobalt-fox" },
    { id: "lb-7", username: "LyraMint", level: 5, tierName: "Platinum Champion", xp: 6150, streak: 6, avatar: "silver-wing" },
    { id: "lb-8", username: "NexaVolt", level: 4, tierName: "Gold Achiever", xp: 5240, streak: 5, avatar: "gold-lion" }
  ],
  weekly: [
    { id: "lbw-1", username: "VegaPulse", level: 9, tierName: "Nova Architect", xp: 2890, streak: 21, avatar: "emerald-shield" },
    { id: "lbw-2", username: "AetherNova", level: 12, tierName: "Aether Monarch", xp: 2450, streak: 42, avatar: "solar-crown" },
    { id: "lbw-3", username: "ZephVault", level: 6, tierName: "Diamond Master", xp: 1920, streak: 12, avatar: "diamond-crest" },
    { id: "lbw-4", username: "KairoVex", level: 10, tierName: "Quantum Sentinel", xp: 1580, streak: 29, avatar: "quantum-orb" },
    { id: "lbw-5", username: "OrionLoop", level: 5, tierName: "Platinum Champion", xp: 980, streak: 9, avatar: "cobalt-fox" }
  ],
  monthly: [
    { id: "lbm-1", username: "AetherNova", level: 12, tierName: "Aether Monarch", xp: 11420, streak: 42, avatar: "solar-crown" },
    { id: "lbm-2", username: "KairoVex", level: 10, tierName: "Quantum Sentinel", xp: 9850, streak: 29, avatar: "quantum-orb" },
    { id: "lbm-3", username: "VegaPulse", level: 9, tierName: "Nova Architect", xp: 7940, streak: 21, avatar: "emerald-shield" },
    { id: "lbm-4", username: "SolsticeFin", level: 7, tierName: "Elite Vanguard", xp: 5620, streak: 16, avatar: "amethyst-gem" },
    { id: "lbm-5", username: "ZephVault", level: 6, tierName: "Diamond Master", xp: 4120, streak: 12, avatar: "diamond-crest" }
  ]
};

export const avatarOptions = [
  { id: "cyber-falcon", label: "Cyber Falcon", gradient: "linear-gradient(135deg, #A855F7 0%, #6366F1 100%)", glyph: "🦅" },
  { id: "solar-crown", label: "Solar Sovereign", gradient: "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)", glyph: "👑" },
  { id: "diamond-crest", label: "Diamond Core", gradient: "linear-gradient(135deg, #38BDF8 0%, #0284C7 100%)", glyph: "💎" },
  { id: "emerald-shield", label: "Vanguard Shield", gradient: "linear-gradient(135deg, #10B981 0%, #059669 100%)", glyph: "🛡️" },
  { id: "quantum-orb", label: "Quantum Pulse", gradient: "linear-gradient(135deg, #EC4899 0%, #9333EA 100%)", glyph: "⚡" },
  { id: "gold-lion", label: "Apex Crest", gradient: "linear-gradient(135deg, #FBBF24 0%, #B45309 100%)", glyph: "🦁" }
];

export const earningActivities = [
  {
    id: "watch-earn",
    title: "Watch & Earn",
    subtitle: "Stream partner clips & brand spotlights",
    xpReward: 50,
    veReward: 10,
    category: "Media",
    iconType: "video",
    iconBg: "linear-gradient(135deg, #a855f7 0%, #6366f1 100%)",
    status: "available",
    actionLabel: "Watch Now",
    cooldown: "5/10 clips today"
  },
  {
    id: "daily-tasks",
    title: "Daily Missions",
    subtitle: "Complete verification checklists & polls",
    xpReward: 30,
    veReward: 15,
    category: "Tasks",
    iconType: "tasks",
    iconBg: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
    status: "available",
    actionLabel: "View Missions",
    progress: "4/8 Complete"
  },
  {
    id: "refer-earn",
    title: "Refer & Earn",
    subtitle: "Invite peers and unlock milestone bonuses",
    xpReward: 100,
    veReward: 50,
    category: "Social",
    iconType: "refer",
    iconBg: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
    status: "available",
    actionLabel: "Invite Link",
    badge: "High Yield"
  },
  {
    id: "xp-catcher",
    title: "XP Catcher Arcade",
    subtitle: "Catch falling orbs, VE coins & 2X stars",
    xpReward: 35,
    veReward: 12,
    category: "Mini-Game",
    iconType: "magnet",
    iconBg: "linear-gradient(135deg, #38bdf8 0%, #1d4ed8 100%)",
    status: "playable",
    actionLabel: "Play Now",
    badge: "Playable"
  },
  {
    id: "mini-games",
    title: "Memory & Reflex Hub",
    subtitle: "Memory Match, Reaction Speed & Reflex Sprint",
    xpReward: 75,
    veReward: 20,
    category: "Games",
    iconType: "gamepad",
    iconBg: "linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)",
    status: "available",
    actionLabel: "Open Arcade"
  },
  {
    id: "streak-bonus",
    title: "Streak Mastery",
    subtitle: "Maintain your 7-day active attendance",
    xpReward: 25,
    veReward: 15,
    category: "Streak",
    iconType: "streak",
    iconBg: "linear-gradient(135deg, #f97316 0%, #ea580c 100%)",
    status: "claimed",
    actionLabel: "Active",
    badge: "7 Days 🔥"
  },
  {
    id: "quick-quiz",
    title: "Fintech Knowledge Quiz",
    subtitle: "Answer 3 quick reward & finance questions",
    xpReward: 40,
    veReward: 10,
    category: "Trivia",
    iconType: "quiz",
    iconBg: "linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)",
    status: "coming-soon",
    actionLabel: "Coming Soon",
    badge: "Coming Soon"
  },
  {
    id: "reward-hunt",
    title: "Secret Vault Hunt",
    subtitle: "Locate hidden Easter eggs around the platform",
    xpReward: 60,
    veReward: 30,
    category: "Discovery",
    iconType: "hunt",
    iconBg: "linear-gradient(135deg, #ec4899 0%, #db2777 100%)",
    status: "coming-soon",
    actionLabel: "Coming Soon",
    badge: "Coming Soon"
  }
];

export const initialRecentActivities = [
  {
    id: "act-1",
    type: "referral",
    title: "Referral Bonus",
    xp: "+20 XP",
    ves: null,
    time: "Today, 10:45 AM",
    category: "Referral",
    icon: "users"
  },
  {
    id: "act-2",
    type: "task",
    title: "Daily Mission Completed",
    xp: "+50 XP",
    ves: null,
    time: "Today, 09:12 AM",
    category: "Tasks",
    icon: "check-circle"
  },
  {
    id: "act-3",
    type: "game",
    title: "Mini Game Win",
    xp: "+75 XP",
    ves: null,
    time: "Today, 08:30 AM",
    category: "Games",
    icon: "gamepad"
  },
  {
    id: "act-4",
    type: "game",
    title: "XP Catcher Reward",
    xp: null,
    ves: "+10 VEs",
    time: "Today, 07:50 AM",
    category: "Games",
    icon: "coins"
  },
  {
    id: "act-5",
    type: "streak",
    title: "7-Day Streak Bonus",
    xp: "+25 XP",
    ves: null,
    time: "Today, 07:20 AM",
    category: "Streak",
    icon: "flame"
  }
];

export const initialDailyChecklist = [
  { id: "dc-1", title: "Daily Login Challenge (Day 7 Active)", xp: 20, ves: 5, completed: true },
  { id: "dc-2", title: "Play 1 Round of Any Arcade Mini-Game", xp: 35, ves: 10, completed: false },
  { id: "dc-3", title: "Earn 100+ XP in Today's Session", xp: 40, ves: 15, completed: true },
  { id: "dc-4", title: "Complete 3 Daily Missions", xp: 50, ves: 20, completed: false },
  { id: "dc-5", title: "Watch a VELOOP Partner Spotlight", xp: 50, ves: 10, completed: false },
  { id: "dc-6", title: "Maintain 7-Day Streak Multiplier", xp: 25, ves: 15, completed: true },
  { id: "dc-7", title: "Inspect Level 06 Diamond Vault Rewards", xp: 20, ves: 5, completed: false },
  { id: "dc-8", title: "Test Reaction Speed or Memory Match", xp: 45, ves: 12, completed: false }
];

export const spotlightClips = [
  { id: "clip-1", sponsor: "VELOOP Pay Card", title: "Zero-Fee Reward Card Walkthrough", durationSec: 4, xp: 50, ves: 10 },
  { id: "clip-2", sponsor: "Veloop Staking Vault", title: "How Tier Multipliers Boost Your VEs", durationSec: 4, xp: 50, ves: 10 },
  { id: "clip-3", sponsor: "Diamond League Cup", title: "Weekly Tournament Rewards Preview", durationSec: 4, xp: 50, ves: 10 }
];
