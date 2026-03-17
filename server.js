'use strict';
require('dotenv').config();
const { loadDbConfig } = require('./lib/db-config');
loadDbConfig();

const express = require('express');
const cds = require('@sap/cds');
const port = process.env.PORT || 4004;

const app = express();
app.use(express.json());

// REST API at /api/v1 (mirrors frontend expectations)
app.use('/api/v1', require('./routes/api-v1'));

(async () => {
  await cds.serve('all').in(app);
  app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });
})();
