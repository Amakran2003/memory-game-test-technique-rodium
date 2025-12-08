const mongoose = require('mongoose');

const scoreSchema = new mongoose.Schema(
	{
		// pseudo : identifiant du joueur, trim pour éviter les espaces superflus
		// Min 2 caractères pour éviter des noms trop courts
		// Max 50 pour limiter la taille de la base de données
		pseudo: {
			type: String,
			required: [true, 'Le pseudo est requis'],
			trim: true,
			minlength: [2, 'Le pseudo doit contenir au moins 2 caractères'],
			maxlength: [50, 'Le pseudo ne peut pas dépasser 50 caractères'],
		},
		// coups : nombre de mouvements (2 cartes = 1 coup)
		// Min 1 car chaque partie valide a au moins 1 coup
		coups: {
			type: Number,
			required: [true, 'Le nombre de coups est requis'],
			min: [1, 'Le nombre de coups doit être au moins 1'],
		},
		// time : durée de la partie en secondes
		time: {
			type: Number,
			required: [true, 'Le temps est requis'],
			min: [0, 'Le temps ne peut pas être négatif'],
		},
		// date : timestamp de la partie (créée automatiquement)
		date: {
			type: Date,
			default: Date.now,
		},
	},
	{
		// timestamps : ajoute createdAt et updatedAt automatiquement
		timestamps: true,
	}
);

module.exports = mongoose.model('Score', scoreSchema);
