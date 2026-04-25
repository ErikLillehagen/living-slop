import { useEffect, useRef } from 'react';
import type { DakMessage } from '../types';
import styles from './MessageList.module.css';

interface MessageListProps {
  dakMessages: DakMessage[];
}

export function MessageList({ dakMessages }: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [dakMessages]);

  return (
    <div className={styles.scrollKlump}>
      {dakMessages.map((msg) => {
        if (msg.type === 'system') {
          return (
            <div key={msg.id} className={styles.systemRow}>
              <span className={styles.systemStamp}>{msg.stampTime}</span>
              <span className={styles.systemTekst}>{msg.squigText}</span>
            </div>
          );
        }
        return (
          <div
            key={msg.id}
            className={`${styles.chatRow} ${msg.isOwn ? styles.ownRow : ''}`}
          >
            <span className={styles.stampGlyph}>{msg.stampTime}</span>
            <span
              className={`${styles.nickGlyph} ${msg.isOwn ? styles.ownNick : ''}`}
            >
              {msg.warbossNick}:
            </span>
            <span className={styles.msgTekst}>{msg.squigText}</span>
          </div>
        );
      })}
      <div ref={bottomRef} className={styles.bottomAnchor} />
    </div>
  );
}
