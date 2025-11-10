require('dotenv').config();
const { Client, GatewayIntentBits, PermissionFlagsBits, ChannelType, REST, Routes, SlashCommandBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers
    ]
});

// Configuration for NOVA Roblox Border Game
const SERVER_CONFIG = {
    roles: [
        // Staff Roles
        { name: '👑 Owner', color: '#E67E22', permissions: ['Administrator'] },
        { name: '⚔️ High Command', color: '#E74C3C', permissions: ['ManageGuild', 'ManageRoles', 'ManageChannels', 'KickMembers', 'BanMembers'] },
        { name: '🎖️ Officer', color: '#3498DB', permissions: ['ManageMessages', 'KickMembers'] },
        { name: 'Nova Staff', color: '#57349B', permissions: ['ManageMessages', 'KickMembers'] },
        
        // Game Faction Roles
        { name: 'Royal Guards', color: '#F1C40F', permissions: [] },
        { name: 'Overwatch', color: '#2ECC71', permissions: [] },
        { name: 'Nova', color: '#E91E63', permissions: [] },
        { name: 'Insurgent', color: '#95A5A6', permissions: [] },
        { name: 'Wastelander', color: '#7F8C8D', permissions: [] },
        { name: 'Prisoner', color: '#607D8B', permissions: [] },

        // Utility Roles
        { name: '✅ Verified', color: '#2ECC71', permissions: [] },
        { name: '❌ Unverified', color: '#99AAB5', permissions: [] },
        { name: '🤖 Bots', color: '#1ABC9C', permissions: [] }
    ],
    categories: [
        {
            name: '📋 INFORMATION',
            channels: [
                { name: '📜-rules', type: ChannelType.GuildText },
                { name: '📢-announcements', type: ChannelType.GuildText },
                { name: '🎉-events', type: ChannelType.GuildText }
            ]
        },
        {
            name: '✅ VERIFICATION',
            channels: [
                { name: '🔐-verify', type: ChannelType.GuildText }
            ]
        },
        {
            name: '💬 GENERAL',
            channels: [
                { name: '💬-general-chat', type: ChannelType.GuildText },
                { name: '🎮-roblox-chat', type: ChannelType.GuildText },
                { name: '🤖-bot-commands', type: ChannelType.GuildText },
                { name: '🔊-general-voice', type: ChannelType.GuildVoice }
            ]
        },
        {
            name: '🎖️ MILITARY',
            channels: [
                { name: '⚔️-operations', type: ChannelType.GuildText },
                { name: '🛡️-border-patrol', type: ChannelType.GuildText },
                { name: '📊-mission-reports', type: ChannelType.GuildText },
                { name: '🎤-operations-voice', type: ChannelType.GuildVoice }
            ]
        },
        {
            name: '🎫 SUPPORT',
            channels: [
                { name: '🎫-create-ticket', type: ChannelType.GuildText },
                { name: '📝-ticket-logs', type: ChannelType.GuildText }
            ]
        },
        {
            name: '👥 STAFF',
            channels: [
                { name: '🔒-staff-chat', type: ChannelType.GuildText },
                { name: '📋-staff-announcements', type: ChannelType.GuildText },
                { name: '🔊-staff-voice', type: ChannelType.GuildVoice }
            ]
        }
    ]
};

const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);

async function deployCommands(guildId) {
    const commands = [
        new SlashCommandBuilder()
            .setName('setup')
            .setDescription('Reorganize server with NOVA structure (deletes all channels/roles)')
            .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
        new SlashCommandBuilder()
            .setName('ticket')
            .setDescription('Create a support ticket'),
        new SlashCommandBuilder()
            .setName('close')
            .setDescription('Close the current ticket')
    ].map(command => command.toJSON());

    try {
        console.log(`🔄 Registering slash commands for guild: ${guildId}`);
        await rest.put(
            Routes.applicationGuildCommands(client.user.id, guildId),
            { body: commands },
        );
        console.log(`✅ Successfully registered commands for guild: ${guildId}`);
    } catch (error) {
        console.error(`❌ Failed to register commands for guild ${guildId}:`, error);
    }
}

client.once('clientReady', async (readyClient) => {
    console.log(`✅ NOVA Bot is online as ${readyClient.user.tag}`);
    
    // Fetch all guilds and register commands for each one
    const guilds = await readyClient.guilds.fetch();
    if (guilds.size === 0) {
        console.warn('⚠️ Bot is not in any servers! Invite it to a server to register commands.');
        return;
    }

    console.log(`Found ${guilds.size} server(s). Starting command registration...`);
    for (const [guildId, oauth2guild] of guilds) {
        await deployCommands(guildId);
    }
    console.log('✅ All commands registered.');
});

