/*
 * Copyright (C) 2025 Ritik Jindal (ritikjindal)
 * Licensed under the Aethex Bot License
 * Unauthorized use, distribution, or modification is strictly prohibited.
 * Legal actions, including DMCA takedowns and financial penalties, may apply.
 */
const { model, Schema } = require("mongoose");

const afkData = new Schema({
    id: { type: String, required: true },
    reason: { type: String, required: true, default: "No reason provided" },
    time: { type: Number, required: true, default: Date.now() },
});


module.exports = model("afkData", afkData);



