const express = require('express');
const Score = require('../models/Score');

const router = express.Router();

/**
 * @swagger
 * /api/scores:
 *   get:
 *     summary: Récupère tous les scores
 *     description: Retourne tous les scores triés par nombre de coups (croissant), puis par temps (croissant), limité à 100
 *     tags:
 *       - Scores
 *     responses:
 *       200:
 *         description: Liste des scores récupérée avec succès
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Score'
 *                 count:
 *                   type: integer
 *                   example: 5
 *       500:
 *         description: Erreur serveur
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get('/', async (req, res) => {
	try {
		// Tri : coups (asc) > time (asc) > date (asc)
		// Les meilleures performances (moins de coups, moins de temps) apparaissent en premier
		// Limit 100 pour éviter de surcharger le frontend
		const scores = await Score.find().sort({ coups: 1, time: 1, date: 1 }).limit(100);

		if (!scores || scores.length === 0) {
			return res.status(200).json({
				success: true,
				data: [],
				message: 'Aucun score enregistré',
			});
		}

		res.status(200).json({
			success: true,
			data: scores,
			count: scores.length,
		});
	} catch (error) {
		res.status(500).json({
			success: false,
			message: 'Erreur lors de la récupération des scores',
			error: error.message,
		});
	}
});

/**
 * @swagger
 * /api/scores:
 *   post:
 *     summary: Crée un nouveau score
 *     description: Enregistre un nouveau score pour un joueur avec validation des données
 *     tags:
 *       - Scores
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ScoreRequest'
 *           example:
 *             pseudo: "Alice"
 *             coups: 12
 *             time: 45
 *     responses:
 *       201:
 *         description: Score créé avec succès
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Score sauvegardé"
 *       400:
 *         description: Erreur de validation des données
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Erreur serveur
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post('/', async (req, res) => {
	try {
		const { pseudo, coups, time, date } = req.body;

		if (!pseudo || coups === undefined || time === undefined) {
			return res.status(400).json({
				success: false,
				message: 'Les champs pseudo, coups et time sont requis',
			});
		}

		// Validation du type : évite les injections ou les données mal formatées
		// La validation au niveau du schema Mongoose vérifie aussi les limites
		if (typeof pseudo !== 'string' || typeof coups !== 'number' || typeof time !== 'number') {
			return res.status(400).json({
				success: false,
				message:
					'Les types de données sont incorrects (pseudo: string, coups: number, time: number)',
			});
		}

		const trimmedPseudo = pseudo.trim();
		if (trimmedPseudo.length < 2) {
			return res.status(400).json({
				success: false,
				message: 'Le pseudo doit contenir au moins 2 caractères',
			});
		}

		if (trimmedPseudo.length > 50) {
			return res.status(400).json({
				success: false,
				message: 'Le pseudo ne peut pas dépasser 50 caractères',
			});
		}

		if (coups < 1) {
			return res.status(400).json({
				success: false,
				message: 'Le nombre de coups doit être au moins 1',
			});
		}

		if (time < 0) {
			return res.status(400).json({
				success: false,
				message: 'Le temps ne peut pas être négatif',
			});
		}

		const newScore = new Score({
			pseudo: trimmedPseudo,
			coups,
			time,
			date: date ? new Date(date) : new Date(),
		});

		await newScore.save();

		res.status(201).json({
			success: true,
			message: 'Score sauvegardé',
		});
	} catch (error) {
		res.status(400).json({
			success: false,
			message: 'Erreur lors de la création du score',
			error: error.message,
		});
	}
});

module.exports = router;
