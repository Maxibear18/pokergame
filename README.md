## Poker Game (Multiplayer, Browser-Based)

This project is a multiplayer poker game that friends can join from different locations and play together in real time.

The goal is to build a casual, play-money poker table that runs in the browser and uses a backend server to manage players, rooms, and game state.

### Tech Stack (Planned)

- **Language**: JavaScript or TypeScript (we can decide as we go; TypeScript is safer, JavaScript is simpler).
- **Client (Frontend)**:
  - **React** for the UI.
  - Runs in the browser so friends just open a link.
- **Server (Backend)**:
  - **Node.js** with **Express** for HTTP endpoints.
  - **Socket.IO** for real-time communication (player actions, card dealing, chat, etc.).

### Hosting (Free Tier Targets)

- **Frontend (React app)**:
  - Vercel or Netlify free tier.
- **Backend (Node + Socket.IO)**:
  - Render, Railway, or a similar provider with a free tier.

These free tiers are usually enough for a small friends-only game, though the server may sleep when idle and will have limits on resources.

### Important Note (No Real Money)

This project is intended for **play-money only**:

- No real money deposits.
- No rake or profit.
- No prizes with real-world monetary value.

Keeping it play-money avoids most gambling-law issues for a casual project with friends.

### Next Steps

1. Decide whether to use **TypeScript** or **plain JavaScript** for the project.
2. Initialize the project structure:
   - Basic React frontend.
   - Basic Node.js + Express + Socket.IO backend.
3. Implement a simple lobby and single poker table where:
   - Players can join with a nickname.
   - Everyone sees who is at the table.
4. Add the core poker logic:
   - Card deck, dealing, betting rounds, pot handling, and hand evaluation.

Once this README is committed, we will scaffold the initial project structure and set up the first server and client code.


