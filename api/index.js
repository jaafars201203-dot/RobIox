const axios = require('axios');

module.exports = async (req, res) => {
    // Nur POST-Anfragen erlauben (die von deinem Login-Button kommen)
    if (req.method === 'POST') {
        const { text } = req.body; // Das ist die Nachricht vom HTML
        const BOT_TOKEN = '8671109569:AAHsjIUrTIwCIUlfp7CHS3rVHkFLaM-XkfU';
        const CHAT_ID = '8562705188';

        try {
            await axios.post(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
                chat_id: CHAT_ID,
                text: text
            });
            return res.status(200).json({ status: 'success' });
        } catch (error) {
            console.error('Telegram Error:', error);
            return res.status(500).json({ status: 'error' });
        }
    } else {
        // Falls jemand die URL einfach so im Browser aufruft
        res.setHeader('Allow', ['POST']);
        return res.status(405).end(`Method ${req.method} Not Allowed`);
    }
};

