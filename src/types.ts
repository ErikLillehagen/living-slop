export type WsStatus =
  | 'unconfigured'
  | 'connecting'
  | 'joining'
  | 'nick_taken'
  | 'chatting'
  | 'disconnected'
  | 'error';

export interface ChatMessage {
  id: string;
  type: 'chat';
  warbossNick: string;
  squigText: string;
  stampTime: string;
  isOwn: boolean;
}

export interface SystemMessage {
  id: string;
  type: 'system';
  squigText: string;
  stampTime: string;
}

export type DakMessage = ChatMessage | SystemMessage;

export interface NotIRCConfig {
  waaghHost: string;
  sekritToken: string;
}

export interface ServerJoinOk {
  type: 'join_ok';
  users: string[];
}

export interface ServerJoinError {
  type: 'join_error';
  reason: string;
}

export interface ServerMessage {
  type: 'message';
  nick: string;
  text: string;
}

export interface ServerUserJoined {
  type: 'user_joined';
  nick: string;
}

export interface ServerUserLeft {
  type: 'user_left';
  nick: string;
}

export interface ServerMessageError {
  type: 'message_error';
  reason: string;
}

export type ServerFrame =
  | ServerJoinOk
  | ServerJoinError
  | ServerMessage
  | ServerUserJoined
  | ServerUserLeft
  | ServerMessageError;
