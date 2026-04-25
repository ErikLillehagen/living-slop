import { useCallback, useEffect, useRef, useState } from 'react';
import type {
  DakMessage,
  NotIRCConfig,
  ServerFrame,
  WsStatus,
} from '../types';
import { stampNow, orkId } from '../utils/stampNow';

function deriveWaaghUrl(config: NotIRCConfig): string {
  const isLocalGit =
    config.waaghHost.startsWith('localhost') ||
    config.waaghHost.startsWith('127.0.0.1');
  const scheme = isLocalGit ? 'ws' : 'wss';
  return `${scheme}://${config.waaghHost}/ws?token=${config.sekritToken}`;
}

export interface NotIRCHookResult {
  wsStatus: WsStatus;
  ownNick: string;
  dakBoyz: string[];
  dakMessages: DakMessage[];
  messageError: string | null;
  joinDaWaagh: (nick: string) => void;
  sendSquig: (text: string) => void;
  reconnectDaWaagh: () => void;
}

export function useNotIRC(config: NotIRCConfig | null): NotIRCHookResult {
  const [wsStatus, setWsStatus] = useState<WsStatus>(
    config ? 'connecting' : 'unconfigured'
  );
  const [ownNick, setOwnNick] = useState('');
  const [dakBoyz, setDakBoyz] = useState<string[]>([]);
  const [dakMessages, setDakMessages] = useState<DakMessage[]>([]);
  const [messageError, setMessageError] = useState<string | null>(null);

  const wsRef = useRef<WebSocket | null>(null);
  const ownNickRef = useRef('');
  const pendingNickRef = useRef('');

  const appendSquig = useCallback((msg: DakMessage) => {
    setDakMessages((prev) => [...prev, msg].slice(-500));
  }, []);

  const openConnection = useCallback(
    (cfg: NotIRCConfig) => {
      if (wsRef.current) {
        wsRef.current.onclose = null;
        wsRef.current.onerror = null;
        wsRef.current.onmessage = null;
        wsRef.current.close();
        wsRef.current = null;
      }

      setDakBoyz([]);
      setMessageError(null);
      setWsStatus('connecting');

      const waaghUrl = deriveWaaghUrl(cfg);
      const ws = new WebSocket(waaghUrl);
      wsRef.current = ws;

      ws.onopen = () => {
        if (pendingNickRef.current) {
          setWsStatus('joining');
          ws.send(
            JSON.stringify({ type: 'join', nick: pendingNickRef.current })
          );
        }
        // else: no nick yet — stay at 'connecting', JoinScreen stays enabled
      };

      ws.onmessage = (evt: MessageEvent) => {
        let frame: ServerFrame;
        try {
          frame = JSON.parse(evt.data as string) as ServerFrame;
        } catch {
          return;
        }

        switch (frame.type) {
          case 'join_ok': {
            setDakBoyz([...frame.users]);
            setOwnNick(ownNickRef.current);
            setWsStatus('chatting');
            break;
          }
          case 'join_error': {
            setWsStatus('nick_taken');
            break;
          }
          case 'message': {
            appendSquig({
              id: orkId(),
              type: 'chat',
              warbossNick: frame.nick,
              squigText: frame.text,
              stampTime: stampNow(),
              isOwn: frame.nick === ownNickRef.current,
            });
            break;
          }
          case 'user_joined': {
            setDakBoyz((prev) => [...prev, frame.nick]);
            appendSquig({
              id: orkId(),
              type: 'system',
              squigText: `→ ${frame.nick} joined`,
              stampTime: stampNow(),
            });
            break;
          }
          case 'user_left': {
            setDakBoyz((prev) => prev.filter((b) => b !== frame.nick));
            appendSquig({
              id: orkId(),
              type: 'system',
              squigText: `← ${frame.nick} left`,
              stampTime: stampNow(),
            });
            break;
          }
          case 'message_error': {
            setMessageError(frame.reason);
            break;
          }
          default:
            break;
        }
      };

      ws.onclose = () => {
        setWsStatus('disconnected');
      };

      ws.onerror = () => {
        setWsStatus('error');
      };
    },
    [appendSquig]
  );

  useEffect(() => {
    if (!config) {
      setWsStatus('unconfigured');
      return;
    }
    openConnection(config);
    return () => {
      if (wsRef.current) {
        wsRef.current.onclose = null;
        wsRef.current.onerror = null;
        wsRef.current.onmessage = null;
        wsRef.current.close();
        wsRef.current = null;
      }
    };
  }, [config, openConnection]);

  const joinDaWaagh = useCallback(
    (nick: string) => {
      ownNickRef.current = nick;
      pendingNickRef.current = nick;
      setOwnNick(nick);
      const ws = wsRef.current;
      if (ws && ws.readyState === WebSocket.OPEN) {
        setWsStatus('joining');
        ws.send(JSON.stringify({ type: 'join', nick }));
      } else if (config) {
        openConnection(config);
      }
    },
    [config, openConnection]
  );

  const sendSquig = useCallback((text: string) => {
    if (wsStatus !== 'chatting') return;
    const ws = wsRef.current;
    if (!ws || ws.readyState !== WebSocket.OPEN) return;
    setMessageError(null);
    ws.send(JSON.stringify({ type: 'message', text }));
  }, [wsStatus]);

  const reconnectDaWaagh = useCallback(() => {
    if (!config) return;
    setDakMessages([]);
    openConnection(config);
  }, [config, openConnection]);

  return {
    wsStatus,
    ownNick,
    dakBoyz,
    dakMessages,
    messageError,
    joinDaWaagh,
    sendSquig,
    reconnectDaWaagh,
  };
}
