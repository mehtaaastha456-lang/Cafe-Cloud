const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const Admin = require("./models/Admin");

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("Mongo Connected");

    const adminEmail = "athrvawakodkar3@gmail.com";
    const adminPassword = "Admin@12345";

    const existingAdmin = await Admin.findOne({
      email: adminEmail,
    });

    if (existingAdmin) {
      console.log("Admin already exists");
      process.exit();
    }

    const hashedPassword = await bcrypt.hash(
      adminPassword,
      10
    );

    await Admin.create({
      email: adminEmail,
      password: hashedPassword,
    });

    console.log("Admin created successfully");
    process.exit();
  })
  .catch((err) => {
    console.log(err);
    process.exit();
  });