export default {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/setupTests.ts'], // 👈 bien .ts !
  moduleNameMapper: {
    '\\.(css|scss)$': 'identity-obj-proxy'
  }
};
