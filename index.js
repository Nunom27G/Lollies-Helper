const http = require('http');
const { Client, GatewayIntentBits, ActivityType } = require('discord.js');

const SITE_NAME = 'honeylollie.' + 'straw.page';

http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Lollies Helper status is active!');
}).listen(process.env.PORT || 3000);

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
  presence: {
    status: 'online',
    activities: [{
      name: SITE_NAME,
      type: ActivityType.Watching
    }]
  }
});

client.once('clientReady', () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.login(process.env.DISCORD_TOKEN);
