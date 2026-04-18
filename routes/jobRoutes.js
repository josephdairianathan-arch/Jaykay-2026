const express = require('express');
const router = express.Router();

const { createJob, getJobs, applyJob, getApplications } = require('../controllers/jobController');

router.post('/', createJob);
router.get('/', getJobs);   // 👈 NEW
router.post('/apply', applyJob); 
router.get('/applications', getApplications);

module.exports = router;

