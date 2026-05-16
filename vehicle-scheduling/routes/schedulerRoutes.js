const express = require("express");
const Log = require("../../logging_middleware/logger");
const router = express.Router();

const schedulerController = require("../controllers/schedulerController");

router.get("/schedule", schedulerController.scheduleVehicles);

module.exports = router;