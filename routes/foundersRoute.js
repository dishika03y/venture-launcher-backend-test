const express = require("express");
const router = express.Router();

const {
  getFounders,
  registerFounder,
} = require("../controller/foundersController");
router.route("/").get(getFounders).post(registerFounder);

module.exports = router;
