
const express = require('express');
const irrigationRoutes = require('./routes/irrigation');
const sensorRoutes = require('./routes/sensor');
const batteryRouter = require('./routes/battery');
app.use('/battery', batteryRouter);

const app = express();
app.use(express.json());

app.use('/irrigation', irrigationRoutes);
app.use('/sensors', sensorRoutes);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
