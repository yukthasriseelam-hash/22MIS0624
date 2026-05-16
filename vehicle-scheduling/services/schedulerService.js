const api = require("../config/axiosConfig");
const knapsack = require("../utils/knapsack");

const Log = require("../../logging_middleware/logger");

async function getOptimalSchedule() {

    try {

        await Log(
            "backend",
            "info",
            "service",
            "Fetching depots data"
        );

        const depotsResponse = await api.get("/depots");

        await Log(
            "backend",
            "info",
            "service",
            "Fetching vehicles data"
        );

        const vehiclesResponse = await api.get("/vehicles");

        const depots = depotsResponse.data.depots;

        const tasks = vehiclesResponse.data.vehicles;

        await Log(
            "backend",
            "info",
            "service",
            "Starting knapsack optimization"
        );

        const results = [];

        for (const depot of depots) {

            const maxHours = depot.MechanicHours;

            const optimal = knapsack(tasks, maxHours);

            results.push({
                depotId: depot.ID,
                mechanicHours: maxHours,
                totalImpact: optimal.maxImpact,
                selectedTasks: optimal.selectedTasks
            });

            await Log(
                "backend",
                "info",
                "service",
                `Optimization completed for depot ${depot.ID}`
            );
        }

        return results;

    } catch (error) {

        await Log(
            "backend",
            "error",
            "service",
            error.message
        );

        throw error;
    }
}

module.exports = {
    getOptimalSchedule
};