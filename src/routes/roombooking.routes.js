const express = require('express');
const router = express.Router();
const roomController = require('../controllers/roombooking.controller');

// GET
router.get('/', 
    // #swagger.tags = ['Room Bookings']
    // #swagger.description = 'ดึงข้อมูลการจองห้องทั้งหมด'
    roomController.getAllRoombooking);

router.get('/:id', 
    // #swagger.tags = ['Room Bookings']
    // #swagger.description = 'ดึงข้อมูลการจองห้องตาม ID'
    roomController.getRoombookingById);

// POST
router.post('/', 
    // #swagger.tags = ['Room Bookings']
    // #swagger.description = 'สร้างการจองห้องใหม่'
    roomController.createRoombooking);

// PUT
router.put('/:id', 
    // #swagger.tags = ['Room Bookings']
    // #swagger.description = 'แก้ไขข้อมูลการจองห้อง'
    roomController.updateRoombooking);

// DELETE
router.delete('/:id', 
    // #swagger.tags = ['Room Bookings']
    // #swagger.description = 'ลบการจองห้อง'
    roomController.deleteRoombooking);

module.exports = router;
