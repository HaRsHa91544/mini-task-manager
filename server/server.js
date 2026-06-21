const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const app = express();

const cpuRouter = require('./routes/cpu');
const memoryRouter = require('./routes/memory');
const processesRouter = require('./routes/process');

// middlewares
app.use(express.json());
app.use(cors({ origin: 'http://localhost:5500' }));
app.use(morgan('dev'));

// routes
app.use('/cpu', cpuRouter);
app.use('/memory', memoryRouter);
app.use('/processes', processesRouter);

app.listen(3000, () => {
    console.log('Server is running at 3000');
});