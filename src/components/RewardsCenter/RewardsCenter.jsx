import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { rewardCatalog, xpBoosters } from '../../data/levelData';
import { VECoin } from '../Badges/VECoin';
import { GemCrystal } from '../Badges/GemCrystal';
import { XPOrb } from '../Badges/XPOrb';
import { RewardChest } from '../Badges/RewardChest';
import { Gift, Zap, CheckCircle2, Lock, Sparkles, Flame, X, ShieldCheck } from 'lucide-react';

export const RewardsCenter = ({
  userData,
  claimedRewardIds = [],
  dailyBonusClaimed = false,
  activeBooster = null,
  vaultReveal = null,
  onCloseVaultReveal,
  onClaimRewardItem,
  onClaimDailyBonus,
  onActivateBooster
}) => {
  const [statusMessage, setStatusMessage] = useState(null);

  const showStatus = (msg, isError = false) => {
    setStatusMessage({ msg, isError });
    setTimeout(() => setStatusMessage(null), 3200);
  };

  return (
    <section aria-label="Rewards Center" className="section-spacer">
      {statusMessage && (
        <div
          style={{
            position: 'fixed',
            top: '76px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: statusMessage.isError ? '#2A121D' : '#152336',
            border: `1px solid ${statusMessage.isError ? '#FB7185' : '#F59E0B'}`,
            color: statusMessage.isError ? '#FDA4AF' : '#FDE68A',
            padding: '9px 18px',
            borderRadius: '999px',
            fontSize: '0.8rem',
            fontWeight: 800,
            zIndex: 10000,
            boxShadow: '0 12px 30px rgba(0,0,0,0.75)'
          }}
        >
          {statusMessage.msg}
        </div>
      )}

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #A855F7 0%, #7E22CE 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              boxShadow: '0 4px 12px rgba(168, 85, 247, 0.35)'
            }}
          >
            <Gift size={18} />
          </div>
          <div>
            <h2 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(1.18rem, 3.6vw, 1.45rem)', fontWeight: 900, margin: 0 }}>
              Rewards & Vault Center
            </h2>
            <p style={{ color: '#94A3B8', fontSize: '0.78rem', margin: '2px 0 0' }}>
              Transparent fintech supply vaults, one-time collectibles, daily streak drops, and XP boosters.
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <div style={{ background: 'rgba(245, 158, 11, 0.14)', border: '1px solid rgba(245, 158, 11, 0.35)', borderRadius: '999px', padding: '5px 12px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', fontWeight: 800, color: '#FDE68A' }}>
            <VECoin size={15} glow={false} />
            <span className="tabular-nums">{userData.veBalance.toLocaleString()} VEs</span>
          </div>
          <div style={{ background: 'rgba(168, 85, 247, 0.14)', border: '1px solid rgba(168, 85, 247, 0.35)', borderRadius: '999px', padding: '5px 12px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', fontWeight: 800, color: '#E9D5FF' }}>
            <GemCrystal size={14} variant="amethyst" glow={false} />
            <span className="tabular-nums">{userData.gemsBalance} Gems</span>
          </div>
        </div>
      </div>

      {/* Top Row: Daily Login Streak Bonus + Active XP Boosters */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 275px), 1fr))', gap: '14px', marginBottom: '20px' }}>
        {/* Daily Bonus Card */}
        <div
          className="hud-frame-card"
          style={{
            background: 'linear-gradient(150deg, rgba(35, 30, 68, 0.92) 0%, rgba(18, 21, 38, 0.98) 100%)',
            border: '1px solid rgba(245, 158, 11, 0.4)',
            borderRadius: '22px',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '14px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
            <div>
              <span style={{ fontSize: '0.66rem', fontWeight: 900, color: '#F97316', background: 'rgba(249, 115, 22, 0.16)', border: '1px solid rgba(249, 115, 22, 0.36)', padding: '3px 8px', borderRadius: '7px', textTransform: 'uppercase' }}>
                <Flame size={10} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
                {userData.streakDays}-Day Streak Multiplier ({userData.streakMultiplier || 1.25}x)
              </span>
              <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.15rem', fontWeight: 900, margin: '8px 0 3px', color: '#FFFFFF' }}>
                Daily Login Reward Drop
              </h3>
              <p style={{ color: '#94A3B8', fontSize: '0.78rem', margin: 0 }}>
                Guaranteed daily check-in bundle scaled by your active streak multiplier.
              </p>
            </div>
            <RewardChest size={68} animated={!dailyBonusClaimed} />
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.76rem', fontWeight: 800, color: '#C084FC', background: 'rgba(168,85,247,0.14)', padding: '4px 10px', borderRadius: '8px' }}>
              +{Math.round(60 * (userData.streakMultiplier || 1.25))} XP
            </span>
            <span style={{ fontSize: '0.76rem', fontWeight: 800, color: '#FDE68A', background: 'rgba(245,158,11,0.14)', padding: '4px 10px', borderRadius: '8px' }}>
              +30 VEs
            </span>
            <span style={{ fontSize: '0.76rem', fontWeight: 800, color: '#34D399', background: 'rgba(16,185,129,0.14)', padding: '4px 10px', borderRadius: '8px' }}>
              +5 Gems
            </span>
          </div>

          <button
            disabled={dailyBonusClaimed}
            onClick={() => {
              const ok = onClaimDailyBonus();
              if (ok) showStatus('Daily Streak Bonus credited!');
            }}
            style={{
              width: '100%',
              background: dailyBonusClaimed ? 'rgba(16, 185, 129, 0.16)' : 'var(--gold-sheen)',
              color: dailyBonusClaimed ? '#34D399' : '#161827',
              border: dailyBonusClaimed ? '1px solid rgba(16, 185, 129, 0.35)' : 'none',
              borderRadius: '999px',
              padding: '11px',
              fontFamily: "'Outfit', sans-serif",
              fontSize: '0.88rem',
              fontWeight: 900,
              cursor: dailyBonusClaimed ? 'default' : 'pointer'
            }}
          >
            {dailyBonusClaimed ? '✓ Today’s Bonus Claimed' : 'Claim Daily Bonus'}
          </button>
        </div>

        {/* XP Boosters Card */}
        <div
          className="hud-frame-card"
          style={{
            background: 'linear-gradient(150deg, rgba(24, 34, 62, 0.92) 0%, rgba(16, 19, 36, 0.98) 100%)',
            border: '1px solid rgba(56, 189, 248, 0.38)',
            borderRadius: '22px',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '12px'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <div>
              <span style={{ fontSize: '0.66rem', fontWeight: 900, color: '#7DD3FC', background: 'rgba(56, 189, 248, 0.16)', border: '1px solid rgba(56, 189, 248, 0.36)', padding: '3px 8px', borderRadius: '7px', textTransform: 'uppercase' }}>
                <Zap size={10} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
                XP Boosters
              </span>
              <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.15rem', fontWeight: 900, margin: '8px 0 2px', color: '#FFFFFF' }}>
                Power Amplifiers
              </h3>
            </div>
            {activeBooster && (
              <span style={{ fontSize: '0.72rem', fontWeight: 900, color: '#34D399', background: 'rgba(16,185,129,0.16)', border: '1px solid rgba(16,185,129,0.4)', padding: '4px 10px', borderRadius: '999px' }}>
                ACTIVE: {activeBooster.multiplier}x ({activeBooster.remainingUses} left)
              </span>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {xpBoosters.map((b) => (
              <div
                key={b.id}
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.09)',
                  borderRadius: '14px',
                  padding: '11px 12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px'
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 800, color: '#FFFFFF', fontSize: '0.86rem' }}>
                    {b.name} <span style={{ color: '#38BDF8', fontSize: '0.72rem' }}>({b.durationLabel})</span>
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#94A3B8', marginTop: '2px' }}>{b.description}</div>
                </div>
                <button
                  onClick={() => {
                    const res = onActivateBooster(b);
                    if (res.ok) showStatus(`${b.name} activated!`);
                    else showStatus(res.reason, true);
                  }}
                  style={{
                    background: 'rgba(168, 85, 247, 0.22)',
                    border: '1px solid rgba(168, 85, 247, 0.45)',
                    color: '#E9D5FF',
                    borderRadius: '10px',
                    padding: '7px 12px',
                    fontSize: '0.74rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    flexShrink: 0
                  }}
                >
                  {b.gemCost} Gems
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Vaults & Collectibles Redemption Grid (Claimable Once) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 260px), 1fr))', gap: '14px' }}>
        {rewardCatalog.map((item, idx) => {
          const isClaimed = claimedRewardIds.includes(item.id);
          const lockedByLevel = item.minLevelRequired && userData.currentLevel < item.minLevelRequired;
          const isVault = item.category === 'Mystery Vault';
          const isGemItem = item.costType === 'Gems';

          const statusMeta = isClaimed
            ? { label: 'CLAIMED', bg: 'rgba(16, 185, 129, 0.16)', border: 'rgba(16, 185, 129, 0.4)', color: '#34D399' }
            : lockedByLevel
              ? { label: `LOCKED · LVL ${String(item.minLevelRequired).padStart(2, '0')}`, bg: 'rgba(148, 163, 184, 0.12)', border: 'rgba(148, 163, 184, 0.25)', color: '#94A3B8' }
              : { label: 'AVAILABLE', bg: 'rgba(250, 204, 21, 0.14)', border: 'rgba(250, 204, 21, 0.35)', color: '#FDE68A' };

          const cardBackground = isClaimed
            ? 'linear-gradient(155deg, rgba(16, 40, 38, 0.85) 0%, rgba(15, 20, 34, 0.98) 100%)'
            : lockedByLevel
              ? 'linear-gradient(155deg, rgba(22, 25, 40, 0.78) 0%, rgba(14, 16, 28, 0.96) 100%)'
              : isVault
                ? 'radial-gradient(circle at 50% 0%, rgba(245, 158, 11, 0.14) 0%, transparent 62%), linear-gradient(155deg, rgba(31, 34, 58, 0.94) 0%, rgba(16, 19, 34, 0.98) 100%)'
                : isGemItem
                  ? 'radial-gradient(circle at 50% 0%, rgba(56, 189, 248, 0.14) 0%, transparent 62%), linear-gradient(155deg, rgba(25, 34, 58, 0.94) 0%, rgba(16, 19, 34, 0.98) 100%)'
                  : 'radial-gradient(circle at 50% 0%, rgba(168, 85, 247, 0.14) 0%, transparent 62%), linear-gradient(155deg, rgba(27, 31, 51, 0.94) 0%, rgba(16, 19, 34, 0.98) 100%)';

          const cardBorder = isClaimed
            ? 'rgba(16, 185, 129, 0.42)'
            : lockedByLevel
              ? 'rgba(255, 255, 255, 0.08)'
              : `${item.accent}44`;

          return (
            <motion.div
              key={item.id}
              data-reward-state={isClaimed ? 'claimed' : lockedByLevel ? 'locked' : 'available'}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: lockedByLevel ? 0.78 : 1, y: 0 }}
              transition={{ duration: 0.25, delay: idx * 0.04 }}
              whileHover={!lockedByLevel ? { y: -4 } : undefined}
              style={{
                position: 'relative',
                overflow: 'hidden',
                background: cardBackground,
                border: `1px solid ${cardBorder}`,
                borderTop: `2px solid ${isClaimed ? '#34D399' : lockedByLevel ? 'rgba(148,163,184,0.35)' : item.accent}`,
                borderRadius: '20px',
                padding: '18px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '12px',
                boxShadow: !lockedByLevel && !isClaimed
                  ? `0 14px 28px -18px ${item.accent}66, inset 0 1px 0 rgba(255,255,255,0.08)`
                  : 'inset 0 1px 0 rgba(255,255,255,0.04)'
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', gap: '6px' }}>
                  <span style={{ fontSize: '0.64rem', fontWeight: 900, color: lockedByLevel ? '#94A3B8' : item.accent, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    {item.rarity} · {item.category}
                  </span>
                  <span
                    style={{
                      fontSize: '0.62rem',
                      fontWeight: 900,
                      color: statusMeta.color,
                      background: statusMeta.bg,
                      border: `1px solid ${statusMeta.border}`,
                      borderRadius: '999px',
                      padding: '2px 8px',
                      letterSpacing: '0.4px',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {statusMeta.label}
                  </span>
                </div>

                <div
                  style={{
                    margin: '6px 0 2px',
                    filter: lockedByLevel ? 'grayscale(0.75) brightness(0.75)' : isClaimed ? 'saturate(0.85)' : 'drop-shadow(0 8px 16px rgba(0,0,0,0.45))'
                  }}
                >
                  {isVault ? (
                    <RewardChest size={68} animated={!isClaimed && !lockedByLevel} />
                  ) : isGemItem ? (
                    <GemCrystal size={54} variant="diamond" glow={!isClaimed && !lockedByLevel} />
                  ) : (
                    <VECoin size={54} glow={!isClaimed && !lockedByLevel} />
                  )}
                </div>

                <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.02rem', fontWeight: 800, color: lockedByLevel ? '#CBD5E1' : '#FFFFFF', margin: 0 }}>
                  {item.title}
                </h3>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center', fontSize: '0.74rem', fontWeight: 800 }}>
                  {item.guaranteedReward.xp > 0 && <span style={{ color: '#C084FC' }}>+{item.guaranteedReward.xp} XP</span>}
                  {item.guaranteedReward.gems > 0 && <span style={{ color: '#38BDF8' }}>+{item.guaranteedReward.gems} Gems</span>}
                  {item.guaranteedReward.ves > 0 && <span style={{ color: '#FDE68A' }}>+{item.guaranteedReward.ves} VEs</span>}
                </div>
              </div>

              <motion.button
                type="button"
                disabled={isClaimed || lockedByLevel}
                whileTap={!isClaimed && !lockedByLevel ? { scale: 0.97 } : undefined}
                onClick={() => {
                  if (isClaimed || lockedByLevel) return;
                  const res = onClaimRewardItem(item);
                  if (!res.ok) showStatus(res.reason, true);
                }}
                style={{
                  width: '100%',
                  background: isClaimed
                    ? 'rgba(16, 185, 129, 0.16)'
                    : lockedByLevel
                      ? 'rgba(255, 255, 255, 0.06)'
                      : 'var(--gold-sheen)',
                  color: isClaimed ? '#34D399' : lockedByLevel ? '#94A3B8' : '#161827',
                  border: isClaimed
                    ? '1px solid rgba(16, 185, 129, 0.35)'
                    : lockedByLevel
                      ? '1px solid rgba(255, 255, 255, 0.1)'
                      : 'none',
                  borderRadius: '999px',
                  padding: '10px 14px',
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: '0.84rem',
                  fontWeight: 900,
                  cursor: isClaimed || lockedByLevel ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  minHeight: '42px',
                  boxShadow: !isClaimed && !lockedByLevel ? '0 8px 18px -6px rgba(245, 158, 11, 0.5)' : 'none'
                }}
              >
                {isClaimed ? (
                  <>
                    <CheckCircle2 size={15} /> Redeemed
                  </>
                ) : lockedByLevel ? (
                  <>
                    <Lock size={14} /> Requires Level {String(item.minLevelRequired).padStart(2, '0')}
                  </>
                ) : item.costAmount === 0 ? (
                  <>
                    <Sparkles size={15} /> Unlock Free Milestone
                  </>
                ) : (
                  <>Redeem ({item.costAmount} {item.costType})</>
                )}
              </motion.button>
            </motion.div>
          );
        })}
      </div>

      {/* Animated Vault Opening Modal */}
      {vaultReveal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(9, 11, 20, 0.9)',
            backdropFilter: 'blur(14px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px'
          }}
          onClick={onCloseVaultReveal}
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            style={{
              width: '100%',
              maxWidth: '390px',
              background: '#161827',
              border: '1px solid rgba(245, 158, 11, 0.5)',
              borderRadius: '26px',
              padding: '26px 20px',
              textAlign: 'center',
              position: 'relative',
              boxShadow: '0 25px 60px rgba(0,0,0,0.85)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onCloseVaultReveal}
              style={{
                position: 'absolute',
                top: '14px',
                right: '14px',
                background: 'rgba(255,255,255,0.08)',
                border: 'none',
                borderRadius: '50%',
                width: '32px',
                height: '32px',
                color: '#94A3B8',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <X size={16} />
            </button>

            <RewardChest size={94} animated={true} />
            <div style={{ fontSize: '0.72rem', fontWeight: 900, color: '#34D399', letterSpacing: '1px', textTransform: 'uppercase', marginTop: '10px' }}>
              <ShieldCheck size={13} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
              VAULT UNLOCKED
            </div>
            <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.35rem', fontWeight: 900, color: '#FFFFFF', margin: '4px 0 8px' }}>
              {vaultReveal.title}
            </h3>
            <p style={{ color: '#94A3B8', fontSize: '0.8rem', margin: '0 0 16px' }}>
              Your guaranteed reward bundle has been verified and credited.
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '18px' }}>
              {vaultReveal.creditedXP > 0 && (
                <div style={{ background: 'rgba(168,85,247,0.16)', border: '1px solid rgba(168,85,247,0.38)', borderRadius: '12px', padding: '8px 14px', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 900, color: '#E9D5FF' }}>
                  <XPOrb size={18} glow={false} /> +{vaultReveal.creditedXP} XP
                </div>
              )}
              {vaultReveal.gems > 0 && (
                <div style={{ background: 'rgba(56,189,248,0.16)', border: '1px solid rgba(56,189,248,0.38)', borderRadius: '12px', padding: '8px 14px', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 900, color: '#BAE6FD' }}>
                  <GemCrystal size={17} variant="diamond" glow={false} /> +{vaultReveal.gems} Gems
                </div>
              )}
              {vaultReveal.ves > 0 && (
                <div style={{ background: 'rgba(245,158,11,0.16)', border: '1px solid rgba(245,158,11,0.38)', borderRadius: '12px', padding: '8px 14px', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 900, color: '#FDE68A' }}>
                  <VECoin size={18} glow={false} /> +{vaultReveal.ves} VEs
                </div>
              )}
            </div>

            <button
              onClick={onCloseVaultReveal}
              style={{
                width: '100%',
                background: 'var(--gold-sheen)',
                color: '#161827',
                border: 'none',
                borderRadius: '999px',
                padding: '12px',
                fontFamily: "'Outfit', sans-serif",
                fontWeight: 900,
                fontSize: '0.94rem',
                cursor: 'pointer'
              }}
            >
              Collect & Continue
            </button>
          </motion.div>
        </div>
      )}
    </section>
  );
};

export default RewardsCenter;
