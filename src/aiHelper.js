import axios from 'axios';

const apiKey = process.env.REACT_APP_OPENAI_API_KEY;

const improveTextWithAI = async (inputText) => {
  try {
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: 'You are a resume expert. Improve the tone and clarity of the following resume summary:' },
          { role: 'user', content: inputText }
        ],
        max_tokens: 150,
        temperature: 0.7
      },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`
        }
      }
    );

    return response.data.choices[0].message.content.trim();
  } catch (error) {
    console.error('OpenAI API error:', error.message);
    return 'AI failed to improve summary.';
  }
};

export default improveTextWithAI;
