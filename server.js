const express = require("express");


require("dotenv").config

const PORT = process.PORT || 3000;
const app = express();
app.use(express.static("public"));

app.get("/new-quote", async (req, res) => {
    try {
        console.log("Fetching a new quote...");
        const response = await fetch("https://zenquotes.io/api/random");
        
        if (!response.ok) {
            console.error("Could not fetch API.");
            return res.status(404).json({ message: "API not found because of Free API limitations" });
        }

        const quoteData = await response.json();
        console.log("Fetched new quote.");
        return res.json({ quote: quoteData[0].q, author: quoteData[0].a });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: err.message });
    }
});


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
})