const express = require('express');
const router = express.Router();
const reservationController = require('../controllers/reservationController');
const auth = require('../middleware/auth');

router.get('/', auth, reservationController.getAllReservations);
router.post('/', auth, reservationController.createReservation);
router.put('/:id', auth, reservationController.updateReservation);

module.exports = router;