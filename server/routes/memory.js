const express = require('express');

const memoryRouter = express.Router();

const getMemoryInfo = require('../controllers/memory');

memoryRouter.get('/', getMemoryInfo);

module.exports = memoryRouter;