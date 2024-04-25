const express = require('express');
const router = express.Router();
const ComplaintController = require('../controllers/ComplaintController');
const AdminController = require('../controllers/AdminController');

router.get('/get-complaint',ComplaintController.index);
router.post('/add-complaint',ComplaintController.create);
router.put('/update-complaint/:id',ComplaintController.update);
router.get('/show/:id',ComplaintController.show);
router.put('/delete/:id',ComplaintController.destroy);

// Admin Routes
router.get('/',AdminController.dashboard);
router.get('/status-change/:id',AdminController.statuschange);
router.get('/delete-complaint/:id',AdminController.deleteComplaint);
router.get('/add-complaint',AdminController.saveComplaint);

module.exports = router;