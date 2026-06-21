const express = require('express');

const processesRouter = express.Router();

const { getProcesses, killProcess } = require('../controllers/process');

processesRouter.get('/', getProcesses);
processesRouter.post('/kill', killProcess);

module.exports = processesRouter;