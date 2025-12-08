const request = require('supertest');
const app = require('../../app');
const Score = require('../../models/Score');

jest.mock('../../models/Score');

describe('Scores API', () => {
	afterEach(() => {
		jest.clearAllMocks();
	});

	describe('GET /api/scores', () => {
		it('devrait retourner tous les scores', async () => {
			const mockDate = new Date().toISOString();
			const mockScores = [
				{ pseudo: 'Alice', coups: 10, time: 45, date: mockDate },
				{ pseudo: 'Bob', coups: 12, time: 50, date: mockDate },
			];

			Score.find = jest.fn().mockReturnValue({
				sort: jest.fn().mockReturnValue({
					limit: jest.fn().mockResolvedValue(mockScores),
				}),
			});

			const response = await request(app).get('/api/scores');

			expect(response.status).toBe(200);
			expect(response.body.success).toBe(true);
			expect(response.body.data).toEqual(mockScores);
			expect(response.body.count).toBe(2);
		});

		it('devrait retourner un tableau vide si aucun score', async () => {
			Score.find = jest.fn().mockReturnValue({
				sort: jest.fn().mockReturnValue({
					limit: jest.fn().mockResolvedValue([]),
				}),
			});

			const response = await request(app).get('/api/scores');

			expect(response.status).toBe(200);
			expect(response.body.success).toBe(true);
			expect(response.body.data).toEqual([]);
		});

		it('devrait gérer les erreurs de base de données', async () => {
			Score.find = jest.fn().mockReturnValue({
				sort: jest.fn().mockReturnValue({
					limit: jest.fn().mockRejectedValue(new Error('DB Error')),
				}),
			});

			const response = await request(app).get('/api/scores');

			expect(response.status).toBe(500);
			expect(response.body.success).toBe(false);
		});
	});

	describe('POST /api/scores', () => {
		it('devrait créer un nouveau score valide', async () => {
			const newScore = { pseudo: 'Charlie', coups: 8, time: 40, date: new Date() };

			Score.mockImplementation(() => ({
				save: jest.fn().mockResolvedValue(newScore),
			}));

			const response = await request(app).post('/api/scores').send({
				pseudo: 'Charlie',
				coups: 8,
				time: 40,
			});

			expect(response.status).toBe(201);
			expect(response.body.success).toBe(true);
			expect(response.body.message).toBe('Score sauvegardé');
		});

		it('devrait rejeter un score sans pseudo', async () => {
			const response = await request(app).post('/api/scores').send({
				coups: 8,
				time: 40,
			});

			expect(response.status).toBe(400);
			expect(response.body.success).toBe(false);
		});

		it('devrait rejeter un score sans coups', async () => {
			const response = await request(app).post('/api/scores').send({
				pseudo: 'test',
				time: 40,
			});

			expect(response.status).toBe(400);
			expect(response.body.success).toBe(false);
		});

		it('devrait rejeter un score sans time', async () => {
			const response = await request(app).post('/api/scores').send({
				pseudo: 'test',
				coups: 8,
			});

			expect(response.status).toBe(400);
			expect(response.body.success).toBe(false);
		});

		it("devrait rejeter si pseudo n'est pas une chaîne", async () => {
			const response = await request(app).post('/api/scores').send({
				pseudo: 123,
				coups: 8,
				time: 40,
			});

			expect(response.status).toBe(400);
			expect(response.body.success).toBe(false);
		});

		it("devrait rejeter si coups n'est pas un nombre", async () => {
			const response = await request(app).post('/api/scores').send({
				pseudo: 'test',
				coups: 'huit',
				time: 40,
			});

			expect(response.status).toBe(400);
			expect(response.body.success).toBe(false);
		});

		it("devrait rejeter si time n'est pas un nombre", async () => {
			const response = await request(app).post('/api/scores').send({
				pseudo: 'test',
				coups: 8,
				time: 'quarante',
			});

			expect(response.status).toBe(400);
			expect(response.body.success).toBe(false);
		});

		it('devrait rejeter si pseudo contient moins de 2 caractères', async () => {
			const response = await request(app).post('/api/scores').send({
				pseudo: 'a',
				coups: 8,
				time: 40,
			});

			expect(response.status).toBe(400);
			expect(response.body.success).toBe(false);
		});

		it('devrait rejeter si pseudo dépasse 50 caractères', async () => {
			const longPseudo = 'a'.repeat(51);
			const response = await request(app).post('/api/scores').send({
				pseudo: longPseudo,
				coups: 8,
				time: 40,
			});

			expect(response.status).toBe(400);
			expect(response.body.success).toBe(false);
		});

		it('devrait rejeter si coups est moins de 1', async () => {
			const response = await request(app).post('/api/scores').send({
				pseudo: 'test',
				coups: 0,
				time: 40,
			});

			expect(response.status).toBe(400);
			expect(response.body.success).toBe(false);
		});

		it('devrait rejeter si time est négatif', async () => {
			const response = await request(app).post('/api/scores').send({
				pseudo: 'test',
				coups: 8,
				time: -5,
			});

			expect(response.status).toBe(400);
			expect(response.body.success).toBe(false);
		});
	});

	describe('Route non trouvée', () => {
		it('devrait retourner 404 pour une route inexistante', async () => {
			const response = await request(app).get('/api/inexistent');

			expect(response.status).toBe(404);
			expect(response.body.success).toBe(false);
		});
	});
});
