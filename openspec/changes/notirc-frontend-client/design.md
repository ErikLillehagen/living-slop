## Context

Greenfield React SPA. No existing frontend code. The notIRC server protocol is fully documented in `BUILD_A_CLIENT.md`. The server speaks JSON over WebSocket — all client logic lives in the browser. No backend-for-frontend, no auth layer beyond the shared token.

Stack: Vite + TypeScript + React. CSS Modules for styling. No router, no global state library, no HTTP client.

## Goals / Non-Goals

**Goals:**
- Full notIRC protocol implementation in a single `useNotIRC` hook
- Three-screen flow: Config → Join → Chat
- Playful Orky aesthetic with CSS modules
- Live UTF-8 byte counter on message input
- 500-message ring buffer
- Client-side hh:mm timestamps
- Inline system events (joined/left) in the message list
- Config persisted to localStorage

**Non-Goals:**
- Message history persistence (refresh = blank slate, by protocol design)
- Multiple channels (notIRC is single-channel)
- File/image sharing
- Notifications / sound
- Mobile-specific layout (responsive is fine, native-mobile is not)
- Server-side rendering

## Decisions

### 1. Single fat hook: `useNotIRC(config)`

**Decision**: One hook owns WebSocket lifecycle, protocol state, and message buffer.

**Alternatives considered**:
- `useWebSocket` + `useNotIRCProtocol` split: cleaner separation but unnecessary indirection for a single-protocol, single-instance app.
- Context + Reducer: overkill — no deep component tree needs to consume this state.

**Rationale**: The entire app has one connection, one channel, one state machine. A single hook is the simplest thing that works and avoids prop drilling without adding Redux complexity.

---

### 2. State machine via `wsStatus` enum

**Decision**: Use a single `wsStatus` discriminant to drive screen routing and guard protocol actions.

```
unconfigured → connecting → joining → chatting
                                ↑          ↓
                            nick_taken  disconnected / error
```

**Rationale**: Guards against illegal state (e.g. sending a message before `join_ok`). Explicit states make reconnect flow clear: disconnect returns to `disconnected` state, user must re-enter nick (server frees it on disconnect — no resumption).

---

### 3. Ring buffer at 500 messages

**Decision**: Messages array is capped at 500 entries. When full, oldest message is dropped.

**Implementation**: `const next = [...prev, msg].slice(-500)`

**Rationale**: Simple, no external dependency. At 500 messages the performance impact is negligible. localStorage persistence is out of scope.

---

### 4. UTF-8 byte counter via `TextEncoder`

**Decision**: Use `new TextEncoder().encode(text).length` for the live byte counter.

**Rationale**: The server limit is 1024 UTF-8 **bytes**, not JS string length. `TextEncoder` is available in all modern browsers and gives exact byte counts. Emoji (4 bytes), CJK (3 bytes), ASCII (1 byte).

---

### 5. ws:// vs wss:// auto-derivation

**Decision**: If host starts with `localhost` or `127.0.0.1`, use `ws://`. Otherwise use `wss://`.

**Rationale**: Avoids mixed-content errors in production while keeping local dev frictionless.

---

### 6. Own messages: left-aligned, accent color

**Decision**: All messages left-aligned (IRC convention). Own messages use an accent color on the nick and a subtle background tint. No right-alignment.

**Rationale**: Right-align (iMessage style) requires conditional flex-direction which complicates layout. IRC aesthetic calls for uniform left-to-right reading, with identity conveyed through color.

---

### 7. System messages inline in MessageList

**Decision**: `user_joined` and `user_left` events are rendered as `SystemMessage` components inside the message list, not as toasts or sidebar events.

**Rationale**: IRC tradition. Keeps chronological context — you can see *when* someone joined relative to the conversation.

## Risks / Trade-offs

- **No reconnect auto-retry** → User must click "Reconnect". Avoids thundering-herd on server restarts; keeps UX explicit. Mitigation: clear disconnected state UI with prominent reconnect button.
- **Token in localStorage** → Visible to JS on the page. Acceptable for a shared-token chat app; not suitable for per-user secrets. Mitigation: document this limitation.
- **No virtual scrolling** → At 500 messages, a full DOM re-render on each new message is acceptable. If the cap were higher (5000+), a virtualizer would be needed.
- **Single channel** → notIRC is by design single-channel; this is not a limitation of the client.
