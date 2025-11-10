# 🎮 NOVA Discord Bot

Discord bot for the NOVA Roblox Border Game group. Automatically sets up channels, roles, and provides verification and ticket systems.

## 🚀 Features

- **Slash Commands**: Modern Discord slash commands (`/setup`, `/ticket`, `/close`)
- **Automatic Server Setup**: Deletes ALL old channels/roles and creates a professional structure
- **Role System**: Owner, High Command, Officer, Border Guard, Recruit, Verified/Unverified
- **Channel Categories**:
  - 📋 Information (rules, announcements, events)
  - ✅ Verification
  - 💬 General (chat, voice)
  - 🎖️ Military (operations, border patrol, reports)
  - 🎫 Support (tickets)
  - 👥 Staff (private staff channels)
- **Ticket System**: Members can create private support tickets
- **Verification System**: Channel for Roblox verification
- **Rate Limit Protection**: Automatic delays to prevent Discord API rate limits

## 📋 Setup Instructions

### 1. Create a Discord Bot

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Click "New Application" and name it "NOVA"
3. Go to the "Bot" section
4. Click "Add Bot"
5. Under "Privileged Gateway Intents", enable:
   - ✅ Presence Intent
   - ✅ Server Members Intent
   - ✅ Message Content Intent
6. Click "Reset Token" and copy your bot token

### 2. Invite Bot to Your Server

1. Go to "OAuth2" → "URL Generator"
2. Select scopes:
   - ✅ bot
   - ✅ applications.commands
3. Select bot permissions:
   - ✅ Administrator (or all permissions)
4. Copy the generated URL and open it in your browser
5. Select your NOVA server and authorize

### 3. Configure the Bot

1. Rename `.env.example` to `.env` (or create a new `.env` file)
2. Add your bot token:
   ```
   DISCORD_TOKEN=your_bot_token_here
   ```
3. Replace `your_bot_token_here` with your actual bot token from Discord Developer Portal

### 4. Install Dependencies

```bash
npm install
```

### 5. Start the Bot

```bash
npm start
```

## 🎯 Usage

### Setup Server
Once the bot is online, use the slash command:
```
/setup
```
**⚠️ WARNING**: This will delete ALL existing channels and roles, then create new ones!

### Create a Ticket
Use the slash command anywhere:
```
/ticket
```
A private ticket channel will be created for you.

### Close a Ticket
Inside your ticket channel, use:
```
/close
```

## 📝 Channel Structure

- **Information**: Rules, announcements, events
- **Verification**: Roblox username verification
- **General**: General chat, Roblox chat, bot commands, voice
- **Military**: Operations planning, border patrol, mission reports
- **Support**: Ticket creation and logs
- **Staff**: Private staff-only channels

## 🛡️ Roles

1. 👑 **Owner** - Full administrator access
2. ⚔️ **High Command** - Manage server, roles, channels
3. 🎖️ **Officer** - Manage messages, kick members
4. 🛡️ **Border Guard** - Active border patrol members
5. 🎯 **Recruit** - New members
6. ✅ **Verified** - Verified Roblox members
7. ❌ **Unverified** - Not yet verified

## ⚠️ Important Notes

- Only users with Administrator permissions can use `!setup`
- The setup command will delete ALL channels and roles (except @everyone and bot roles)
- Make sure the bot has Administrator permissions
- Keep your `.env` file secure and never share your bot token

## 🔧 Troubleshooting

**Bot doesn't respond:**
- Check if the bot is online (green status)
- Verify Message Content Intent is enabled
- Check console for errors

**Setup fails:**
- Ensure bot has Administrator permissions
- Check if bot role is higher than roles it's trying to delete
- Wait a few seconds between attempts

**Channels not created:**
- Discord has rate limits; the bot includes delays
- Check console logs for specific errors

## 📞 Support

For issues or questions, create a ticket in the Discord server using `!ticket`

---

**Made for NOVA Roblox Border Game Group** 🎮
