import type { NextApiRequest, NextApiResponse } from 'next';

type Data = {
  result?: string;
  error?: string;
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { gender, age, symptoms, apiChoice } = req.body;

  if (!gender || !age || !symptoms) {
    return res.status(400).json({ error: 'Gender, age, and symptoms are required' });
  }

  const prompt = `You are a friendly medical assistant. Briefly explain 5 possible conditions, their causes, and suggested next steps for a ${age}-year-old ${gender} experiencing the following symptoms: ${symptoms}. Keep the answer concise and easy to read.`;

  try {
    if (apiChoice === 'openrouter') {
      const result = await callOpenRouter(prompt);
      return res.status(200).json({ result });
    } else {
      const result = await callGemini(prompt);
      return res.status(200).json({ result });
    }
  } catch (error: any) {
    console.error('API Error:', error);
    return res.status(500).json({
      error: 'Failed to fetch medical information. Please try again later.',
      result: error.message // Include for debugging as requested
    });
  }
}

async function callGemini(prompt: string) {
  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL || 'gemini-1.0-pro';
  const baseUrl = process.env.GEMINI_API_URL || 'https://generativelanguage.googleapis.com/v1beta2/models';

  const url = `${baseUrl}/${model}:generateContent?key=${apiKey}`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contents: [{
        parts: [{
          text: prompt
        }]
      }]
    }),
  });

  const contentType = response.headers.get('content-type');
  if (!contentType || !contentType.includes('application/json')) {
    const text = await response.text();
    throw new Error(`Unexpected non-JSON response from Gemini: ${text.slice(0, 100)}`);
  }

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error?.message || 'Gemini API error');
  }

  try {
    return data.candidates[0].content.parts[0].text;
  } catch (e) {
    console.error('Error parsing Gemini response:', data);
    throw new Error('Safe JSON parsing failed for Gemini response');
  }
}

async function callOpenRouter(prompt: string) {
  const apiKey = process.env.OPENROUTER_API_KEY;
  const model = process.env.OPENROUTER_MODEL || 'mistralai/mistral-7b-instruct:free';
  const url = 'https://openrouter.ai/api/v1/chat/completions';

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: model,
      messages: [
        { role: 'user', content: prompt }
      ],
    }),
  });

  const contentType = response.headers.get('content-type');
  if (!contentType || !contentType.includes('application/json')) {
    const text = await response.text();
    throw new Error(`Unexpected non-JSON response from OpenRouter: ${text.slice(0, 100)}`);
  }

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error?.message || 'OpenRouter API error');
  }

  try {
    return data.choices[0].message.content;
  } catch (e) {
    console.error('Error parsing OpenRouter response:', data);
    throw new Error('Safe JSON parsing failed for OpenRouter response');
  }
}
