require('dotenv').config();
const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');
const connectDB = require('./config/db');
const scoresRoute = require('./routes/scores.route');

const app = express();

// CORS pour le frontend (et swagger en localhost)
const allowedOrigins = [
	process.env.FRONTEND_URL,
	'http://localhost:3000',
	'http://127.0.0.1:3000',
	'https://amakran2003.github.io/memory-game-test-technique-rodium'
];

app.use(
	cors({
		origin: allowedOrigins,
		credentials: true,
	})
);

app.use(express.json());

// Swagger UI pour documenter l'API
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// En mode test, on n'a pas besoin de MongoDB (utilise des mocks)
if (process.env.NODE_ENV !== 'test') {
	connectDB();
}

app.use('/api/scores', scoresRoute);

app.use((req, res) => {
	res.status(404).json({
		success: false,
		message: 'Route non trouvée',
	});
});

app.use((error, req, res, next) => {
	console.error('Erreur serveur:', error);
	res.status(error.status || 500).json({
		success: false,
		message: error.message || 'Erreur interne du serveur',
	});
});

const PORT = process.env.PORT || 3001;

if (require.main === module) {
	app.listen(PORT, () => {
		console.log(`Serveur lancé sur http://localhost:${PORT}`);
		console.log(`Documentation API disponible à http://localhost:${PORT}/api-docs`);
	});
}

module.exports = app;
