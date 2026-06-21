const express = require('express');

const cpuRouter = express.Router();

const getCpuInfo = require('../controllers/cpu');

cpuRouter.get('/', getCpuInfo);

module.exports = cpuRouter;