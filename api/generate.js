// api/generate.js
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.KEY;

  if (!apiKey) {
    return res.status(500).json({ error: 'OpenRouter API key is missing' });
  }

  const { messages, model } = req.body;

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'Messages array is required' });
  }

  const preInstructions = 'Your name is Arroww. You are built by a developer named Dhritiman. You give human like responses and be gentle to everyone. You keep your responses short enough';

  // Prepend instructions to the first user message for compatibility with all free models
  const formattedMessages = messages.map((msg, index) => {
    if (index === 0 && msg.role === 'user') {
      return {
        role: 'user',
        content: `Instructions: ${preInstructions}\n\nUser: ${msg.content}`
      };
    }
    return msg;
  });

  try {
    // Full endpoint URL restored here
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': req.headers.origin || 'https://vercel.app',
        'X-OpenRouter-Title': 'My Vercel App',
      },
      body: JSON.stringify({
        model: model || 'openrouter/free',
        messages: formattedMessages,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({ error: data });
    }

    const reply = data.choices?.[0]?.message?.content || '';
    return res.status(200).json({ reply, fullData: data });

  } catch (error) {
    return res.status(500).json({ error: `Failed to connect to OpenRouter: ${error.message}` });
  }
}
