## ADDED Requirements

### Requirement: Config screen
The system SHALL display a Config screen when no valid host/token is stored. It SHALL provide fields for `host` and `token`, persist them to localStorage on connect, and derive the WebSocket URL automatically.

#### Scenario: First visit
- **WHEN** no config exists in localStorage
- **THEN** Config screen is shown before any other screen

#### Scenario: Save and connect
- **WHEN** user fills host and token and clicks connect
- **THEN** config is saved to localStorage and the app transitions to the Join screen

#### Scenario: Return to config from chat
- **WHEN** user clicks the ⚙️ settings button in the Chat screen header
- **THEN** Config screen is shown and the existing connection is closed

---

### Requirement: Join screen
The system SHALL display a Join screen after config is set. It SHALL provide a nickname input and submit action. If the server rejects the nickname, an inline error SHALL be shown without leaving the screen.

#### Scenario: Submit nickname
- **WHEN** user enters a nickname and submits
- **THEN** a `join` message is sent and the UI shows a connecting/waiting state

#### Scenario: Nick taken error
- **WHEN** wsStatus is `nick_taken`
- **THEN** an inline error badge reading "Nick already taken — try another" is shown on the Join screen

#### Scenario: Successful join
- **WHEN** wsStatus transitions to `chatting`
- **THEN** the Chat screen is shown

---

### Requirement: Chat screen layout
The Chat screen SHALL consist of a Header, a MessageList (main area), a UserList (sidebar), and a MessageInput (footer).

#### Scenario: Screen renders after join
- **WHEN** wsStatus is `chatting`
- **THEN** Header, MessageList, UserList, and MessageInput are all visible

---

### Requirement: Header
The Header SHALL display the user's own nickname, a connection status indicator dot (green = connected, red = disconnected), and a ⚙️ settings button.

#### Scenario: Connected state
- **WHEN** wsStatus is `chatting`
- **THEN** status dot is green

#### Scenario: Disconnected state
- **WHEN** wsStatus is `disconnected`
- **THEN** status dot is red and a reconnect prompt is displayed

---

### Requirement: MessageList
The MessageList SHALL render up to 500 messages in chronological order and SHALL auto-scroll to the bottom when new messages arrive.

#### Scenario: New message received
- **WHEN** a new message is added to the buffer
- **THEN** the list scrolls to show the latest message

#### Scenario: Own message styling
- **WHEN** a ChatMessage has `isOwn: true`
- **THEN** the nick and background use an accent color distinct from other messages

#### Scenario: System message rendering
- **WHEN** a message has `type: "system"`
- **THEN** it is rendered as muted, italic, centered text (e.g. "→ snikrot joined")

#### Scenario: Timestamp display
- **WHEN** any message is rendered
- **THEN** a client-side hh:mm timestamp is shown alongside it

---

### Requirement: UserList
The UserList sidebar SHALL display all currently connected users sorted alphabetically, with the own nick pinned at the top.

#### Scenario: Own nick pinned
- **WHEN** the user list is rendered
- **THEN** ownNick appears first regardless of alphabetical order

#### Scenario: User joins
- **WHEN** a `user_joined` event is received
- **THEN** the new nick appears in the list

#### Scenario: User leaves
- **WHEN** a `user_left` event is received
- **THEN** the nick is removed from the list

---

### Requirement: MessageInput
The MessageInput SHALL provide a text area, a live UTF-8 byte counter, and a send button. It SHALL send on Enter (without Shift) and SHALL prevent submission if the message is empty or exceeds 1024 bytes.

#### Scenario: Live byte counter
- **WHEN** user types in the input
- **THEN** a counter displays current byte count and max (e.g. "42 / 1024")

#### Scenario: Over byte limit
- **WHEN** the UTF-8 byte count of the input exceeds 1024
- **THEN** the counter turns red and the send button is disabled

#### Scenario: Send on Enter
- **WHEN** user presses Enter without Shift
- **THEN** the message is sent and the input is cleared

#### Scenario: Send on button
- **WHEN** user clicks the send button
- **THEN** the message is sent and the input is cleared

#### Scenario: Message too long error from server
- **WHEN** `messageError` is `"too_long"`
- **THEN** an inline error is shown below the input reading "Message too long — trim it down, boss"
