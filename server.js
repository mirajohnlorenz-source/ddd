//server.js
requiere('dotenv').config();
const express = require('express');
const app = express();
// Middleware to parse JSON bodies
app.use(express.json());
///Load environment variables
const PORT = process.env.PORT || 3000;
const BASE_URI = process.env.BASE_URI || '/api/v1';

const apiRoutes = require('./src/routes/apiRoutes');
app.use(BASE_URI, apiRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Base URI is set to ${BASE_URI}`);
}   );