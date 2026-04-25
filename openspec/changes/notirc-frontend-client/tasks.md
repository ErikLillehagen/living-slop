## 1. Project Setup

- [ ] 1.1 Scaffold Vite + React + TypeScript project (`npm create vite@latest`)
- [ ] 1.2 Install dependencies: react, react-dom
- [ ] 1.3 Configure `tsconfig.json` with strict mode
- [ ] 1.4 Set up CSS Modules support (Vite supports this out of the box — verify config)
- [ ] 1.5 Delete Vite boilerplate (App.css, assets, counter, etc.)

## 2. Types and Shared Interfaces

- [ ] 2.1 Define `WsStatus` type: `'unconfigured' | 'connecting' | 'joining' | 'nick_taken' | 'chatting' | 'disconnected' | 'error'`
- [ ] 2.2 Define `ChatMessage` type: `{ id, type: 'chat', nick, text, timestamp, isOwn }`
- [ ] 2.3 Define `SystemMessage` type: `{ id, type: 'system', text, timestamp }`
- [ ] 2.4 Define `Message` union type and `NotIRCConfig` interface `{ host, token }`
- [ ] 2.5 Define all inbound server message types (join_ok, join_error, message, user_joined, user_left, message_error)

## 3. `useNotIRC` Hook

- [ ] 3.1 Scaffold `useNotIRC(config: NotIRCConfig | null)` hook with state: `wsStatus`, `ownNick`, `users`, `messages`, `messageError`
- [ ] 3.2 Implement URL derivation: `ws://` for localhost/127.0.0.1, `wss://` for all others
- [ ] 3.3 Implement WebSocket open handler: transition to `joining`, send `join` frame
- [ ] 3.4 Implement `join_ok` handler: set users, transition to `chatting`
- [ ] 3.5 Implement `join_error` handler: transition to `nick_taken`
- [ ] 3.6 Implement `message` handler: append ChatMessage to ring buffer (isOwn check, hh:mm timestamp)
- [ ] 3.7 Implement `user_joined` handler: add nick to users, append SystemMessage
- [ ] 3.8 Implement `user_left` handler: remove nick from users, append SystemMessage
- [ ] 3.9 Implement `message_error` handler: set `messageError`
- [ ] 3.10 Implement unknown message type: silently ignore
- [ ] 3.11 Implement ring buffer cap: `.slice(-500)` on every message append
- [ ] 3.12 Implement `join(nick)` action: update `ownNick`, send `join` frame
- [ ] 3.13 Implement `send(text)` action: send `message` frame (guard: only when `chatting`)
- [ ] 3.14 Implement WebSocket close handler: transition to `disconnected`
- [ ] 3.15 Implement WebSocket error handler: transition to `error`
- [ ] 3.16 Implement reconnect action: close existing ws, open new one, reset to `connecting`
- [ ] 3.17 Cleanup: close WebSocket on hook unmount

## 4. Config Persistence

- [ ] 4.1 Implement `loadConfig()` / `saveConfig()` utils using localStorage
- [ ] 4.2 On app init, load config from localStorage and skip Config screen if valid

## 5. ConfigScreen Component

- [ ] 5.1 Build `ConfigScreen` with host and token text inputs
- [ ] 5.2 On submit: validate non-empty, call `saveConfig()`, transition to Join screen
- [ ] 5.3 Style with CSS Module — Orky aesthetic (chunky borders, bold font, earthy colors)

## 6. JoinScreen Component

- [ ] 6.1 Build `JoinScreen` with nick text input and submit button
- [ ] 6.2 On submit: call `join(nick)` from hook
- [ ] 6.3 Show inline error badge when `wsStatus === 'nick_taken'`
- [ ] 6.4 Show connecting/waiting indicator while `wsStatus === 'joining'`
- [ ] 6.5 Style with CSS Module

## 7. ChatScreen — Structure and Header

- [ ] 7.1 Build `ChatScreen` shell with CSS grid/flex layout: header, main (messages + sidebar), footer
- [ ] 7.2 Build `Header` component: display `ownNick`, status dot (green/red by wsStatus), ⚙️ button
- [ ] 7.3 ⚙️ button handler: close connection, return to Config screen
- [ ] 7.4 Disconnected state: show red dot + reconnect button in header area

## 8. MessageList and Message Components

- [ ] 8.1 Build `MessageList` component: scrollable container, renders Message array
- [ ] 8.2 Implement auto-scroll to bottom on new message (useEffect + scrollIntoView or scrollTop)
- [ ] 8.3 Build `ChatMessage` component: hh:mm | nick: text layout, `isOwn` accent color + tint
- [ ] 8.4 Build `SystemMessage` component: muted, italic, centered, e.g. `· → snikrot joined ·`
- [ ] 8.5 Style all message components with CSS Module

## 9. UserList Component

- [ ] 9.1 Build `UserList` sidebar component
- [ ] 9.2 Sort users alphabetically, pin `ownNick` at top
- [ ] 9.3 Style with CSS Module

## 10. MessageInput Component

- [ ] 10.1 Build `MessageInput` with controlled textarea and send button
- [ ] 10.2 Implement live UTF-8 byte counter using `new TextEncoder().encode(text).length`
- [ ] 10.3 Display counter as `{bytes} / 1024`, turn red when over limit
- [ ] 10.4 Disable send button when input is empty or byte count > 1024
- [ ] 10.5 Send on Enter (without Shift), newline on Shift+Enter
- [ ] 10.6 Clear input after successful send
- [ ] 10.7 Display inline `messageError` when set: "Message too long — trim it down, boss"
- [ ] 10.8 Style with CSS Module

## 11. App Root and Screen Routing

- [ ] 11.1 Build `App` component: read wsStatus and render the correct screen
- [ ] 11.2 Wire `useNotIRC` hook at App level, pass down props/callbacks
- [ ] 11.3 Handle `error` wsStatus: show error message with retry option
- [ ] 11.4 Verify full flow: Config → Join → Chat → disconnect → reconnect → Chat

## 12. Polish and QA

- [ ] 12.1 Verify UTF-8 byte counter with emoji and CJK characters
- [ ] 12.2 Verify ring buffer drops oldest at 501st message
- [ ] 12.3 Verify nick_taken retry works without reconnecting WebSocket
- [ ] 12.4 Verify unknown message types are silently ignored
- [ ] 12.5 Verify auto-scroll behavior on new messages
- [ ] 12.6 Test against local Docker server (`docker run -e NOTIRC_TOKEN=... -p 8080:8080 ghcr.io/thatrendle/notirc:latest`)
