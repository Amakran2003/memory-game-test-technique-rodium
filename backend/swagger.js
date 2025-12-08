const swaggerJsdoc = require('swagger-jsdoc');

const options = {
	definition: {
		openapi: '3.0.0',
		info: {
			title: 'Memory Game API',
			version: '1.0.0',
			description: 'API pour le Memory Game - Gestion des scores',
			contact: {
				name: 'Amakran',
				url: 'https://github.com/Amakran2003',
			},
		},
		servers: [
			{
				url: 'http://localhost:3001',
				description: 'Serveur de développement',
			},
		],
		components: {
			schemas: {
				Score: {
					type: 'object',
					required: ['pseudo', 'coups', 'time'],
					properties: {
						_id: {
							type: 'string',
							description: 'ID MongoDB du score',
						},
						pseudo: {
							type: 'string',
							minLength: 2,
							maxLength: 50,
							description: 'Pseudo du joueur',
						},
						coups: {
							type: 'integer',
							minimum: 1,
							description: 'Nombre de coups joués',
						},
						time: {
							type: 'integer',
							minimum: 0,
							description: 'Temps en secondes',
						},
						date: {
							type: 'string',
							format: 'date-time',
							description: 'Date et heure du score',
						},
						createdAt: {
							type: 'string',
							format: 'date-time',
							description: 'Date de création du document',
						},
						updatedAt: {
							type: 'string',
							format: 'date-time',
							description: 'Date de dernière modification',
						},
					},
				},
				ScoreRequest: {
					type: 'object',
					required: ['pseudo', 'coups', 'time'],
					properties: {
						pseudo: {
							type: 'string',
							minLength: 2,
							maxLength: 50,
							example: 'Alice',
							description: 'Pseudo du joueur',
						},
						coups: {
							type: 'integer',
							minimum: 1,
							example: 12,
							description: 'Nombre de coups joués',
						},
						time: {
							type: 'integer',
							minimum: 0,
							example: 45,
							description: 'Temps en secondes',
						},
					},
				},
				ErrorResponse: {
					type: 'object',
					properties: {
						success: {
							type: 'boolean',
							example: false,
						},
						message: {
							type: 'string',
							description: "Message d'erreur",
						},
					},
				},
				SuccessResponse: {
					type: 'object',
					properties: {
						success: {
							type: 'boolean',
							example: true,
						},
						data: {
							type: 'array',
							items: {
								$ref: '#/components/schemas/Score',
							},
						},
						count: {
							type: 'integer',
							description: 'Nombre de scores retournés',
						},
					},
				},
			},
		},
	},
	apis: ['./routes/*.js'],
};

module.exports = swaggerJsdoc(options);
