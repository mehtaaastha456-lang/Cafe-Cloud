const Staff = require("../models/Staff");
const Attendance = require("../models/Attendance");

/* Staff Login */
exports.staffLogin = async (req, res) => {
  try {
    const { staffId, pin } = req.body;

    const staff = await Staff.findOne({
      staffId,
      pin,
    });

    if (!staff) {
      return res.status(400).json({
        success: false,
        message:
          "Invalid Staff ID or PIN",
      });
    }

    res.status(200).json({
      success: true,
      message: "Login successful",
      staff,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* Mark Attendance */
exports.markAttendance = async (
  req,
  res
) => {
  try {
    const {
      staffId,
      name,
      role,
    } = req.body;

    const now = new Date();

    const date =
      now.toLocaleDateString("en-GB");

    const time =
      now.toLocaleTimeString("en-IN");

    const alreadyMarked =
      await Attendance.findOne({
        staffId,
        date,
      });

    if (alreadyMarked) {
      return res.status(400).json({
        success: false,
        message:
          "Attendance already marked today",
      });
    }

    const isLate =
      now.getHours() > 9 ||
      (now.getHours() === 9 &&
        now.getMinutes() > 15);

    const attendanceStatus = isLate
      ? "Late"
      : "Present";

    const attendance =
      await Attendance.create({
        staffId,
        name,
        role,
        date,
        punchIn: time,
        attendanceStatus,
      });

    res.status(201).json({
      success: true,
      message:
        "Attendance marked successfully",
      attendance,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* Admin Attendance */
exports.getAttendance =
  async (req, res) => {
    try {
      const attendance =
        await Attendance.find().sort({
          createdAt: -1,
        });

      res.status(200).json({
        success: true,
        attendance,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };