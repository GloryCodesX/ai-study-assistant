// services/ai.service.js
const Anthropic = require('@anthropic-ai/sdk');

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
const MODEL = process.env.AI_MODEL || 'claude-sonnet-5';

// Simple request → full text response (used for summaries)
async function chat({ system, messages, maxTokens = 1024 }) {
  const res = await client.messages.create({
    model: MODEL,
    max_tokens: maxTokens,
    system,
    messages,
  });
  return res.content.filter(b => b.type === 'text').map(b => b.text).join('');
}

// Streaming version (used for the chatbot, so text appears word by word)
function streamChat({ system, messages, maxTokens = 1024 }) {
  return client.messages.stream({ model: MODEL, max_tokens: maxTokens, system, messages });
}
const SYSTEM = 'You are a study assistant. Only use information from the provided document. Do not invent facts.';

async function summarize(text, style = 'a clear summary with key points as bullet points') {
  return chat({
    system: SYSTEM,
    maxTokens: 1500,
    messages: [{
      role: 'user',
      content: `Write ${style} of the document below.\n\n<document>\n${text}\n</document>`,
    }],
  });
}

// For very long documents: summarize chunks, then summarize the summaries
function chunk(text, size = 40000) {
  const parts = [];
  for (let i = 0; i < text.length; i += size) parts.push(text.slice(i, i + size));
  return parts;
}

async function summarizeLong(text) {
  if (text.length <= 120000) return summarize(text);

  const partials = [];
  for (const part of chunk(text)) {   // sequential = safer for rate limits
    partials.push(await summarize(part, 'a detailed summary'));
  }
  return summarize(
    partials.join('\n\n'),
    'one cohesive summary (with key points as bullets) combining these section summaries into a single summary'
  );
}

// add to ai.service.js
async function generateFlashcards(text, count = 15) {
  const res = await client.messages.create({
    model: MODEL,
    max_tokens: 4000,
    system: SYSTEM,
    tools: [{
      name: 'save_flashcards',
      description: 'Save the generated flashcards',
      input_schema: {
      type: 'object',
      properties: {
      title: { type: 'string', description: 'Short title for this deck' },
      cards: {
      type: 'array',
      items: {
      type: 'object',
      properties: {
      question: { type: 'string' },
      answer: { type: 'string' },
         },
      required: ['question', 'answer'],
            },
          },
        },
        required: ['title', 'cards'],
      },
    }],
    tool_choice: { type: 'tool', name: 'save_flashcards' }, // force it
    messages: [{
      role: 'user',
      content: `Create about ${count} flashcards from this document. Questions should test understanding, not just recall of trivia. Keep answers concise.\n\n<document>\n${text}\n</document>`,
    }],
  });

  const block = res.content.find(b => b.type === 'tool_use');
  if (!block) throw new Error('No flashcards returned');
  return block.input; // already a JS object: { title, cards: [...] }
}

module.exports = { client, MODEL, chat, streamChat, summarize, summarizeLong };
