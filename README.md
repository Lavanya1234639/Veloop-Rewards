# VELOOP Rewards – Premium Level Progression & Earning Hub
### Task 16 – Complete Level-Up Dashboard & Visual Redesign

A high-end, gamified level progression and rewards engagement dashboard built for **VELOP Rewards**. Designed with a modern, fintech-inspired aesthetic that combines clear financial progression, achievement systems, reward vaults, and a functional arcade mini-game.

---

## 🌟 Key Visual & Functional Upgrades

- **Exclusive Hand-Crafted Badge System (Levels 1–8)**: Completely redesigned from scratch. Each tier has its own unique silhouette, metal finish, gemstone core, and heraldic accents:
  - **Level 1: Rookie Loop**: Steel & Cyan Volt gear-shield with dual armored wings.
  - **Level 2: Bronze Scout**: Antique Bronze & Amber compass cross shield with citrine core.
  - **Level 3: Silver Striker**: Sterling Silver & Frost Ice apex chevron shield with silver laurel wreath.
  - **Level 4: Gold Achiever**: 24K Sun Gold & Crimson Ruby heraldic crest with triple crown peaks.
  - **Level 5: Platinum Champion (Current Rank)**: Mirror Platinum & Royal Amethyst star-hexagon with tiered champion wings and triad stars.
  - **Level 6: Diamond Master (Next Milestone)**: Prismatic Diamond & Sapphire octagonal shield with 8-point hyper-starburst.
  - **Level 7: Elite Vanguard**: Obsidian Titanium & Cyber Emerald stealth tactical shield with mecha-angel wings.
  - **Level 8: Apex Legend (Pinnacle)**: Mythic Celestial Gold crowned solar sunburst with blazing phoenix wings and orbiting spheres.
- **Illuminated Progression Roadmap**: An interactive quest journey track with connected neon paths, tier unlock statuses, milestone rewards, and interactive 3D inspection modals.
- **Dynamic Holographic XP Progress Bar**: Real-time laser gleam effect, milestone markers, and automatically calculated remaining XP (**1,580 XP Needed to Level 06**).
- **Playable Mini-Games Hub ("XP Catcher" & "VE Reflex Sprint")**:
  - **XP Catcher (20s Round)**: Smooth 60fps delta-time physics with drag/pointer, keyboard (`A`/`D` or `←`/`→`), continuous mobile hold controls, Pause/Resume, combo streak multiplier, spark particle bursts, and 2X star boosts.
  - **VE Reflex Sprint (15s Round)**: Fast-paced 3x3 vault target challenge with consecutive hit combos and instant XP/VE/Gem credits.
