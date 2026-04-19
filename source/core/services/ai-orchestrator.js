const Fetch = require("node-fetch");
const { GoogleGenerativeAI } = require("@google/generative-ai");

module.exports = class AiManager {
  constructor(client) {
    this.client = client;
    this.baseURL = "https://ai.grootbot.pro";
    this.theDevs = "https://devmind.thedevs.org";
    this._gemini = null;
  }

  _getGemini() {
    if (this._gemini) return this._gemini;
    const apiKey = this.client.config.Client.GeminiApiKey;
    if (!apiKey) throw new Error("GEMINI_API_KEY is not set in environment variables.");
    const genAI = new GoogleGenerativeAI(apiKey);
    this._gemini = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    return this._gemini;
  }

  async chat(prompt, systemPrompt = null) {
    try {
      const model = this._getGemini();
      const fullPrompt = systemPrompt
        ? `${systemPrompt}\n\nUser: ${prompt}`
        : prompt;
      const result = await model.generateContent(fullPrompt);
      const response = result.response;
      return { status: "success", content: response.text() };
    } catch (error) {
      return { status: "error", content: error.message };
    }
  }

  async magicAvatar(image, gender) {
    try {
      const url = new URL("/magic", this.baseURL);
      url.searchParams.append("image", image);
      url.searchParams.append("gender", gender);
      const response = await fetch(url);
      const data = await response.json();
      if (data.status === "succeed") {
        const image = await Fetch(data.image);
        const buffer = await image.buffer();
        return { status: "success", data: buffer };
      } else {
        return { status: "error", data: data };
      }
    } catch (error) {
      return { status: "error", data: error.message };
    }
  }

  async swap(baseImage, swapImage, nsfw = false) {
    try {
      const url = new URL("/swap", this.baseURL);
      url.searchParams.append("target_image", baseImage);
      url.searchParams.append("source_image", swapImage);
      url.searchParams.append("nsfw", nsfw);
      const response = await fetch(url);
      const data = await response.json();
      if (data.status === "succeed") {
        const image = await Fetch(data.image);
        const buffer = await image.buffer();
        return { status: "success", data: buffer };
      } else {
        return { status: "error", data: data };
      }
    } catch (error) {
      return { status: "error", data: error.message };
    }
  }

  async imagine(text) {
    try {
      const url = new URL("/imagine", this.theDevs);
      const payload = { q: text, num_outputs: 4 };
      const options = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `theDevs_iloveyou`,
          Accept: "*/*",
          "User-Agent": "Thunder Client (https://www.thunderclient.com)",
        },
        body: JSON.stringify(payload),
      };
      const response = await Fetch(url, options);
      const data = await response.json();
      return data;
    } catch (e) {
      console.error(e);
    }
  }

  async qr(text, urll) {
    try {
      const url = new URL("/qr", this.baseURL);
      url.searchParams.append("q", text);
      url.searchParams.append("url", urll);
      const response = await fetch(url);
      const data = await response.json();
      return { status: "success", data: data[0] };
    } catch (error) {
      return { status: "error", data: error.message };
    }
  }

  async upscale(img) {
    try {
      const url = new URL("/upscale", this.baseURL);
      url.searchParams.append("image", img);
      url.searchParams.append("nsfw", "true");
      const response = await fetch(url);
      const data = await response.json();
      const image = await Fetch(data);
      const buffer = await image.buffer();
      return { status: "success", data: buffer };
    } catch (error) {
      return { status: "error", data: error.message };
    }
  }

  async bard(text) {
    return this.chat(text, "You are Aethex, a helpful and friendly Discord bot assistant. Answer clearly and concisely.");
  }

  async bardExplain(image, text = null) {
    try {
      const url = new URL("/define", this.baseURL);
      url.searchParams.append("image", image);
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
      const data = await response.json();
      return data.content;
    } catch (error) {
      return { status: "error", message: error.message };
    }
  }

  async mascot(text) {
    try {
      const url = new URL("/mascot", this.baseURL);
      let oka = { q: text, num_outputs: 4 };
      const response = await fetch(url, {
        method: "POST",
        body: JSON.stringify(oka),
        headers: { "Content-Type": "application/json" },
      });
      const data = await response.json();
      return data;
    } catch (error) {
      return { status: "error", data: error.message };
    }
  }
};
