'use strict';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_MODEL = 'gemini-2.5-flash';
const TIMEOUT_MS = 45000;

function extractJSONFromText(text) {
  if (!text || typeof text !== 'string') return null;
  const trimmed = text.trim();
  const codeBlock = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/);
  const raw = codeBlock ? codeBlock[1].trim() : trimmed;
  const start = raw.indexOf('{');
  const end = raw.lastIndexOf('}');
  if (start === -1 || end === -1 || end <= start) return null;
  try {
    return JSON.parse(raw.slice(start, end + 1));
  } catch {
    return null;
  }
}

async function callGemini(prompt) {
  if (!GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY is not configured');
  }
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.2 }
      }),
      signal: controller.signal
    });
    clearTimeout(timeoutId);
    if (!res.ok) {
      const errBody = await res.text();
      throw new Error(`Gemini API ${res.status}: ${errBody}`);
    }
    const data = await res.json();
    if (data.error) {
      throw new Error(data.error.message || 'Gemini API error');
    }
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) throw new Error('No response text from Gemini');
    return text;
  } catch (e) {
    clearTimeout(timeoutId);
    if (e.name === 'AbortError') throw new Error('Gemini request timeout');
    throw e;
  }
}

async function quotationParse(input) {
  const doc = input.document_text ? `\nAdditional text from uploaded document:\n${input.document_text}\n` : '';
  const prompt = `You are a procurement assistant. Given the following vendor quotation submission details, extract structured data in valid JSON only (no markdown, no code block).

Submission details:
- Vendor: ${input.vendor_name}
- Price: ${Number(input.price_quote).toFixed(2)} ${input.currency || 'SGD'}
- Delivery timeline: ${input.delivery_timeline || ''}
- Payment terms: ${input.payment_terms || ''}
- Comments: ${input.comments || ''}
${doc}
Return a single JSON object with exactly these keys (use empty array/string if not found):
- price_breakdown: array of { description, quantity, unit_price, total, currency }
- delivery_timeline: string
- payment_terms: string
- warranty_support: string
- technical_specs: object or string
- vendor_credibility: array of strings
- total_amount: number
- currency: string
- extracted_vendor_name: string

Output only the JSON object, no other text.`;
  const text = await callGemini(prompt);
  const parsed = extractJSONFromText(text);
  return { parsed_data: parsed || {} };
}

async function quotationScore(input) {
  const parsedStr = input.parsed_data
    ? (typeof input.parsed_data === 'string' ? input.parsed_data : JSON.stringify(input.parsed_data))
    : '{}';
  const prompt = `You are a procurement analyst. Score this vendor quotation and return valid JSON only (no markdown, no code block).

Quotation:
- Vendor: ${input.vendor_name}
- Price: ${Number(input.price_quote).toFixed(2)} ${input.currency || 'SGD'}
- Delivery: ${input.delivery_timeline || ''}
- Payment terms: ${input.payment_terms || ''}
- Comments: ${input.comments || ''}

Parsed data (if any): ${parsedStr}

Return a single JSON object with exactly these keys and numbers between 0 and 100:
- overall_score: number (0-100, weighted average)
- cost_efficiency_score: number (0-100)
- delivery_reliability_score: number (0-100)
- business_efficiency_score: number (0-100)
- risk_score: number (0-100, lower is better)
- pros_cons: object with "pros" (array of strings) and "cons" (array of strings)
- recommendation_label: one of "Best Value", "Fastest Delivery", "Lowest Cost", "Good Option", "Consider"
- explanation_text: short one-line explanation

Output only the JSON object, no other text.`;
  const text = await callGemini(prompt);
  const raw = extractJSONFromText(text);
  if (!raw) throw new Error('Could not parse score JSON from model');
  let overall = Number(raw.overall_score);
  if (Number.isNaN(overall) || overall > 100) overall = 100;
  if (overall < 0) overall = 0;
  const pros_cons = raw.pros_cons && (Array.isArray(raw.pros_cons.pros) || Array.isArray(raw.pros_cons.cons))
    ? raw.pros_cons
    : { pros: [], cons: [] };
  return {
    overall_score: overall,
    cost_efficiency_score: raw.cost_efficiency_score ?? 0,
    delivery_reliability_score: raw.delivery_reliability_score ?? 0,
    business_efficiency_score: raw.business_efficiency_score ?? 0,
    risk_score: raw.risk_score ?? 0,
    pros_cons,
    recommendation_label: raw.recommendation_label || 'Consider',
    explanation_text: raw.explanation_text || ''
  };
}

module.exports = { quotationParse, quotationScore };
