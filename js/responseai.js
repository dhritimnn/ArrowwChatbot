// responseai.js
export default async function getAIResponse(messages) {
  const response = await fetch('/api/generate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messages: messages,
      model: 'openrouter/free' 
    }),
  });

  const text = await response.text();
  let data;
  
  try {
    data = JSON.parse(text);
  } catch (err) {
    throw new Error(`Server returned invalid JSON: ${text.slice(0, 100)}`);
  }

  if (!response.ok) {
    // Unwrap nested OpenRouter error messages
    const errorMessage = 
      typeof data.error === 'string' ? data.error :
      data.error?.error?.message || 
      data.error?.message || 
      JSON.stringify(data.error) || 
      'Something went wrong';
      
    throw new Error(errorMessage);
  }

  return data.reply;
}
