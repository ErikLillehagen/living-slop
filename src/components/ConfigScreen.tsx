import { type FormEvent, useState } from 'react';
import type { NotIRCConfig } from '../types';
import { saveConfig } from '../utils/configStash';
import styles from './ConfigScreen.module.css';

interface ConfigScreenProps {
  onConfigSaved: (config: NotIRCConfig) => void;
}

export function ConfigScreen({ onConfigSaved }: ConfigScreenProps) {
  const [waaghHost, setWaaghHost] = useState('');
  const [sekritToken, setSekritToken] = useState('');
  const [errMsg, setErrMsg] = useState('');

  const handleStomp = (e: FormEvent) => {
    e.preventDefault();
    const trimHost = waaghHost.trim();
    const trimToken = sekritToken.trim();
    if (!trimHost || !trimToken) {
      setErrMsg("YA GOTTA FILL IN BOTH FIELDS YA GROT!");
      return;
    }
    const cfg: NotIRCConfig = { waaghHost: trimHost, sekritToken: trimToken };
    saveConfig(cfg);
    onConfigSaved(cfg);
  };

  return (
    <div className={styles.skullCave}>
      <div className={styles.waaghBox}>
        <h1 className={styles.titleChunk}>NOTIRC</h1>
        <p className={styles.subTekst}>DA ORK CHAT MACHINE — CONFIGURE YER STOMPA</p>
        <form onSubmit={handleStomp}>
          <div className={styles.fieldKlump}>
            <div className={styles.labelGlyph}>
              <label htmlFor="waaghHost">SERVER HOST</label>
              <input
                id="waaghHost"
                type="text"
                placeholder="localhost:8080"
                value={waaghHost}
                onChange={(e) => setWaaghHost(e.target.value)}
                autoComplete="off"
                spellCheck={false}
              />
            </div>
            <div className={styles.labelGlyph}>
              <label htmlFor="sekritToken">SEKRIT TOKEN</label>
              <input
                id="sekritToken"
                type="text"
                placeholder="da-sekrit-word"
                value={sekritToken}
                onChange={(e) => setSekritToken(e.target.value)}
                autoComplete="off"
                spellCheck={false}
              />
            </div>
          </div>
          <button type="submit" className={styles.stompaBtn}>
            STOMP INTO DA WAAGH
          </button>
          {errMsg && <div className={styles.erroBadge}>{errMsg}</div>}
        </form>
      </div>
    </div>
  );
}
