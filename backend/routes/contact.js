const express = require('express');
const { submitContact, listContacts } = require('../controllers/contactController');

const router = express.Router();

// GET /api/contact
router.get('/', listContacts);

// POST /api/contact
router.post('/', submitContact);

module.exports = router;