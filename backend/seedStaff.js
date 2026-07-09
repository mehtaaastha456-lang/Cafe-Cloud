const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Staff = require("./models/Staff");

dotenv.config();

mongoose.connect(process.env.MONGO_URI);

const seedStaff = async () => {
  try {
    await Staff.deleteMany();

    await Staff.insertMany([
      {
        staffId: "CF101",
        name: "Ravi",
        role: "Chef",
        mobile: "9876543210",
        pin: "1234",
      },
      {
        staffId: "CF102",
        name: "Aman",
        role: "Manager",
        mobile: "9876543211",
        pin: "1234",
      },
      {
        staffId: "CF103",
        name: "Rohit",
        role: "Waiter",
        mobile: "9876543212",
        pin: "1234",
      },
      {
        staffId: "CF104",
        name: "Priya",
        role: "Reception",
        mobile: "9876543213",
        pin: "1234",
      },
    ]);

    console.log(
      "Staff Seeded Successfully"
    );

    process.exit();
  } catch (error) {
    console.log(error);
    process.exit();
  }
};

seedStaff();