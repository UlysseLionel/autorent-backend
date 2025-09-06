const express = require('express');
const router = express.Router();
const maintenanceController = require('../controllers/maintenanceController');
const auth = require('../middleware/auth');

router.post('/', auth, maintenanceController.createMaintenance);
router.get('/vehicle/:vehicleId', auth, maintenanceController.getByVehicle);

module.exports = router;