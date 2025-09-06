const express = require('express');
const router = express.Router();
const superAdminController = require('../controllers/superAdminController');
const auth = require('../middleware/auth');

const requireSuperAdmin = (req, res, next) => {
  if (req.user.role !== 'superadmin') {
    return res.status(403).json({ message: 'Accès interdit' });
  }
  next();
};

router.get('/dashboard', auth, requireSuperAdmin, superAdminController.getDashboard);
router.get('/users', auth, requireSuperAdmin, superAdminController.getUsers);
router.get('/login-logs', auth, requireSuperAdmin, superAdminController.getLoginLogs);

module.exports = router;