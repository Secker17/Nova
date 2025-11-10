# 🔄 Re-invite Bot med Riktige Permissions

## Problem
Boten ble sannsynligvis invitert uten `applications.commands` scope, som er nødvendig for slash commands.

## Løsning: Re-invite Boten

### Steg 1: Generer Ny Invite URL

1. Gå til [Discord Developer Portal](https://discord.com/developers/applications)
2. Velg din NOVA bot
3. Gå til **OAuth2** → **URL Generator**

### Steg 2: Velg Riktige Scopes

Under **SCOPES**, velg:
- ✅ `bot`
- ✅ `applications.commands` ← **VIKTIG!**

### Steg 3: Velg Permissions

Under **BOT PERMISSIONS**, velg:
- ✅ `Administrator`

(Eller velg alle disse hvis du ikke vil gi Administrator):
- Manage Roles
- Manage Channels
- Kick Members
- Ban Members
- Manage Messages
- Read Messages/View Channels
- Send Messages
- Manage Threads
- Create Public Threads
- Create Private Threads
- Send Messages in Threads
- Embed Links
- Attach Files
- Read Message History
- Mention Everyone
- Use External Emojis
- Add Reactions
- Use Slash Commands

### Steg 4: Kopier URL

Kopier den genererte URL-en nederst på siden.

### Steg 5: Re-invite Bot

1. **IKKE** kick boten fra serveren først
2. Åpne URL-en i nettleseren
3. Velg samme server (NOVA BORDER)
4. Klikk **Authorize**
5. Discord vil oppdatere bot-permissions automatisk

### Steg 6: Restart Bot

```bash
npm start
```

### Steg 7: Test

Skriv `/` i Discord - du skal nå se:
- `/setup`
- `/ticket`
- `/close`

## Alternativ: Manuell Invite URL

Hvis du har bot client ID, bruk denne URL-en:

```
https://discord.com/api/oauth2/authorize?client_id=DIN_BOT_CLIENT_ID&permissions=8&scope=bot%20applications.commands
```

Bytt ut `DIN_BOT_CLIENT_ID` med din bot's Application ID (finn den i Developer Portal → General Information).

## Verifiser at det Fungerer

Når du skriver `/setup` skal du **IKKE** få "This command can only be used in a server!"

Du skal enten:
- Se at kommandoen kjører, eller
- Få en annen feilmelding (som vi kan fikse)
