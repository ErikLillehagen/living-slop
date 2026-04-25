## Why

We need a browser-based chat client for the notIRC WebSocket server. There is no frontend yet — this is a greenfield build. The server spec (BUILD_A_CLIENT.md) is complete and the protocol is fully defined, so now iz da time to stomp out da frontend.

## What Changes

- **New**: Vite + TypeScript + React single-page application
- **New**: WebSocket connection layer with full notIRC protocol support
- **New**: Config screen — host + token entry, persisted to localStorage
- **New**: Join screen — nickname entry with inline nick_taken error handling
- **New**: Chat screen — message list, user sidebar, message input with byte counter
- **New**: Orky/playful visual aesthetic with CSS modules

## Capabilities

### New Capabilities

- `ws-connection`: WebSocket lifecycle management — connect, join protocol, send/receive messages, handle disconnect and reconnect flow
- `chat-ui`: The three-screen UI (Config, Join, Chat) including all components and visual design

### Modified Capabilities

*(none — greenfield)*

## Impact

- Creates the entire `src/` directory from scratch
- Dependencies: React, ReactDOM, Vite (devDep), TypeScript (devDep)
- No backend changes — pure frontend consuming the existing notIRC server
- No routing library, no global state library, no Axios — WebSocket only
