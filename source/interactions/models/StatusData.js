/*
 * Copyright (C) 2025 Ritik Jindal (ritikjindal)
 * Licensed under the Aethex Bot License
 * Unauthorized use, distribution, or modification is strictly prohibited.
 * Legal actions, including DMCA takedowns and financial penalties, may apply.
 */
const { Schema, model } = require("mongoose");

const statusRole = new Schema({
        id: { type: String, default: null },
        enabled: { type: Boolean, default: false },
        role: { type: String, default: null },
        status: { type: String, default: null },
});

module.exports = model("statusRole", statusRole);



