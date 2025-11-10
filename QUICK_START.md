# 🚀 Quick Start Guide - NOVA Discord Bot

## Setup in 5 Minutes

### 1️⃣ Get Bot Token
1. Go to https://discord.com/developers/applications
2. Create new application → Add Bot
3. Enable all 3 intents (Presence, Server Members, Message Content)
4. Copy bot token

### 2️⃣ Invite Bot
1. OAuth2 → URL Generator
2. Select: `bot` + `applications.commands`
3. Select: `Administrator` permission
4. Open URL and invite to your server

### 3️⃣ Configure
Create `.env` file:
```
DISCORD_TOKEN=paste_your_token_here
```

### 4️⃣ Install & Run
```bash
npm install
npm start
```

### 5️⃣ Setup Server
In Discord, type:
```
/setup
```

## ✅ Done!
Your NOVA server is now fully configured with:
- 7 roles (Owner, High Command, Officer, etc.)
- 6 categories with 16+ channels
- Ticket system (`/ticket`)
- Verification system
- Military operations channels

## 🎫 Commands
- `/setup` - Reorganize entire server (Admin only)
- `/ticket` - Create support ticket
- `/close` - Close ticket (in ticket channel)

## ⚠️ Important
- `/setup` deletes ALL existing channels and roles
- Only administrators can use `/setup`
- Bot needs Administrator permissions
