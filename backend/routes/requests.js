const express = require('express');
const { createRequest, getRequests, updateStatus } = require('../controllers/requestController');
const auth = require('../middleware/auth');
const router = express.Router();

router.use(auth); // protect all request routes
router.post('/', createRequest);
router.get('/', getRequests);
router.put('/:id/status', updateStatus); // admin only, you can add role check

module.exports = router;