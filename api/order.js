export default async function handler(req, res) {
    // Set CORS headers for local development testing
    res.setHeader('Access-Control-Allow-Credentials', true);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
    res.setHeader(
        'Access-Control-Allow-Headers',
        'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
    );

    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const { fullname, phone, address, comboText, paymentText, finalTotal } = req.body;

        const botToken = '8801732307:AAGNT1MywSKQx68x9SlxEnjcGGoeNpEHco0';
        const chatId = '7467518584';

        // Format message for Telegram
        const message = `🔔 *CÓ ĐƠN HÀNG MỚI!*\n\n` +
                        `👤 *Họ tên:* ${fullname}\n` +
                        `📞 *Số điện thoại:* ${phone}\n` +
                        `📍 *Địa chỉ:* ${address}\n` +
                        `📦 *Gói mua:* ${comboText}\n` +
                        `💳 *Phương thức:* ${paymentText}\n` +
                        `💰 *Tổng tiền:* ${finalTotal}`;

        const url = `https://api.telegram.org/bot${botToken}/sendMessage`;
        
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                chat_id: chatId,
                text: message,
                parse_mode: 'Markdown'
            })
        });

        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.description || 'Failed to send Telegram message');
        }

        return res.status(200).json({ success: true, message: 'Order notification sent successfully!' });
    } catch (error) {
        console.error('Error sending order to Telegram:', error);
        return res.status(500).json({ success: false, error: error.message });
    }
}
