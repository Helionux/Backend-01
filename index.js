require('dotenv').config();
const connectDB = require('./src/config/db');
const app = require('./src/app');

const PORT = process.env.PORT || 5000

connectDB();

app.listen(PORT, () => {
    console.log(`Le serveur ecoute sur http://localhost:${PORT}`);
});
