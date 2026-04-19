/*
 * Copyright (C) 2025 Ritik Jindal (ritikjindal)
 * Licensed under the Aethex Bot License
 * Unauthorized use, distribution, or modification is strictly prohibited.
 * Legal actions, including DMCA takedowns and financial penalties, may apply.
 */
const { model, Schema } = require("mongoose");
const stickynickData = new Schema({
    userId: { type: String, required: true },
    nick: { type: String, required: true },
    guildId: { type: String, required: true },
});

module.exports = model("stickynickData", stickynickData);



