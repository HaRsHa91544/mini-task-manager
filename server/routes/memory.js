const express = require('express');
const getMemoryInfo = require('../controllers/memory');

const memoryRouter = express.Router();

memoryRouter.get('/', getMemoryInfo);

module.exports = memoryRouter;