require("dotenv").config()
const {Client, GatewayIntentBits} = require('discord.js')
const { GoogleGenAI} = require("@google/genai")

const client = new Client({
    intents:[
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
        
})

const ai = new GoogleGenAI({
    apiKey : process.env.GOOGLE_API_KEY
})

async function generateContent(prompt){
    const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });
   return response.text;
}

 client.once("clientReady", () => {
    console.log("bot is ready")
})

client.on("messageCreate", async (message) =>{
  const isBot = message.author.bot

  if(isBot) return;
const content = await generateContent(message.content)
if(content){
   await message.reply(content)
}

})

client.login(process.env.DISCORD_BOT_TOKEN)