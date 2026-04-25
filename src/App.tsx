import { useState } from 'react';
import { ChatScreen } from './components/ChatScreen';
import { ConfigScreen } from './components/ConfigScreen';
import { JoinScreen } from './components/JoinScreen';
import { useNotIRC } from './hooks/useNotIRC';
import type { NotIRCConfig } from './types';
import { loadConfig, wipeConfig } from './utils/configStash';
import styles from './App.module.css';

function App() {
  const [stompaConfig, setStompaConfig] = useState<NotIRCConfig | null>(
    () => loadConfig()
  );

  const {
    wsStatus,
    ownNick,
    dakBoyz,
    dakMessages,
    messageError,
    joinDaWaagh,
    sendSquig,
    reconnectDaWaagh,
  } = useNotIRC(stompaConfig);

  const handleConfigSaved = (cfg: NotIRCConfig) => {
    setStompaConfig(cfg);
  };

  const handleOpenConfig = () => {
    wipeConfig();
    setStompaConfig(null);
  };

  const handleReconnect = () => {
    reconnectDaWaagh();
  };

  if (!stompaConfig || wsStatus === 'unconfigured') {
    return <ConfigScreen onConfigSaved={handleConfigSaved} />;
  }

  if (wsStatus === 'error') {
    return (
      <div className={styles.errorCave}>
        <div className={styles.errorBox}>
          <h2 className={styles.errorTitle}>WAAAGH FAILED!</h2>
          <p className={styles.errorTekst}>
            DA CONNECTION EXPLODED — TOKEN WRONG OR SERVER DEAD
          </p>
          <button className={styles.retryBtn} onClick={handleReconnect}>
            TRY AGAIN
          </button>
          <button className={styles.retryBtn} onClick={handleOpenConfig}>
            CHANGE CONFIG
          </button>
        </div>
      </div>
    );
  }

  if (
    wsStatus === 'connecting' ||
    wsStatus === 'joining' ||
    wsStatus === 'nick_taken'
  ) {
    return (
      <JoinScreen
        wsStatus={wsStatus}
        onJoin={joinDaWaagh}
        onBackToConfig={handleOpenConfig}
      />
    );
  }

  if (wsStatus === 'chatting' || wsStatus === 'disconnected') {
    return (
      <ChatScreen
        wsStatus={wsStatus}
        ownNick={ownNick}
        dakBoyz={dakBoyz}
        dakMessages={dakMessages}
        messageError={messageError}
        onSend={sendSquig}
        onOpenConfig={handleOpenConfig}
        onReconnect={handleReconnect}
      />
    );
  }

  return null;
}

export default App;
