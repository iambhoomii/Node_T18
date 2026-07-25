# Task 18 - WebSockets & Real-time Events

## Objective

Build a production-grade real-time communication system using WebSockets with authentication, rooms, Redis scaling, and message recovery.

---

## Features

- Express.js server
- Socket.IO for real-time communication
- JWT authentication during WebSocket handshake
- Room-based messaging
- Redis Adapter for scalable multi-instance communication
- Message history and recovery for reconnecting clients
- Automatic reconnection support
- Client implementation for testing

---

## Technologies Used

- Node.js
- Express.js
- Socket.IO
- JSON Web Token (JWT)
- Redis
- @socket.io/redis-adapter
- dotenv

---

## Project Structure

```
Task18/
│── server.js
│── client.js
│── auth.js
│── redis.js
│── .env
│── package.json
└── README.md
```

---

## Installation

Clone the repository and install dependencies.

```bash
npm install
```

---

## Start Redis

```bash
docker run -d --name redis-task18 -p 6379:6379 redis
```

---

## Run the Server

```bash
npm run dev
```

---

## Generate JWT Token

Open in your browser:

```
http://localhost:3000/token
```

Copy the generated token and paste it into `client.js`.

---

## Run the Client

```bash
node client.js
```

---

## Events

### Client → Server

- `joinRoom`
- `sendMessage`
- `recoverMessages`

### Server → Client

- `joined`
- `newMessage`
- `messageHistory`

---

## Testing

- Verified authenticated socket connections.
- Verified room-based communication.
- Verified Redis adapter integration.
- Verified real-time message delivery.
- Verified reconnection and message recovery.

---

## Outcome

Successfully implemented a secure and scalable real-time event system using Socket.IO, JWT authentication, Redis adapter, rooms, and message recovery.