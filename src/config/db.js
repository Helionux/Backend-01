const mongoose = require('mongoose');

const connectDB = async () => {
	try {
		await mongoose.connect(process.env.MONGODB_URI);
		console.log('Connexion avec mongodb reussie !');
	} catch (err) {
		console.error('Error de connexion a la base de donnee:', err.message);
		process.exit(1);
	}
};

module.exports = connectDB;
