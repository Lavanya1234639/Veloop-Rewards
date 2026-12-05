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
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 260px), 1fr))', gap: '12px' }}>
        {rewardCatalog.map((item, idx) => {
          const isClaimed = claimedRewardIds.includes(item.id);
          const lockedByLevel = item.minLevelRequired && userData.currentLevel < item.minLevelRequired;

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: idx * 0.04 }}
              whileHover={{ y: -3 }}
              style={{
                background: 'linear-gradient(150deg, rgba(27, 31, 51, 0.9) 0%, rgba(16, 19, 34, 0.98) 100%)',
                border: `1px solid ${isClaimed ? 'rgba(16,185,129,0.4)' : 'rgba(255,255,255,0.1)'}`,
                borderRadius: '20px',
                padding: '18px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '12px'
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontSize: '0.64rem', fontWeight: 900, color: item.accent, background: 'rgba(255,255,255,0.06)', padding: '3px 8px', borderRadius: '7px', textTransform: 'uppercase' }}>
                    {item.category} • {item.rarity}
                  </span>
                  <span style={{ fontSize: '0.68rem', color: '#94A3B8', fontWeight: 700 }}>
                    Claim Once
                  </span>
                </div>

                <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.02rem', fontWeight: 800, color: '#FFFFFF', margin: '0 0 5px' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.76rem', color: '#94A3B8', margin: '0 0 12px', lineHeight: 1.45 }}>
                  {item.description}
                </p>

                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {item.guaranteedReward.xp > 0 && (
                    <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#C084FC', background: 'rgba(168,85,247,0.14)', padding: '3px 8px', borderRadius: '7px' }}>
                      +{item.guaranteedReward.xp} XP
                    </span>
                  )}
                  {item.guaranteedReward.gems > 0 && (
                    <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#38BDF8', background: 'rgba(56,189,248,0.14)', padding: '3px 8px', borderRadius: '7px' }}>
                      +{item.guaranteedReward.gems} Gems
                    </span>
                  )}
                  {item.guaranteedReward.ves > 0 && (
                    <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#FDE68A', background: 'rgba(245,158,11,0.14)', padding: '3px 8px', borderRadius: '7px' }}>
                      +{item.guaranteedReward.ves} VEs
                    </span>
                  )}
                </div>
              </div>

              <button
                disabled={isClaimed || lockedByLevel}
                onClick={() => {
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
                  border: isClaimed ? '1px solid rgba(16, 185, 129, 0.35)' : 'none',
                  borderRadius: '999px',
                  padding: '10px 14px',
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: '0.84rem',
                  fontWeight: 900,
                  cursor: isClaimed || lockedByLevel ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px'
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
              </button>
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
