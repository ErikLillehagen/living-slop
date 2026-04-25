import type { WsStatus } from '../types';
import styles from './ChatHeader.module.css';

interface ChatHeaderProps {
  ownNick: string;
  wsStatus: WsStatus;
  onOpenConfig: () => void;
  onReconnect: () => void;
}

export function ChatHeader({
  ownNick,
  wsStatus,
  onOpenConfig,
  onReconnect,
}: ChatHeaderProps) {
  const isDisconnected = wsStatus === 'disconnected' || wsStatus === 'error';

  return (
    <div className={styles.headerSlab}>
      <span className={styles.titleGlyph}>notIRC</span>
      {ownNick && <span className={styles.nickTag}>{ownNick}</span>}
      <div
        className={`${styles.statusDot} ${isDisconnected ? styles.disconnected : styles.connected}`}
      />
      {isDisconnected && (
        <>
          <span className={styles.disconnektMsg}>DISCONNECTED</span>
          <button className={styles.reconnektBtn} onClick={onReconnect}>
            RECONNECT
          </button>
        </>
      )}
      <button
        className={styles.gearBtn}
        onClick={onOpenConfig}
        title="Config"
        aria-label="Open config"
      >
        ⚙
      </button>
    </div>
  );
}
