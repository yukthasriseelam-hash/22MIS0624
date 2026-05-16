const schedulerService = require("../services/schedulerService");

const Log = require("../../logging_middleware/logger");

async function scheduleVehicles(req, res) {

    try {

        await Log(
            "backend",
            "info",
            "controller",
            "Schedule API called"
        );

        const data = await schedulerService.getOptimalSchedule();

        await Log(
            "backend",
            "info",
            "controller",
            "Schedule generated successfully"
        );

        res.status(200).json({
            success: true,
            data
        });

    } catch (error) {

        await Log(
            "backend",
            "fatal",
            "controller",
            error.message
        );

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

module.exports = {
    scheduleVehicles
};