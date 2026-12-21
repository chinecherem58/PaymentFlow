'use strict';

/**
 * @global-route SECURITY_REVIEWED
 * Reason: Email provider management (suppression lists, webhook processing).
 * GET /suppressions reads a platform-wide suppression list, not per-school
 * data. Write operations require requireAdminAuth. Provider webhook callbacks
 * are authenticated via EMAIL_WEBHOOK_SECRET inside the controller.
 */

const express = require('express');
const router = express.Router();
const { requireAdminAuth } = require('../middleware/auth');
const {
  handleWebhook,
  listSuppressions,
  addSuppression,
  removeSuppression,
} = require('../controllers/emailWebhookController');

// Public provider webhooks (bounce/complaint). Protected by EMAIL_WEBHOOK_SECRET
// (shared-secret check inside the controller), not by admin auth.
router.post('/webhooks/:provider', handleWebhook);

// Suppression-list administration (admin only).
router.use('/suppressions', requireAdminAuth);
router.get('/suppressions', listSuppressions);
router.post('/suppressions', addSuppression);
router.delete('/suppressions/:email', removeSuppression);

module.exports = router;
