export async function GET() {
  try {
    const channelId = "1469366025748349018";

    const res = await fetch(
      `https://discord.com/api/v10/channels/${channelId}/messages?limit=10`,
      {
        headers: {
          Authorization: `Bot ${process.env.DISCORD_BOT_TOKEN}`
        }
      }
    );

    if (!res.ok) {
      console.error("Discord API Error:", await res.text());
      return Response.json([]);
    }

    const data = await res.json();

    if (!Array.isArray(data)) {
      return Response.json([]);
    }

    const formatted = data.map(msg => ({
  content: msg.content,
  date: msg.timestamp,
  author: msg.author.username,
  avatar: `https://cdn.discordapp.com/avatars/${msg.author.id}/${msg.author.avatar}.png`
}));


    return Response.json(formatted);

  } catch (err) {
    console.error("News API Error:", err);
    return Response.json([]);
  }
}
