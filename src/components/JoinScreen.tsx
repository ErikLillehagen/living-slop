import { type FormEvent, useState } from 'react';
import type { WsStatus } from '../types';
import styles from './JoinScreen.module.css';

interface JoinScreenProps {
  wsStatus: WsStatus;
  onJoin: (nick: string) => void;
  onBackToConfig: () => void;
}

export function JoinScreen({ wsStatus, onJoin, onBackToConfig }: JoinScreenProps) {
  const [warbossNick, setWarbossNick] = useState('');

  const isWaiting = wsStatus === 'joining';
  const isNickBad = wsStatus === 'nick_taken';

  const handleStomp = (e: FormEvent) => {
    e.preventDefault();
    const trimNick = warbossNick.trim();
    if (!trimNick) return;
    onJoin(trimNick);
  };

  return (
    <div className={styles.skullCave}>
      <div className={styles.waaghBox}>
        <h1 className={styles.titleChunk}>WAAAGH!</h1>
        <p className={styles.subTekst}>PICK YER BATTLE NAME, ORK</p>
        <form onSubmit={handleStomp}>
          <div className={styles.labelGlyph}>
            <label htmlFor="warbossNick">YER NICK</label>
            <input
              id="warbossNick"
              type="text"
              placeholder="warboss_gork"
              value={warbossNick}
              onChange={(e) => setWarbossNick(e.target.value)}
              disabled={isWaiting}
              autoComplete="off"
              spellCheck={false}
              autoFocus
            />
          </div>
          <button
            type="submit"
            className={styles.stompaBtn}
            disabled={isWaiting || !warbossNick.trim()}
          >
            CHARGE INTO DA WAAGH
          </button>
          {isNickBad && (
            <div className={styles.erroBadge}>
              Nick already taken — try another
            </div>
          )}
          {isWaiting && (
            <div className={styles.waitingGlyph}>
              ⚙ CONNECTING TO DA WAAGH...
            </div>
          )}
        </form>
        <button className={styles.backBtn} onClick={onBackToConfig}>
          ← back to config
        </button>
      </div>
    </div>
  );
}
