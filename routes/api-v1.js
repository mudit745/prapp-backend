'use strict';

const express = require('express');
const cds = require('@sap/cds');
const { SELECT, INSERT, UPDATE, DELETE } = cds.ql;
const aiService = require('../lib/ai/ai-service');

const router = express.Router();
router.use(express.json());

function jsonRes(res, status, data) {
  res.status(status).json(data);
}

// ----- Auth placeholder (JWT later / XSUAA) -----
router.post('/auth/login', async (req, res) => {
  try {
    const { email } = req.body || {};
    if (!email) return jsonRes(res, 400, { error: 'email required' });
    const db = await cds.connect();
    const [user] = await db.run(SELECT.one.from('db.user_account').where({ email }));
    if (!user) return jsonRes(res, 401, { error: 'Invalid credentials' });
    const token = 'placeholder-jwt-' + Buffer.from(email).toString('base64');
    return jsonRes(res, 200, { token, user: { user_id: user.user_id, email: user.email } });
  } catch (e) {
    console.error('auth/login:', e.message);
    // Dev bypass: when DB is unavailable, allow login with provided email so app is usable locally
    const { email } = req.body || {};
    if (email) {
      const token = 'placeholder-jwt-' + Buffer.from(email).toString('base64');
      return jsonRes(res, 200, {
        token,
        user: { user_id: 'dev-user', email },
        _devBypass: 'Database unavailable; using placeholder login. Start PostgreSQL and run migrations for real auth.'
      });
    }
    return jsonRes(res, 503, {
      error: 'Database unavailable. Start PostgreSQL, run migrations (see LOCAL_RUN.md), or try again with an email for placeholder login.'
    });
  }
});

// ----- Quotation requests -----
router.get('/quotation-requests', async (req, res) => {
  try {
    const db = await cds.connect();
    const rows = await db.run(SELECT.from('db.quotation_request').orderBy('created_at', 'desc'));
    return jsonRes(res, 200, rows);
  } catch (e) {
    console.error(e);
    return jsonRes(res, 500, { error: e.message });
  }
});

router.get('/quotation-requests/overview', async (req, res) => {
  try {
    const db = await cds.connect();
    const requests = await db.run(SELECT.from('db.quotation_request').orderBy('created_at', 'desc'));
    const overview = [];
    for (const r of requests) {
      const [best] = await db.run(
        SELECT.from('db.quotation_submission_scores')
          .where({ quotation_request_id: r.id })
          .orderBy({ overall_score: 'desc' })
          .limit(1)
      );
      const [sub] = best ? await db.run(SELECT.one.from('db.quotation_vendor_submission').where({ id: best.quotation_vendor_submission_id })) : [null];
      overview.push({
        ...r,
        best_ai_submission_id: best?.quotation_vendor_submission_id,
        best_ai_score: best?.overall_score,
        best_ai_recommendation: best?.recommendation_label,
        best_vendor_name: sub?.vendor_name
      });
    }
    return jsonRes(res, 200, overview);
  } catch (e) {
    console.error(e);
    return jsonRes(res, 500, { error: e.message });
  }
});

router.get('/quotation-requests/:id', async (req, res) => {
  try {
    const db = await cds.connect();
    const row = await db.run(SELECT.one.from('db.quotation_request').where({ id: req.params.id }));
    if (!row) return jsonRes(res, 404, { error: 'Not found' });
    return jsonRes(res, 200, row);
  } catch (e) {
    console.error(e);
    return jsonRes(res, 500, { error: e.message });
  }
});

router.post('/quotation-requests', async (req, res) => {
  try {
    const db = await cds.connect();
    const { v4: uuid } = require('uuid');
    const id = uuid();
    const token = require('crypto').randomBytes(32).toString('hex');
    const body = { ...req.body, id, token, request_number: `QR-${Date.now()}`, status: 'Open' };
    await db.run(INSERT.into('db.quotation_request').entries(body));
    const [created] = await db.run(SELECT.one.from('db.quotation_request').where({ id }));
    return jsonRes(res, 201, created);
  } catch (e) {
    console.error(e);
    return jsonRes(res, 500, { error: e.message });
  }
});

router.get('/quotation-requests/:id/submissions', async (req, res) => {
  try {
    const db = await cds.connect();
    const rows = await db.run(SELECT.from('db.quotation_vendor_submission').where({ quotation_request_id: req.params.id }));
    return jsonRes(res, 200, rows);
  } catch (e) {
    console.error(e);
    return jsonRes(res, 500, { error: e.message });
  }
});

