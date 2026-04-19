const Command = require("../../abstract/command");

module.exports = class Ai extends Command {
  constructor(...args) {
    super(...args, {
      name: "ai",
      aliases: ["ask", "chat", "gemini"],
      description: "Ask Aethex AI anything — powered by Google Gemini.",
      category: "Utilities",
      usage: ["ai <question>"],
      cooldown: 5,
      botPerms: ["EmbedLinks", "ViewChannel", "SendMessages"],
      userPerms: ["ViewChannel", "SendMessages"],
      guildOnly: false,
      options: [
        {
          name: "prompt",
          description: "What do you want to ask Aethex AI?",
          type: 3,
          required: true,
        },
      ],
    });
  }

  async run({ message, args }) {
    if (!args.length) {
      return message?.channel.send({
        content: `${this.client.config.Client.emoji.cross} Please provide a question. Usage: \`${this.client.config.Client.Prefix}ai <your question>\``,
      });
    }

    const apiKey = this.client.config.Client.GeminiApiKey;
    if (!apiKey) {
      return message?.channel.send({
        content: `${this.client.config.Client.emoji.cross} AI is not configured. Please set the \`GEMINI_API_KEY\` environment variable.`,
      });
    }

    const prompt = args.join(" ");
    const thinking = await message?.channel.send(
      `${this.client.config.Client.emoji.loading} **Thinking...**`
    );

    const result = await this.client.AiManager.chat(
      prompt,
      "You are Aethex, a helpful and friendly Discord bot assistant. Keep responses concise and under 1800 characters. Use Discord markdown formatting where appropriate."
    );

    if (result.status === "error") {
      return thinking?.edit(`${this.client.config.Client.emoji.cross} AI error: ${result.content}`);
    }

    const embed = this.client.util
      .embed()
      .setTitle(`${this.client.config.Client.emoji.developerEmoji} Aethex AI`)
      .setDescription(result.content.slice(0, 4096))
      .setColor(this.client.config.Client.PrimaryColor)
      .setFooter({
        text: `Powered by Google Gemini • Asked by ${message.author.username}`,
        iconURL: message.author.displayAvatarURL(),
      });

    await thinking?.edit({ content: "", embeds: [embed] });
  }

  async exec({ interaction }) {
    const apiKey = this.client.config.Client.GeminiApiKey;
    if (!apiKey) {
      return interaction.reply({
        content: `${this.client.config.Client.emoji.cross} AI is not configured. Please set the \`GEMINI_API_KEY\` environment variable.`,
        ephemeral: true,
      });
    }

    const prompt = interaction.options.getString("prompt");
    await interaction.deferReply();

    const result = await this.client.AiManager.chat(
      prompt,
      "You are Aethex, a helpful and friendly Discord bot assistant. Keep responses concise and under 1800 characters. Use Discord markdown formatting where appropriate."
    );

    if (result.status === "error") {
      return interaction.editReply(`${this.client.config.Client.emoji.cross} AI error: ${result.content}`);
    }

    const embed = this.client.util
      .embed()
      .setTitle(`${this.client.config.Client.emoji.developerEmoji} Aethex AI`)
      .setDescription(result.content.slice(0, 4096))
      .setColor(this.client.config.Client.PrimaryColor)
      .setFooter({
        text: `Powered by Google Gemini • Asked by ${interaction.user.username}`,
        iconURL: interaction.user.displayAvatarURL(),
      });

    await interaction.editReply({ embeds: [embed] });
  }
};
