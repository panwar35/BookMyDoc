import validator from 'validator';
import bcrypt from 'bcrypt';
import { v2 as cloudinary } from 'cloudinary';
import doctorModel from '../models/doctorModel.js';
import jwt from "jsonwebtoken";

// =====================
// ADD DOCTOR CONTROLLER
// =====================
const addDoctor = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      speciality,
      degree,
      experience,
      about,
      fees,
      address1
    } = req.body;

    const imageFile = req.file;

    // 🔹 Check for required fields
    if (
      !name ||
      !email ||
      !password ||
      !speciality ||
      !degree ||
      !experience ||
      !about ||
      !fees ||
      !address1 ||
      !imageFile
    ) {
      return res.json({ success: false, message: 'Missing Details' });
    }

    // 🔹 Validate email format
    if (!validator.isEmail(email)) {
      return res.json({ success: false, message: 'Invalid Email Format' });
    }

    // 🔹 Validate strong password
    if (password.length < 8) {
      return res.json({
        success: false,
        message: 'Password must be at least 8 characters',
      });
    }

    // 🔹 Check if doctor already exists
    const existingDoctor = await doctorModel.findOne({ email });
    if (existingDoctor) {
      return res.json({ success: false, message: 'Doctor already exists with this email' });
    }

    // 🔹 Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 🔹 Upload image to Cloudinary
    const imageUpload = await cloudinary.uploader.upload(imageFile.path, {
      resource_type: 'image',
    });
    const imageUrl = imageUpload.secure_url;

    // 🔹 Parse address JSON string
    const parsedAddress = JSON.parse(address1);

    // 🔹 Create doctor object
    const doctorData = {
      name,
      email,
      password: hashedPassword,
      speciality,
      degree,
      experience,
      about,
      fees,
      address: parsedAddress,
      image: imageUrl,
      available: true,
      date: Date.now(),
    };

    // 🔹 Save doctor
    const newDoctor = new doctorModel(doctorData);
    await newDoctor.save();

    res.json({ success: true, message: 'Doctor Added Successfully' });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// =====================
// ADMIN LOGIN CONTROLLER
// =====================
const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (
      email === process.env.ADMIN_EMAIL &&
      password === process.env.ADMIN_PASSWORD
    ) {
      const token = jwt.sign(email + password, process.env.JWT_SECRET);
      res.json({ success: true, token });
    } else {
      res.json({ success: false, message: 'Invalid Credentials' });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// =====================
// GET ALL DOCTORS
// =====================
const allDoctors = async (req, res) => {
  try {
    const doctors = await doctorModel.find().sort({ date: -1 }).select('-password');
    res.json({ success: true, doctors });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export { addDoctor, loginAdmin, allDoctors };
