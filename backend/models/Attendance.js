const mongoose = require("mongoose");

const attendanceSchema =
  new mongoose.Schema(
    {
      staffId: {
        type: String,
        required: true,
      },

      name: {
        type: String,
        required: true,
      },

      role: {
        type: String,
        required: true,
      },

      date: {
        type: String,
        required: true,
      },

      punchIn: {
        type: String,
        required: true,
      },

      attendanceStatus: {
        type: String,
        enum: [
          "Present",
          "Late",
          "Absent",
        ],
        default: "Present",
      },
    },
    {
      timestamps: true,
    }
  );

module.exports = mongoose.model(
  "Attendance",
  attendanceSchema
);