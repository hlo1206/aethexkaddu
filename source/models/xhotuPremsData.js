/*
 * Copyright (C) 2025 Ritik Jindal (ritikjindal)
 * Licensed under the Aethex Bot License
 * Unauthorized use, distribution, or modification is strictly prohibited.
 * Legal actions, including DMCA takedowns and financial penalties, may apply.
 */
const { Schema, model } = require("mongoose");

const xhotuPermsData = new Schema({
    id: { type: String, required: true },
    xhotu: { type: Boolean, default: false },
});

module.exports = model("xhotuPermsData", xhotuPermsData);