router.get('/quotation-requests/:id/submissions/with-evaluation', async (req, res) => {
  try {
    const db = await cds.connect();
    const submissions = await db.run(SELECT.from('db.quotation_vendor_submission').where({ quotation_request_id: req.params.id }));
    const out = [];
    for (const s of submissions) {
      const [analysis] = await db.run(SELECT.one.from('db.quotation_submission_analysis').where({ quotation_vendor_submission_id: s.id }));
      const [scores] = await db.run(SELECT.one.from('db.quotation_submission_scores').where({ quotation_vendor_submission_id: s.id }));
      out.push({ ...s, analysis, scores });
    }
    return jsonRes(res, 200, out);
  } catch (e) {
    console.error(e);
    return jsonRes(res, 500, { error: e.message });
  }
});

router.post('/quotation-requests/:requestId/submissions/:submissionId/analyze', async (req, res) => {
  try {
    const db = await cds.connect();
    const [sub] = await db.run(SELECT.one.from('db.quotation_vendor_submission').where({ id: req.params.submissionId, quotation_request_id: req.params.requestId }));
    if (!sub) return jsonRes(res, 404, { error: 'Submission not found' });
    const result = await aiService.quotationParse(sub);
    const { v4: uuid } = require('uuid');
    const id = uuid();
    await db.run(INSERT.into('db.quotation_submission_analysis').entries({
      id,
      quotation_vendor_submission_id: sub.id,
      quotation_request_id: req.params.requestId,
      parsed_data: JSON.stringify(result.parsed_data),
      model_used: process.env.AI_PROVIDER || 'gemini'
    }).on('CONFLICT', 'quotation_vendor_submission_id').then(() =>
      db.run(UPDATE('db.quotation_submission_analysis').set({
        parsed_data: JSON.stringify(result.parsed_data),
        model_used: process.env.AI_PROVIDER || 'gemini',
        updated_at: new Date()
      }).where({ quotation_vendor_submission_id: sub.id }))
    ));
    return jsonRes(res, 200, result);
  } catch (e) {
    console.error(e);
    return jsonRes(res, 500, { error: e.message });
  }
});

router.post('/quotation-requests/:requestId/submissions/:submissionId/score', async (req, res) => {
  try {
    const db = await cds.connect();
    const [sub] = await db.run(SELECT.one.from('db.quotation_vendor_submission').where({ id: req.params.submissionId, quotation_request_id: req.params.requestId }));
    if (!sub) return jsonRes(res, 404, { error: 'Submission not found' });
    const [analysis] = await db.run(SELECT.one.from('db.quotation_submission_analysis').where({ quotation_vendor_submission_id: sub.id }));
    const parsedData = analysis?.parsed_data ? (typeof analysis.parsed_data === 'string' ? JSON.parse(analysis.parsed_data) : analysis.parsed_data) : {};
    const result = await aiService.quotationScore(sub, parsedData);
    const prosConsStr = typeof result.pros_cons === 'string' ? result.pros_cons : JSON.stringify(result.pros_cons || { pros: [], cons: [] });
    const { v4: uuid } = require('uuid');
    const id = uuid();
    const entry = {
      id,
      quotation_vendor_submission_id: sub.id,
      quotation_request_id: req.params.requestId,
      overall_score: result.overall_score,
      cost_efficiency_score: result.cost_efficiency_score,
      delivery_reliability_score: result.delivery_reliability_score,
      business_efficiency_score: result.business_efficiency_score,
      risk_score: result.risk_score,
      pros_cons: prosConsStr,
      recommendation_label: result.recommendation_label,
      explanation_text: result.explanation_text
    };
    try {
      await db.run(INSERT.into('db.quotation_submission_scores').entries(entry));
    } catch (err) {
      if (/duplicate|unique/i.test(err.message))
        await db.run(UPDATE('db.quotation_submission_scores').set({
          overall_score: result.overall_score,
          cost_efficiency_score: result.cost_efficiency_score,
          delivery_reliability_score: result.delivery_reliability_score,
          business_efficiency_score: result.business_efficiency_score,
          risk_score: result.risk_score,
          pros_cons: prosConsStr,
          recommendation_label: result.recommendation_label,
          explanation_text: result.explanation_text,
          updated_at: new Date()
        }).where({ quotation_vendor_submission_id: sub.id }));
    }
    return jsonRes(res, 200, result);
  } catch (e) {
    console.error(e);
    return jsonRes(res, 500, { error: e.message });
  }
});

router.get('/quotation-requests/:requestId/submissions/:submissionId/analysis', async (req, res) => {
  try {
    const db = await cds.connect();
    const [row] = await db.run(SELECT.one.from('db.quotation_submission_analysis').where({ quotation_vendor_submission_id: req.params.submissionId }));
    if (!row) return jsonRes(res, 404, { error: 'Not found' });
    return jsonRes(res, 200, row);
  } catch (e) {
    console.error(e);
    return jsonRes(res, 500, { error: e.message });
  }
});

router.get('/quotation-requests/:requestId/submissions/:submissionId/scores', async (req, res) => {
  try {
    const db = await cds.connect();
    const [row] = await db.run(SELECT.one.from('db.quotation_submission_scores').where({ quotation_vendor_submission_id: req.params.submissionId }));
    if (!row) return jsonRes(res, 404, { error: 'Not found' });
    return jsonRes(res, 200, row);
  } catch (e) {
    console.error(e);
    return jsonRes(res, 500, { error: e.message });
  }
});

