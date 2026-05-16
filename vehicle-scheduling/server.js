require("dotenv").config();

const express = require("express");
const cors = require("cors");

const schedulerRoutes = require("./routes/schedulerRoutes");

const Log = require("../../logging_middleware/logger");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", schedulerRoutes);

const PORT = 3000;

app.listen(PORT, async () => {

    console.log(`Server running on port ${PORT}`);

    await Log(
        "backend",
        "info",
        "route",
        `Server started on port ${PORT}`
    );
});