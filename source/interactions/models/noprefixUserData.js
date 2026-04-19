/*
 * Copyright (C) 2025 Ritik Jindal (ritikjindal)
 * Licensed under the Aethex Bot License
 * Unauthorized use, distribution, or modification is strictly prohibited.
 * Legal actions, including DMCA takedowns and financial penalties, may apply.
 */
const { Schema, model } = require("mongoose");

const noprefixUserData = new Schema({
    id: { type: Object, required: true },
    userids: { type: Array, default: [] },
});

module.exports = model("noprefixUserData", noprefixUserData);



