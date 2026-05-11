const founders = require("../utils/store").founders;
const getFounders = (req, res) => {
  try {
    res
      .status(200)
      .json({ founders, message: "Founders retrieved successfully" });
  } catch (error) {
    res.status(500).json({ message: "Internal Server error" });
  }
};
const registerFounder = (req, res) => {
  try {
    const { name, email, role, sectors } = req.body;
    const founderExists = founders.find((founder) => founder.email === email);

    if (founderExists) {
      return res.status(400).json({ message: "Founder already exists" });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !role || !sectors) {
      return res.status(400).json({ message: "All fields are required" });
    }
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        message: "Invalid email format",
      });
    }
    if (role !== "founder" && role !== "investor") {
      return res.status(400).json({
        message: "Role must be founder or investor",
      });
    }
    if (!Array.isArray(sectors)) {
      return res.status(400).json({ message: "Sectors must be an array" });
    }
    const newFounder = {
      id: Date.now().toString(),
      name,
      email,
      role,
      sectors,
      createdAt: new Date(),
    };
    founders.push(newFounder);
    res.status(201).json({
      founder: newFounder,
      message: "Founder registered successfully",
    });
  } catch (error) {
    res.status(500).json({ message: "Internal Server error" });
  }
};

module.exports = {
  getFounders,
  registerFounder,
};
