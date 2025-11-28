const express = require("express");
const app = express();

let aiTools = [
    "Haptik",
    "Yellow.ai",
    "Wysa",
    "Rephrase.ai",
    "Gemini"
];

app.get("/ai-tools", (req, res) => {
    res.json({
        message: "Number of AI tools in India",
        count: aiTools.length,
        tools: aiTools
    });
});

// Use process.env.PORT for cloud deployment
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`API running on port ${PORT}`);
});
