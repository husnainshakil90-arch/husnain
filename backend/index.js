const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoutes');

const app = express();
const port = process.env.PORT || 3000;

connectDB();

app.use(cors());
app.use(express.json());

app.get('/', (_req, res) => {
    res.send('Hello World!');
});

app.use('/', userRoutes);

app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});
