## ADDED Requirements

### Requirement: WebSocket connection lifecycle
The system SHALL manage a WebSocket connection to the notIRC server using a config object containing `host` and `token`. The connection URL SHALL be derived as `ws://<host>/ws?token=<token>` for localhost hosts and `wss://<host>/ws?token=<token>` for all other hosts.

#### Scenario: Connect to localhost
- **WHEN** host is `localhost:8080` and token is `secret`
- **THEN** system opens WebSocket to `ws://localhost:8080/ws?token=secret`

#### Scenario: Connect to remote host
- **WHEN** host is `chat.example.com` and token is `secret`
- **THEN** system opens WebSocket to `wss://chat.example.com/ws?token=secret`

#### Scenario: Invalid token
- **WHEN** server responds with HTTP 401
- **THEN** wsStatus transitions to `error` and an error message is shown

---

### Requirement: Join protocol
After WebSocket upgrade, the system SHALL immediately send a `join` message with the user's chosen nickname. The system SHALL wait for `join_ok` or `join_error` before allowing message sending.

#### Scenario: Successful join
- **WHEN** server responds with `join_ok`
- **THEN** wsStatus transitions to `chatting` and `users` list is initialised from the response

#### Scenario: Nick taken
- **WHEN** server responds with `join_error` with reason `nick_taken`
- **THEN** wsStatus transitions to `nick_taken` and the connection remains open for retry

#### Scenario: Nick retry
- **WHEN** user submits a new nickname after `nick_taken`
- **THEN** system sends another `join` message on the existing connection

---

### Requirement: Message send and receive
The system SHALL send `{ type: "message", text }` frames and receive broadcast `message` frames from the server.

#### Scenario: Send message
- **WHEN** user submits a message while wsStatus is `chatting`
- **THEN** system sends `{ type: "message", text: <input> }` over WebSocket

#### Scenario: Receive message
- **WHEN** a `message` frame is received
- **THEN** a ChatMessage is added to the messages buffer with `isOwn: true` if `nick === ownNick`, else `isOwn: false`

#### Scenario: Message too long (server rejection)
- **WHEN** a `message_error` frame is received with reason `too_long`
- **THEN** `messageError` is set to `"too_long"` and displayed to the user

---

### Requirement: Presence tracking
The system SHALL maintain a local `users` list that is authoritative for display purposes only.

#### Scenario: User joins
- **WHEN** a `user_joined` frame is received
- **THEN** the nick is added to `users` and a system message `"→ {nick} joined"` is appended to the message buffer

#### Scenario: User leaves
- **WHEN** a `user_left` frame is received
- **THEN** the nick is removed from `users` and a system message `"← {nick} left"` is appended to the message buffer

---

### Requirement: Unknown message types
The system SHALL silently ignore any received message with an unrecognised `type` field.

#### Scenario: Unknown type received
- **WHEN** a frame arrives with an unrecognised `type`
- **THEN** no state change occurs and no error is shown

---

### Requirement: Disconnect and reconnect
On WebSocket close (clean or unclean), the system SHALL transition to `disconnected` state and expose a reconnect action that returns the user to the join screen (re-entering nickname is required).

#### Scenario: Connection drops
- **WHEN** the WebSocket connection closes for any reason
- **THEN** wsStatus transitions to `disconnected` and the user is shown a reconnect prompt

#### Scenario: Manual reconnect
- **WHEN** user clicks the reconnect button
- **THEN** a new WebSocket connection is opened and wsStatus transitions to `connecting`

---

### Requirement: Message ring buffer
The system SHALL store at most 500 messages (chat + system combined). When the buffer is full, the oldest message SHALL be discarded.

#### Scenario: Buffer overflow
- **WHEN** a new message arrives and the buffer already contains 500 messages
- **THEN** the oldest message is removed and the new message is appended
