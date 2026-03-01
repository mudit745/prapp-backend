'use strict';

const providerName = (process.env.AI_PROVIDER || 'gemini').toLowerCase();
let provider;

switch (providerName) {
  case 'gemini':
    provider = require('./providers/gemini');
    break;
  default:
    try {
      provider = require(`./providers/${providerName}`);
    } catch {
      provider = require('./providers/gemini');
    }
}

async function parseQuotation(input) {
  return provider.quotationParse(input);
}

async function scoreQuotation(input) {
  return provider.scoreQuotation(input);
}

module.exports = { parseQuotation, scoreQuotation };
