const express = require('express');
const cors = require('cors');

const app = express();

const cpuRouter = require('./routes/cpu');
const memoryRouter = require('./routes/memory');

// middlewares
app.use(express.json());
app.use(cors({ origin: 'http://localhost:5500' }));

// routes
app.use('/cpu', cpuRouter);
app.use('/memory', memoryRouter);

app.listen(3000, () => {
    console.log('Server is running at 3000');
});