
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.json({
	temperature: "28°C",
	humidity:"60%",
        soilMoisture: "45%"
    });
});

module.exports = router;