// Register commands automatically when the bot joins a new server
client.on('guildCreate', async (guild) => {
    console.log(`Joined a new server: ${guild.name} (${guild.id})`);
    await deployCommands(guild.id);
});

// Assign 'Unverified' role to new members
client.on('guildMemberAdd', async member => {
    console.log(`New member joined: ${member.user.tag}`);
    try {
        const unverifiedRole = member.guild.roles.cache.find(role => role.name === '❌ Unverified');
        if (unverifiedRole) {
            await member.roles.add(unverifiedRole);
            console.log(`Assigned 'Unverified' role to ${member.user.tag}`);
        } else {
            console.warn("Could not find the 'Unverified' role to assign.");
        }
    } catch (error) {
        console.error(`Failed to assign 'Unverified' role to ${member.user.tag}:`, error);
    }
});

// Slash command handler
client.on('interactionCreate', async (interaction) => {
    if (interaction.isButton()) {
        if (interaction.customId === 'verify_button') {
            await interaction.deferReply({ ephemeral: true });
            const member = interaction.member;
            const guild = interaction.guild;

            try {
                const verifiedRole = guild.roles.cache.find(role => role.name === '✅ Verified');
                const unverifiedRole = guild.roles.cache.find(role => role.name === '❌ Unverified');

                if (!verifiedRole || !unverifiedRole) {
                    return interaction.editReply('❌ Verification roles are not set up correctly. Please contact an admin.');
                }

                // Check if member is already verified
                if (member.roles.cache.has(verifiedRole.id)) {
                    return interaction.editReply('👍 You are already verified!');
                }

                // Add Verified role and remove Unverified role
                await member.roles.add(verifiedRole);
                await member.roles.remove(unverifiedRole);

                console.log(`✅ Verified ${member.user.tag}`);
                await interaction.editReply('✅ You have been successfully verified! You now have access to the server.');

            } catch (error) {
                console.error('Verification error:', error);
                await interaction.editReply('❌ An error occurred during verification. Please try again or contact an admin.');
            }
        }
        return;
    }

    if (!interaction.isChatInputCommand()) return;

    if (interaction.commandName === 'setup') {
        // Check if command is used in a guild
        if (!interaction.guild || !interaction.guildId) {
            return interaction.reply({ 
                content: '❌ This command can only be used in a server!', 
                flags: 64 // Ephemeral flag
            });
        }

        // Check if user has admin permissions
        if (!interaction.memberPermissions.has(PermissionFlagsBits.Administrator)) {
            return interaction.reply({ 
                content: '❌ You need Administrator permissions to use this command!', 
                flags: 64 // Ephemeral flag
            });
        }

        await interaction.deferReply();
        
        try {
            // Fetch fresh guild data
            const guild = await client.guilds.fetch(interaction.guildId);

            // --- PERMISSION CHECK ---
            const botMember = await guild.members.fetch(client.user.id);
            if (!botMember.permissions.has(PermissionFlagsBits.Administrator)) {
                return interaction.editReply('❌ **Permission Error!**\nI need `Administrator` permissions to run the setup. Please re-invite me with the correct permissions, or go to `Server Settings` > `Roles` and grant my role Administrator rights. Also, make sure my role is at the top of the list!');
            }

            await guild.channels.fetch();
            await guild.roles.fetch();
            
            console.log(`🔄 Starting setup for guild: ${guild.name} (${guild.id})`);
            console.log(`📊 Found ${guild.channels.cache.size} channels and ${guild.roles.cache.size} roles`);
            
            await interaction.editReply('🗑️ **Step 1/3:** Deleting all existing roles...');
            
            // Step 1: Delete ALL roles (except @everyone and managed bot roles)
            const roles = Array.from(guild.roles.cache.values());
            for (const role of roles) {
                if (role.name !== '@everyone' && !role.managed) {
                    try {
                        await role.delete();
                        console.log(`✅ Deleted role: ${role.name}`);
                        await new Promise(resolve => setTimeout(resolve, 300)); // Rate limit protection
                    } catch (error) {
                        console.error(`❌ Failed to delete role ${role.name}:`, error.message);
                    }
                }
            }
            console.log('✅ Roles deleted.');

            // Wait for Discord to process deletions
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            await interaction.editReply('🎨 **Step 2/3:** Creating new roles...');
            
            // Step 3: Create new roles
            const createdRoles = {};
            for (const roleConfig of SERVER_CONFIG.roles) {
                try {
                    const permissions = roleConfig.permissions.map(perm => PermissionFlagsBits[perm]);
                    const role = await guild.roles.create({
                        name: roleConfig.name,
                        color: roleConfig.color, // The property is indeed 'color'
                        permissions: permissions,
                        hoist: true,
                        mentionable: true
                    });
                    createdRoles[roleConfig.name] = role;
                    console.log(`✅ Created role: ${roleConfig.name}`);
                    await new Promise(resolve => setTimeout(resolve, 300));
                } catch (error) {
                    console.error(`❌ Failed to create role ${roleConfig.name}:`, error.message);
                }
            }

            await interaction.editReply('📁 **Step 3/3:** Updating and creating channels...');
            
            // Step 4: Create categories and channels
            for (const categoryConfig of SERVER_CONFIG.categories) {
                try {
                    // Create category
                    const isPublicCategory = categoryConfig.name.includes('INFORMATION') || categoryConfig.name.includes('VERIFICATION');
                    const verifiedRole = guild.roles.cache.find(r => r.name === '✅ Verified');
                    const staffRoles = guild.roles.cache.filter(r => r.name.includes('Owner') || r.name.includes('High Command') || r.name.includes('Officer'));

                    const permissionOverwrites = [
                        {
                            id: guild.id, // @everyone
                            deny: [PermissionFlagsBits.ViewChannel],
                        },
                        {
                            id: verifiedRole.id,
                            allow: [PermissionFlagsBits.ViewChannel],
                        },
                    ];

                    // Add staff roles to permissions
                    staffRoles.forEach(role => {
                        permissionOverwrites.push({
                            id: role.id,
                            allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.ManageChannels, PermissionFlagsBits.ManageMessages]
                        });
                    });

                    const categoryOptions = {
                        name: categoryConfig.name,
                        type: ChannelType.GuildCategory,
                    };

                    if (!isPublicCategory) {
                        categoryOptions.permissionOverwrites = permissionOverwrites;
                    }

                    let category = guild.channels.cache.find(c => c.name.toLowerCase() === categoryOptions.name.toLowerCase() && c.type === ChannelType.GuildCategory);
                    if (category) {
                        console.log(`Found existing category: ${category.name}`);
                        await category.edit(categoryOptions);
                    } else {
                        console.log(`Creating new category: ${categoryOptions.name}`);
                        category = await guild.channels.create(categoryOptions);
                    }
                    console.log(`✅ Created category: ${categoryConfig.name}`);
                    await new Promise(resolve => setTimeout(resolve, 300));

                    // Create channels in this category
                    for (const channelConfig of categoryConfig.channels) {
                        try {
                            const channelOptions = {
                                name: channelConfig.name,
                                type: channelConfig.type,
                                parent: category.id
                            };

                            // Set permissions for specific channels
                            if (channelConfig.name.includes('verify')) {
                                channelOptions.permissionOverwrites = [
                                    {
                                        id: guild.id,
                                        allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.ReadMessageHistory],
                                        deny: [PermissionFlagsBits.SendMessages]
                                    }
                                ];
                            } else if (channelConfig.name.includes('staff') || channelConfig.name.includes('ticket-logs')) {
                                channelOptions.permissionOverwrites = [
                                    {
                                        id: guild.id,
                                        deny: [PermissionFlagsBits.ViewChannel]
                                    }
                                ];
                            } else if (channelConfig.name.includes('announcements')) {
                                channelOptions.permissionOverwrites = [
                                    {
                                        id: guild.id,
                                        allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.ReadMessageHistory],
                                        deny: [PermissionFlagsBits.SendMessages]
                                    }
                                ];
                            }

                            let channel = guild.channels.cache.find(c => c.name.toLowerCase() === channelOptions.name.toLowerCase() && c.parentId === category.id);
                            if (channel) {
                                console.log(`Found existing channel: ${channel.name}`);
                                await channel.edit(channelOptions);
                            } else {
                                console.log(`Creating new channel: ${channelOptions.name}`);
                                channel = await guild.channels.create(channelOptions);
                            }
                            console.log(`✅ Created channel: ${channelConfig.name}`);
                            await new Promise(resolve => setTimeout(resolve, 300));

                            // Send welcome messages to specific channels
                            if (channelConfig.name.includes('rules')) {
                                await channel.send({
                                    content: `# 📜 NOVA ROBLOX GROUP RULES\n\n` +
                                        `**1.** Respect all members\n` +
                                        `**2.** No spamming or advertising\n` +
                                        `**3.** Follow Discord TOS\n` +
                                        `**4.** Listen to staff members\n` +
                                        `**5.** No exploiting or cheating in-game\n` +
                                        `**6.** Stay active and participate in operations\n\n` +
                                        `*Breaking these rules will result in warnings, kicks, or bans.*`
                                });
                            } else if (channelConfig.name.includes('verify')) {
                                const verifyButton = new ButtonBuilder()
                                    .setCustomId('verify_button')
                                    .setLabel('✅ Verify Me')
                                    .setStyle(ButtonStyle.Success);

                                const row = new ActionRowBuilder().addComponents(verifyButton);

                                await channel.send({
                                    content: `# 🔐 VERIFICATION\n\n` +
                                        `Welcome to the NOVA server!\n\n` +
                                        `To gain access to the rest of the channels, you must verify that you have read the rules.\n\n` +
                                        `Click the **Verify Me** button below to get started!\n`,
                                    components: [row]
                                });
                            } else if (channelConfig.name.includes('create-ticket')) {
                                await channel.send({
                                    content: `# 🎫 SUPPORT TICKETS\n\n` +
                                        `Need help? Create a ticket!\n\n` +
                                        `**Reasons to create a ticket:**\n` +
                                        `• Report a player\n` +
                                        `• Appeal a ban\n` +
                                        `• Request a rank change\n` +
                                        `• Ask questions to staff\n\n` +
                                        `*Use \`/ticket\` to create a new ticket*`
                                });
                            }
                        } catch (error) {
                            console.error(`❌ Failed to create channel ${channelConfig.name}:`, error.message);
                        }
                    }
                } catch (error) {
                    console.error(`❌ Failed to create category ${categoryConfig.name}:`, error.message);
                }
            }

            console.log('✅ Server setup complete!');
            
            // Find the general chat to send completion message
            const generalChannel = guild.channels.cache.find(ch => ch.name.includes('general-chat'));
            if (generalChannel) {
                await generalChannel.send({
                    content: `# ✅ NOVA SERVER SETUP COMPLETE!\n\n` +
                        `The server has been reorganized with:\n` +
                        `• **${SERVER_CONFIG.roles.length}** new roles\n` +
                        `• **${SERVER_CONFIG.categories.length}** categories\n` +
                        `• Multiple channels for different purposes\n\n` +
                        `**Welcome to NOVA - Roblox Border Game!** 🎮\n\n` +
                        `Use \`/ticket\` to create support tickets!`
                });
            }

        } catch (error) {
            console.error('❌ Setup error:', error);
            console.error('Error details:', error.message);
            console.error('Stack trace:', error.stack);
            
            const errorMessage = `❌ An error occurred during setup:\n\`\`\`${error.message}\`\`\`\n\nMake sure the bot has Administrator permissions and its role is at the top of the role list.`;
            await interaction.editReply(errorMessage).catch(() => {});
        }
    }

    // Ticket command
    if (interaction.commandName === 'ticket') {
        if (!interaction.guild) {
            return interaction.reply({ 
                content: '❌ This command can only be used in a server!', 
                flags: 64 
            });
        }

        try {
            const guild = interaction.guild;
            const member = interaction.member;

            // Find support category
            const supportCategory = guild.channels.cache.find(
                ch => ch.type === ChannelType.GuildCategory && ch.name.includes('SUPPORT')
            );

            // Create a private ticket channel
            const ticketChannel = await guild.channels.create({
                name: `ticket-${member.user.username}`,
                type: ChannelType.GuildText,
                parent: supportCategory?.id,
                permissionOverwrites: [
                    {
                        id: guild.id,
                        deny: [PermissionFlagsBits.ViewChannel]
                    },
                    {
                        id: member.id,
                        allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.ReadMessageHistory]
                    }
                ]
            });

            await ticketChannel.send({
                content: `# 🎫 Support Ticket\n\n` +
                    `**Created by:** ${member.user.tag}\n` +
                    `**Time:** ${new Date().toLocaleString()}\n\n` +
                    `Please describe your issue. A staff member will assist you shortly.\n\n` +
                    `*Use \`/close\` to close this ticket*`
            });

            await interaction.reply({ content: `✅ Ticket created! Check ${ticketChannel}`, flags: 64 });
        } catch (error) {
            console.error('❌ Ticket creation error:', error);
            await interaction.reply({ content: '❌ Failed to create ticket.', flags: 64 }).catch(() => {});
        }
    }

    // Close ticket command
    if (interaction.commandName === 'close') {
        if (!interaction.guild) {
            return interaction.reply({ 
                content: '❌ This command can only be used in a server!', 
                flags: 64 
            });
        }

        if (!interaction.channel.name.startsWith('ticket-')) {
            return interaction.reply({ 
                content: '❌ This command can only be used in ticket channels!', 
                flags: 64 
            });
        }

        try {
            await interaction.reply('🔒 Closing ticket in 5 seconds...');
            setTimeout(async () => {
                await interaction.channel.delete();
            }, 5000);
        } catch (error) {
            console.error('❌ Ticket close error:', error);
        }
    }
});

// Login
client.login(process.env.DISCORD_TOKEN);