- **Laurel Trophy Challenge Complete State**: Golden laurel medal badge, itemized catch statistics, `[New Best!]` persistence in `localStorage`, clipboard share toast, and live XP progression bar.
- **Level-Up Celebration Modal**: 3D golden pedestal stage, custom hex badge reveal, light beams, subtle confetti, and real progression tier advancement (`useLevelProgress`).
- **Interactive Earning Hub**: Spotlight stream verification (`Watch & Earn`), interactive task checklist (`Daily Missions`), copyable invite link (`Refer & Earn`), arcade launchers, and clearly tagged `Coming Soon` cards.
- **Recent XP Activity & Daily Summary**: Real-time logging of XP and VE rewards with working category filters (`All`, `Games`, `Tasks`, `Referrals`) and empty state handling.
- **Universal Responsiveness**: Seamless across mobile (320px+), tablet (768px+), laptop (1280px+), and large displays (1920px+) with sticky desktop navigation, scroll-spy, and thumb-friendly mobile bottom nav.

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Level System & Badge Identities](#level-system--badge-identities)
3. [XP System](#xp-system)
4. [Next-Level Rewards](#next-level-rewards)
5. [Game Concept & Rules](#game-concept--rules)
6. [Earning Features](#earning-features)
7. [Technology Stack](#technology-stack)
8. [Folder & Component Architecture](#folder--component-architecture)
9. [Responsive Behavior](#responsive-behavior)
10. [Animation & Sound Details](#animation--sound-details)
11. [Installation & Development Commands](#installation--development-commands)
12. [Live Deployment & Route Verification](#live-deployment--route-verification)
13. [Author](#author)

---

## 1. Project Overview

The VELOOP Rewards Level-Up Dashboard replaces passive stat displays with an active, rewarding progression loop:

$$\text{Play} \longrightarrow \text{Earn XP} \longrightarrow \text{Progress} \longrightarrow \text{Unlock Reward} \longrightarrow \text{Level Up} \longrightarrow \text{Discover Opportunities} \longrightarrow \text{Return}$$

Users immediately understand:
- **Where am I now?** $\rightarrow$ Level 05 (Platinum Champion)
- **How far have I progressed?** $\rightarrow$ 6,420 / 8,000 XP (80%)
- **What do I need next?** $\rightarrow$ 1,580 XP remaining (automatically calculated)
- **What will I receive?** $\rightarrow$ 500 VEs + 25 Gems + 2 Spins
- **What can I do right now?** $\rightarrow$ Play XP Catcher or complete daily tasks

---

## 2. Level System & Badge Identities

| Level | Name | Theme & Silhouette | Min XP | Status | Milestone Reward |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **01** | Rookie Loop | Steel & Cyan Armored Loop Gear | 0 XP | ✓ Completed | 50 VEs |
| **02** | Bronze Scout | Antique Bronze Compass Shield | 1,000 XP | ✓ Completed | 100 VEs |
| **03** | Silver Striker | Sterling Silver & Ice Laurel Chevron | 2,500 XP | ✓ Completed | 150 VEs + 5 Gems |
| **04** | Gold Achiever | Royal Gold & Crimson Crown Shield | 4,500 XP | ✓ Completed | 250 VEs + 10 Gems |
| **05** | Platinum Champion | White Gold & Amethyst Star-Hex | 6,000 XP | **Active Rank** | 350 VEs + 15 Gems |
| **06** | Diamond Master | Prismatic Diamond & Blue Hyper-Star | 8,000 XP | **Next Goal** | 500 VEs + 25 Gems + 2 Spins |
| **07** | Elite Vanguard | Obsidian Titanium & Cyber Emerald Sigil | 12,000 XP | 🔒 Locked | 1,000 VEs + 50 Gems |
| **08** | Apex Legend | Mythic Celestial Sunburst & Phoenix | 18,000 XP | 🔒 Locked | 2,500 VEs + 100 Gems + Founder Badge |

---

## 3. XP System

- **Transparent Earning**: XP is earned strictly through verified activities (tasks, gameplay, videos, streaks, referrals).
- **No Hidden Mechanics**: Every activity displays its exact XP and VE yield upfront.
- **Dynamic Calculation**: The remaining XP ($8,000 - 6,420 = 1,580\text{ XP}$) is calculated and formatted automatically without user mental math.
- **Live Updating**: Playing the XP Catcher or claiming activities immediately updates the live XP bar, balance indicators, and recent activity log.

---

## 4. Next-Level Rewards

- **Visual Vault Chest**: A metallic-trimmed chest overflowing with gold coins and radiant crystals.
- **Locked Anticipation**: The reward is presented as partially locked until Level 06 is reached.
- **Vault Preview Drawer**: Clicking "Inspect Vault Rewards" opens a modal explaining the utility of each unlocked asset.
- **Transparency Icon [i]**: Explicitly notes that rewards are determined by active platform configurations.

---

## 5. Game Concept & Rules: XP Catcher

### Concept
An arcade-style mini-game where users control a cybernetic gold hoop basket to collect falling tokens within a 20-second sprint.

### Mechanics & Scoring
- **XP Orbs (+10 pts / +XP)**: Purple celestial spheres with white typography.
- **VE Coins (+5 pts / +VEs)**: Polished gold coins embossed with the letter "V".
- **Emerald Gems (+15 pts / +Gems)**: Brilliant green faceted crystals.
- **2X Multiplier Star**: Grants 2X score points for 5 seconds.
- **Controls**:
  - Mouse / Pointer drag across canvas.
  - Touch swipe on mobile displays.
  - Keyboard: `ArrowLeft` / `ArrowRight` or `A` / `D`.
  - On-screen touch buttons for one-handed mobile play.
- **Fair Play & Safety**: Purely skill and engagement based. Free of betting, gambling, or casino mechanics.

---

## 6. Earning Features

1. **Watch & Earn**: Stream partner spotlights to earn $+50\text{ XP}$ and $+10\text{ VEs}$.
2. **Daily Missions**: Check daily missions and polls to claim $+30\text{ XP}$ and $+15\text{ VEs}$.
3. **Refer & Earn**: Share personal referral invite links for $+100\text{ XP}$ and $+50\text{ VEs}$.
4. **XP Catcher Arcade**: Real-time playable mini-game awarding dynamic XP and VEs based on score.
5. **Streak Bonus**: Consecutive 7-day login streak reward ($+25\text{ XP}$).
6. **Coming Soon Cards**: Fintech Knowledge Quiz and Secret Vault Hunt clearly marked with "Coming Soon" badges as required.

---

## 7. Technology Stack

- **Framework**: React 19 (React Hooks, functional components)
- **Bundler**: Vite 6 (ultra-fast HMR and optimized production build)
- **Styling**: Modular CSS (`.module.css`), Custom CSS Variables, Bootstrap reboot
- **Icons**: Lucide React & React Icons
- **Celebration Effects**: `canvas-confetti`
- **Audio Synthesizer**: Web Audio API (zero external mp3 assets, zero latency, mute toggle)

---

## 8. Folder & Component Architecture

```
src/
├── assets/
├── components/
│   ├── Badges/
│   │   ├── GemCrystal.jsx       # Faceted gem SVGs (emerald / amethyst)
│   │   ├── LevelBadge.jsx       # Unique hand-crafted badges for Level 01-08
│   │   ├── RewardChest.jsx      # 3D reward treasure chest
│   │   ├── StagePedestal.jsx    # 3D podium stage for celebration
│   │   ├── TrophyMedal.jsx      # Laurel wreath gold star medal
│   │   └── VECoin.jsx           # Embossed gold VE coin
│   ├── EarnMoreXP/
│   │   └── EarnMoreXP.jsx       # Today's Boost + Earning feature cards
│   ├── LevelHero/
│   │   └── LevelHero.jsx        # Main progression hero card & header
│   ├── LevelInfo/
│   │   └── LevelInfoModal.jsx   # Transparency [i] policy dialog
│   ├── LevelRoadmap/
│   │   └── LevelRoadmap.jsx     # Illuminated tier journey & 3D inspection
│   ├── LevelUpModal/
│   │   └── LevelUpModal.jsx     # Fullscreen Level Up celebration
│   ├── Navigation/
│   │   └── BottomNavBar.jsx     # Mobile bottom navigation
│   ├── NextLevelReward/
│   │   └── NextLevelRewardCard.jsx # Locked reward card & vault preview
│   ├── PlayAndEarn/
│   │   ├── GameContainer.jsx    # Multi-mode arcade orchestrator
│   │   ├── GamePlay.jsx         # 60fps XP Catcher physics & particle loop
│   │   ├── ReflexSprintPlay.jsx # 15s 3x3 VE Reflex Sprint challenge
│   │   ├── GameResult.jsx       # Challenge Complete laurel screen
│   │   ├── GameStart.jsx        # Rules, payouts & personal best lobby
│   │   └── Game.module.css      # Mini-game isolated styles
│   ├── States/
│   │   ├── ErrorState.jsx       # Friendly retry screen
│   │   └── LoadingSkeleton.jsx  # Shimmering skeleton placeholders
│   └── XPActivity/
│       └── XPActivity.jsx       # Real-time activity timeline & summary
├── data/
│   └── levelData.js             # Decoupled configuration, tiers & checklists
├── hooks/
│   └── useLevelProgress.js      # Centralized XP, rank-up & game state hook
├── pages/
│   └── LevelDashboard/
│       └── LevelDashboard.jsx   # Master page orchestrator
├── styles/
│   └── variables.css            # #161827 theme variables & keyframes
├── utils/
│   └── audio.js                 # Web Audio synthesizer
├── App.jsx                      # Route synchronizer (/Lvl-Dashboard)
└── main.jsx                     # Root entry point
```

---

## 9. Responsive Behavior

- **Mobile (320px – 767px)**: Compact single-column flow with touch controls, sticky bottom navigation, and swipeable cards.
- **Tablet (768px – 1023px)**: Two-column grid with balanced proportions and touch-optimized hit areas.
- **Desktop & Laptop (1024px – 1440px)**: Composition matching Section 39:
  - Top: Hero Progression + Next-Level Reward Card side-by-side
  - Middle: Level Roadmap Track
  - Lower Grid: Play & Earn Mini-Game alongside Recent XP Activity
  - Bottom: Full-width Earning Opportunities
- **Large Displays (1920px+)**: Constrained maximum width (1240px) to prevent overstretching.

---

## 10. Animation & Sound Details

- **Animations**:
  - `badgeFloat`: Subtle hovering levitation on active rank badges.
  - `pulseHalo`: Ambient volumetric back-glow breathing.
  - `progressGleam`: Laser shimmer traveling continuously across the active XP progress bar.
  - `floatFadeUp`: Floating score text (`+10 XP`, `+5 VEs`) when catching tokens.
  - `confetti`: Particle dispersion on Level-Up and high-score achievements.
- **Sound**:
  - Synthesized via Web Audio API oscillators.
  - High chime for XP Orbs, double bell for VE coins, harmonic sweep for gems, four-note fanfare for Level Up.
  - Persistent Mute / Unmute button in the top toolbar.

---

## 11. Installation & Development Commands

```bash
# Clone the repository
git clone <repository-url>
cd "veelop intership"

# Install dependencies
npm install

# Start local development server
npm run dev

# Run production build
npm run build

# Preview production build locally
npm run preview
```

---

## 12. Live Deployment & Route Verification

This application is configured for single-page routing on **Vercel** (`vercel.json`) and **Netlify** (`_redirects`):

### Route Guarantee:
- Accessing `/Lvl-Dashboard` renders the complete Level Progression and Earning Hub.
- Root path `/` automatically routes to `/Lvl-Dashboard`.

---

## 13. Author

Developed for the **VELOOP Rewards Frontend Internship Assignment (Task 16)**.
Re-architected with unique, hand-crafted level badges, illuminated progression journey, and premium dark fintech aesthetic.
