const axios = require('axios');

export default async (req, res) => {
    if (req.method === 'POST') {
        const { text } = req.body;
        const BOT_TOKEN = '8671109569:AAHsjIUrTIwCIUlfp7CHS3rVHkFLaM-XkfU';
        const CHAT_ID = '8562705188';

        try {
            await axios.post(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
                chat_id: CHAT_ID,
                text: text
            });
            res.status(200).send('Gesendet');
        } catch (error) {
            res.status(500).send('Fehler');
        }
    } else {
        res.status(405).send('Method Not Allowed');
    }
};