router.get('/quotation-requests/:id/shortlist', async (req, res) => {
  try {
    const db = await cds.connect();
    const rows = await db.run(SELECT.from('db.quotation_shortlist').where({ quotation_request_id: req.params.id }));
    return jsonRes(res, 200, rows);
  } catch (e) {
    console.error(e);
    return jsonRes(res, 500, { error: e.message });
  }
});

router.post('/quotation-requests/:id/shortlist', async (req, res) => {
  try {
    const db = await cds.connect();
    const { v4: uuid } = require('uuid');
    const body = req.body || {};
    const submissionId = body.submission_id || body.quotation_vendor_submission_id;
    if (!submissionId) return jsonRes(res, 400, { error: 'submission_id required' });
    const userId = req.headers['x-user-id'] || 'placeholder-user';
    await db.run(INSERT.into('db.quotation_shortlist').entries({
      id: uuid(),
      quotation_request_id: req.params.id,
      quotation_vendor_submission_id: submissionId,
      user_id: userId
    }));
    return jsonRes(res, 201, { status: 'added' });
  } catch (e) {
    console.error(e);
    return jsonRes(res, 500, { error: e.message });
  }
});

router.delete('/quotation-requests/:id/shortlist/:submissionId', async (req, res) => {
  try {
    const db = await cds.connect();
    await db.run(DELETE.from('db.quotation_shortlist').where({
      quotation_request_id: req.params.id,
      quotation_vendor_submission_id: req.params.submissionId
    }));
    return jsonRes(res, 200, { status: 'removed' });
  } catch (e) {
    console.error(e);
    return jsonRes(res, 500, { error: e.message });
  }
});

router.get('/quotation-requests/:id/selection', async (req, res) => {
  try {
    const db = await cds.connect();
    const [row] = await db.run(SELECT.one.from('db.quotation_request_selection').where({ quotation_request_id: req.params.id }));
    if (!row) return jsonRes(res, 404, { error: 'Not found' });
    return jsonRes(res, 200, row);
  } catch (e) {
    console.error(e);
    return jsonRes(res, 500, { error: e.message });
  }
});

router.post('/quotation-requests/:id/selection', async (req, res) => {
  try {
    const db = await cds.connect();
    const { submission_id: submissionId, notes } = req.body || {};
    if (!submissionId) return jsonRes(res, 400, { error: 'submission_id required' });
    const selectedBy = req.headers['x-user-id'] || 'placeholder-user';
    const { v4: uuid } = require('uuid');
    const [existing] = await db.run(SELECT.one.from('db.quotation_request_selection').where({ quotation_request_id: req.params.id }));
    if (existing) {
      await db.run(UPDATE('db.quotation_request_selection').with({
        quotation_vendor_submission_id: submissionId,
        selected_by: selectedBy,
        selection_notes: notes || null
      }).where({ quotation_request_id: req.params.id }));
    } else {
      await db.run(INSERT.into('db.quotation_request_selection').entries({
        id: uuid(),
        quotation_request_id: req.params.id,
        quotation_vendor_submission_id: submissionId,
        selected_by: selectedBy,
        selection_notes: notes || null
      }));
    }
    return jsonRes(res, 200, { status: 'selected' });
  } catch (e) {
    console.error(e);
    return jsonRes(res, 500, { error: e.message });
  }
});

// Public (no auth) for vendor submit
router.get('/public/quotation-request/:token', async (req, res) => {
  try {
    const db = await cds.connect();
    const [row] = await db.run(SELECT.one.from('db.quotation_request').where({ token: req.params.token }));
    if (!row) return jsonRes(res, 404, { error: 'Not found' });
    return jsonRes(res, 200, row);
  } catch (e) {
    console.error(e);
    return jsonRes(res, 500, { error: e.message });
  }
});

router.post('/public/quotation-submit/:token', async (req, res) => {
  try {
    const db = await cds.connect();
    const [reqRow] = await db.run(SELECT.one.from('db.quotation_request').where({ token: req.params.token }));
    if (!reqRow) return jsonRes(res, 404, { error: 'Request not found' });
    const { v4: uuid } = require('uuid');
    const body = { ...req.body, id: uuid(), quotation_request_id: reqRow.id, status: 'Submitted' };
    await db.run(INSERT.into('db.quotation_vendor_submission').entries(body));
    const [created] = await db.run(SELECT.one.from('db.quotation_vendor_submission').where({ id: body.id }));
    return jsonRes(res, 201, created);
  } catch (e) {
    console.error(e);
    return jsonRes(res, 500, { error: e.message });
  }
});

// Health
router.get('/health', (req, res) => jsonRes(res, 200, { status: 'healthy', service: 'api-v1' }));

module.exports = router;
