const express = require('express');
const router = express.Router();
const insuranceController = require('../controllers/insuranceController');
const auth = require('../middleware/auth');

router.post('/', auth, insuranceController.createInsurance);
router.get('/vehicle/:vehicleId', auth, insuranceController.getByVehicle);
router.get('/upcoming', auth, insuranceController.getUpcoming);

module.exports = router;