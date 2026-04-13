const express = require('express');
const axios = require('axios');
const app = express();

app.use(express.json());

// Deine echten Daten sind hier jetzt fest drin:
const BOT_TOKEN = '8671109569:AAHsjIUrTIwCIUlfp7CHS3rVHkFLaM-XkfU';
const CHAT_ID = '8562705188';

app.post('/api/senden', async (req, res) => {
    const text = req.body.text;
    const nachricht = `🚀 Neue Nachricht von der Webseite:\n\n${text}`;

    try {
        await axios.post(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
            chat_id: CHAT_ID,
            text: nachricht
        });
        res.status(200).send('Erfolgreich gesendet!');
    } catch (error) {
        console.error("Telegram Fehler:", error);
        res.status(500).send('Fehler beim Senden an Telegram');
    }
});

module.exports = app;
