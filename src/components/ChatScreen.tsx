import type { DakMessage, WsStatus } from '../types';
import { ChatHeader } from './ChatHeader';
import { MessageInput } from './MessageInput';
import { MessageList } from './MessageList';
import { UserList } from './UserList';
import styles from './ChatScreen.module.css';

interface ChatScreenProps {
  wsStatus: WsStatus;
  ownNick: string;
  dakBoyz: string[];
  dakMessages: DakMessage[];
  messageError: string | null;
  onSend: (text: string) => void;
  onOpenConfig: () => void;
  onReconnect: () => void;
}

export function ChatScreen({
  wsStatus,
  ownNick,
  dakBoyz,
  dakMessages,
  messageError,
  onSend,
  onOpenConfig,
  onReconnect,
}: ChatScreenProps) {
  const inputDisabled = wsStatus !== 'chatting';

  return (
    <div className={styles.waaghRoom}>
      <div className={styles.headerZone}>
        <ChatHeader
          ownNick={ownNick}
          wsStatus={wsStatus}
          onOpenConfig={onOpenConfig}
          onReconnect={onReconnect}
        />
      </div>
      <div className={styles.messagesZone}>
        <MessageList dakMessages={dakMessages} />
      </div>
      <div className={styles.userlistZone}>
        <UserList dakBoyz={dakBoyz} ownNick={ownNick} />
      </div>
      <div className={styles.inputZone}>
        <MessageInput
          messageError={messageError}
          onSend={onSend}
          disabled={inputDisabled}
        />
      </div>
    </div>
  );
}
