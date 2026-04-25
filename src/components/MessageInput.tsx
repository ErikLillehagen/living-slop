import { type KeyboardEvent, useState } from 'react';
import styles from './MessageInput.module.css';

const MAX_BYTE_BITZ = 1024;

interface MessageInputProps {
  messageError: string | null;
  onSend: (text: string) => void;
  disabled: boolean;
}

export function MessageInput({ messageError, onSend, disabled }: MessageInputProps) {
  const [squigDraft, setSquigDraft] = useState('');

  const byteBitz = new TextEncoder().encode(squigDraft).length;
  const isOverLimit = byteBitz > MAX_BYTE_BITZ;
  const canStomp = squigDraft.trim().length > 0 && !isOverLimit && !disabled;

  const doSend = () => {
    if (!canStomp) return;
    onSend(squigDraft);
    setSquigDraft('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      doSend();
    }
  };

  return (
    <div className={styles.footerSlab}>
      <div className={styles.inputRow}>
        <textarea
          className={styles.squigArea}
          value={squigDraft}
          onChange={(e) => setSquigDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="SHOUT YER SQUIG..."
          rows={1}
          disabled={disabled}
        />
        <button
          className={styles.stompaBtn}
          onClick={doSend}
          disabled={!canStomp}
        >
          WAAAGH
        </button>
      </div>
      <div className={styles.byteRow}>
        {messageError === 'too_long' && (
          <span className={styles.erroBadge}>
            Message too long — trim it down, boss
          </span>
        )}
        <span className={`${styles.byteCount} ${isOverLimit ? styles.overLimit : ''}`}>
          {byteBitz} / {MAX_BYTE_BITZ}
        </span>
      </div>
    </div>
  );
}
