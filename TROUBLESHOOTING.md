# 🔧 Troubleshooting Guide

## Common Issues & Solutions

### ❌ "Cannot read properties of null (reading 'channels')"
**Solution:** Make sure you're using the `/setup` command **inside your Discord server**, not in DMs.

### ❌ Slash commands not showing up
**Solutions:**
1. Wait 5-10 minutes for Discord to register commands globally
2. Restart Discord client
3. Check bot has `applications.commands` scope when invited

### ❌ Bot doesn't respond to commands
**Check:**
1. Bot is online (green status in Discord)
2. Bot has Administrator permissions
3. All 3 intents are enabled in Developer Portal:
   - Presence Intent
   - Server Members Intent
   - Message Content Intent

### ❌ "Missing Permissions" error
**Solution:** 
1. Make sure bot role is at the TOP of the role list (drag it up)
2. Bot needs Administrator permission
3. Bot's role must be higher than roles it's trying to delete

### ❌ Setup stops halfway
**Possible causes:**
1. Discord rate limits - bot includes delays, just wait
2. Bot lost connection - restart bot
3. Missing permissions - check bot role position

### ⚠️ Deprecation Warning
The warning about `ready` event is normal and will be fixed in Discord.js v15. It doesn't affect functionality.

## How to Restart Bot

1. Press `Ctrl+C` in terminal to stop
2. Run `npm start` again

## How to Check Bot Status

In the terminal, you should see:
```
✅ NOVA Bot is online as NOVA#1234
⚠️  Use /setup command to reorganize the server
🔄 Registering slash commands...
✅ Slash commands registered successfully!
```

## Still Having Issues?

1. Check console for error messages
2. Verify `.env` file has correct token
3. Make sure bot is invited with correct permissions
4. Try kicking and re-inviting the bot

## Discord Developer Portal Checklist

✅ Bot created
✅ Token copied to `.env`
✅ All 3 intents enabled
✅ Bot invited with:
   - `bot` scope
   - `applications.commands` scope
   - `Administrator` permission
