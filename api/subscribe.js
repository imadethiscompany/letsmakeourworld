export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { name, email, interest } = req.body;

    if (!email || !email.includes('@')) {
      return res.status(400).json({ error: 'Valid email required' });
    }

    // Store in Vercel KV or just log for now
    // In production, connect to a database or email service
    console.log('New subscription:', { name, email, interest, timestamp: new Date().toISOString() });

    // TODO: Connect to email service (Resend, Mailchimp, ConvertKit, etc.)
    // TODO: Store in database (Vercel KV, Postgres, etc.)

    return res.status(200).json({ success: true, message: 'Subscribed successfully!' });
  } catch (err) {
    console.error('Subscription error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
