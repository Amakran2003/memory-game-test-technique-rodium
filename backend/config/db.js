const mongoose = require('mongoose');

const connectDB = async () => {
	try {
		const mongoUri = process.env.MONGODB_URI;

		// Connexion à MongoDB Atlas (cloud)
		// La variable d'environnement est définie dans .env
		await mongoose.connect(mongoUri);

		console.log('MongoDB connecté');
	} catch (error) {
		// Si la connexion échoue, le serveur s'arrête (pas de fallback possible)
		console.error('Erreur de connexion MongoDB:', error.message);
		process.exit(1);
	}
};

module.exports = connectDB;
