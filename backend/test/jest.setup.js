// Mock la variable d'environnement pour les tests
process.env.MONGODB_URI = 'mongodb://test:test@localhost/test';

// Augmenter le timeout Jest pour les opérations de base de données
jest.setTimeout(10000);
