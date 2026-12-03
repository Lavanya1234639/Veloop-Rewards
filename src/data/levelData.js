// VELOOP Rewards - Level Progression & Earning Architecture

export const initialUserData = {
  name: "VeLooper",
  currentLevel: 5,
  currentXP: 6420,
  nextLevel: 6,
  requiredXP: 8000,
  veBalance: 1240,
  gemsBalance: 85,
  streakDays: 7,
  dailyTasksCompleted: 4,
  dailyTasksTotal: 8,
  todayXPEarned: 215,
  todayVEsEarned: 35,
  highScoreXPGame: 92,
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
    reward: {
      text: "50 VEs",
      veAmount: 50,
      gemsAmount: 0
    },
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
    reward: {
      text: "100 VEs",
      veAmount: 100,
      gemsAmount: 0
    },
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
    reward: {
      text: "150 VEs + 5 Gems",
      veAmount: 150,
      gemsAmount: 5
    },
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
    reward: {
      text: "250 VEs + 10 Gems",
      veAmount: 250,
      gemsAmount: 10
    },
    perks: [
      "Daily Mystery Chest unlockable",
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
    reward: {
      text: "350 VEs + 15 Gems",
      veAmount: 350,
      gemsAmount: 15
    },
    perks: [
      "Current Active Status with 7-day streak lock",
      "VIP badge frame in chat and tournaments",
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
    reward: {
      text: "500 VEs + 25 Gems + 2 Spins",
      veAmount: 500,
      gemsAmount: 25,
      spins: 2
    },
    perks: [
      "Diamond Master Grand Vault unlocked",
      "Permanent 1.25x XP multiplier on all activities",
      "Access to high-stakes Diamond weekly cups",
      "Guaranteed weekly lucky wheel spins"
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
    reward: {
      text: "1,000 VEs + 50 Gems",
      veAmount: 1000,
      gemsAmount: 50
    },
    perks: [
      "Quantum reactor earning multiplier (1.5x)",
      "Direct concierge customer support channel",
      "Early beta access to new mini-games"
    ],
    description: "Titanium-level mastery. Reserved for the top 1% of dedicated VELOOP network contributors."
  },
  {
    level: 8,
    name: "Apex Legend",
    title: "Tier 8: Pinnacle of VELOOP",
    theme: "apex",
    minXP: 18000,
    maxXP: 25000,
    status: "locked",
    reward: {
      text: "2,500 VEs + 100 Gems + Founder Badge",
      veAmount: 2500,
      gemsAmount: 100
    },
    perks: [
      "Mythic Solar Halo Badge & Founder Seal",
      "Permanent 2.0x lifetime reward booster",
      "Platform governance voting rights & private club"
    ],
    description: "The absolute pinnacle of VELOOP status. Immortalized in the Hall of Legends."
  }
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
    title: "Arcade Sprint",
    subtitle: "Skill-based interaction speed challenge",
    xpReward: 75,
    veReward: 20,
    category: "Games",
    iconType: "gamepad",
    iconBg: "linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)",
    status: "available",
    actionLabel: "Play Sprint"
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
    title: "Arcade Sprint Victory",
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
  { id: "dc-1", title: "Verify Daily Attendance Check-in", xp: 15, ves: 5, completed: true },
  { id: "dc-2", title: "Play 1 Round of XP Catcher Arcade", xp: 30, ves: 10, completed: false },
  { id: "dc-3", title: "Watch a VELOOP Partner Spotlight", xp: 25, ves: 10, completed: false },
  { id: "dc-4", title: "Inspect Level 06 Diamond Vault Rewards", xp: 20, ves: 5, completed: false }
];

export const spotlightClips = [
  { id: "clip-1", sponsor: "VELOOP Pay Card", title: "Zero-Fee Reward Card Walkthrough", durationSec: 4, xp: 50, ves: 10 },
  { id: "clip-2", sponsor: "Veloop Staking Vault", title: "How Tier Multipliers Boost Your VEs", durationSec: 4, xp: 50, ves: 10 },
  { id: "clip-3", sponsor: "Diamond League Cup", title: "Weekly Tournament Rewards Preview", durationSec: 4, xp: 50, ves: 10 }
];

