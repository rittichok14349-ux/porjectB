const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
/**
 * GET /roombookings
 * ดึงการจองห้องทั้งหมด
 */
exports.getAllRoomBookings = async (req, res, next) => {
  try {
    const roomBookings = await prisma.roombooking.findMany({
      include: {
        room: true,
        student: true,
      },
    });

    res.json(roomBookings);
  } catch (err) {
    next(err);
  }
};

/**
 * GET /roombooking/:id
 * ดึงการจองห้องตาม id
 */
exports.getRoomBookingById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const roomBooking = await prisma.roombooking.findUnique({
      where: { id: Number(id) },
      include: {
        room: true,
        student: true,
      },
    });

    if (!roomBooking) {
      return res.status(404).json({ message: 'ไม่พบการจองห้อง' });
    }

    res.json(roomBooking);
  } catch (err) {
    next(err);
  }
};

/**
 * POST /roombooking
 * สร้างการจองห้อง
 */
exports.createRoomBooking = async (req, res, next) => {
  try {
    const { studentId, roomId, startDate, endDate } = req.body;

    const booking = await prisma.roombooking.create({
      data: {
        studentId,
        roomId,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
      },
    });

    res.status(201).json({
      message: 'สร้างการจองห้องเรียบร้อยแล้ว',
      data: booking,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * PUT /roombooking/:id
 * แก้ไขข้อมูลการจองห้อง
 */
exports.updateRoomBooking = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { startDate, endDate, status } = req.body;

    const booking = await prisma.roombooking.update({
      where: { id: Number(id) },
      data: {
        ...(startDate && { startDate: new Date(startDate) }),
        ...(endDate && { endDate: new Date(endDate) }),
        ...(status && { status }),
      },
    });

    res.json({
      message: 'อัปเดตการจองห้องเรียบร้อยแล้ว',
      data: booking,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * DELETE /roombooking/:id
 * ยกเลิกการจองห้อง (ไม่ลบจริง)
 */
exports.cancelRoomBooking = async (req, res, next) => {
  try {
    const { id } = req.params;

    const booking = await prisma.roombooking.update({
      where: { id: Number(id) },
      data: {
        status: 'CANCELLED',
      },
    });

    res.json({
      message: 'ยกเลิกการจองห้องเรียบร้อยแล้ว',
      data: booking,
    });
  } catch (err) {
    next(err);
  }
};
