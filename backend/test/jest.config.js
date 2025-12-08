module.exports = {
	testEnvironment: 'node',
	testMatch: ['**/__tests__/**/*.test.js'],
	collectCoverageFrom: ['../**/*.js', '!../node_modules/**', '!__tests__/**'],
	coveragePathIgnorePatterns: ['/node_modules/'],
	testTimeout: 10000,
	setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
	forceExit: true,
	detectOpenHandles: false,
};
