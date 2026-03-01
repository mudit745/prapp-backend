'use strict';

const provider = require('./index');

function mockParsedData(vendorName, priceQuote, currency, deliveryTimeline, paymentTerms, comments) {
  return {
    parsed_data: {
      price_breakdown: [{ description: 'Quoted item/service', quantity: 1, unit_price: priceQuote, total: priceQuote, currency: currency || 'SGD' }],
      delivery_timeline: deliveryTimeline || '',
      payment_terms: paymentTerms || '',
      warranty_support: comments || '',
      technical_specs: { summary: 'See attachment for full specs' },
      vendor_credibility: ['Submitted via portal', 'Contact details provided'],
      total_amount: priceQuote,
      currency: currency || 'SGD',
      extracted_vendor_name: vendorName
    }
  };
}

function mockScores(vendorName, priceQuote, currency, deliveryTimeline, paymentTerms) {
  const cost = Math.min(100, 50 + Math.max(0, 25 - priceQuote / 1000));
  const delScore = (deliveryTimeline && deliveryTimeline.length > 0) ? 85 : 60;
  const pay = (paymentTerms || '').toLowerCase();
  const bizScore = pay.includes('net') || pay.length > 0 ? 80 : 65;
  const riskVal = Math.max(5, Math.min(35, 30 - cost / 50));
  const overall = Math.min(100, Math.max(0, (cost + delScore + bizScore + (100 - riskVal)) / 4));
  const pros = ['Competitive price', 'Clear submission'];
  const cons = ['Review attachment for full details'];
  if (deliveryTimeline && deliveryTimeline.length > 0) pros.push('Delivery timeline provided');
  else cons.push('Delivery timeline not specified');
  let recommendation = 'Consider';
  if (overall >= 80) recommendation = 'Best Value';
  else if (overall >= 65) recommendation = 'Good Option';
  else if (cost > 75) recommendation = 'Lowest Cost';
  else if (delScore > 80) recommendation = 'Fastest Delivery';
  return {
    overall_score: overall,
    cost_efficiency_score: cost,
    delivery_reliability_score: delScore,
    business_efficiency_score: bizScore,
    risk_score: riskVal,
    pros_cons: { pros, cons },
    recommendation_label: recommendation,
    explanation_text: 'Fallback: scores based on price, delivery, and payment terms.'
  };
}

async function quotationParse(submission) {
  const input = {
    vendor_name: submission.vendor_name,
    price_quote: Number(submission.price_quote) || 0,
    currency: submission.currency || 'SGD',
    delivery_timeline: submission.delivery_timeline || '',
    payment_terms: submission.payment_terms || '',
    comments: submission.comments || '',
    document_text: submission.document_text || ''
  };
  try {
    return await provider.parseQuotation(input);
  } catch (err) {
    console.error('AI quotationParse error:', err.message);
    return mockParsedData(input.vendor_name, input.price_quote, input.currency, input.delivery_timeline, input.payment_terms, input.comments);
  }
}

async function quotationScore(submission, parsedData) {
  const input = {
    vendor_name: submission.vendor_name,
    price_quote: Number(submission.price_quote) || 0,
    currency: submission.currency || 'SGD',
    delivery_timeline: submission.delivery_timeline || '',
    payment_terms: submission.payment_terms || '',
    comments: submission.comments || '',
    parsed_data: parsedData || {}
  };
  try {
    return await provider.scoreQuotation(input);
  } catch (err) {
    console.error('AI quotationScore error:', err.message);
    return mockScores(
      input.vendor_name,
      input.price_quote,
      input.currency,
      input.delivery_timeline,
      input.payment_terms
    );
  }
}

module.exports = { quotationParse, quotationScore };
