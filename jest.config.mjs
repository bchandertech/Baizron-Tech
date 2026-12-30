import nextJest from "next/jest.js";

const createJestConfig = nextJest({ dir: "./" });

export default createJestConfig({
  coverageProvider: "v8",
  collectCoverageFrom: ["src/**/*.{ts,tsx}", "!src/app/**", "!**/*.d.ts"],
  coverageThreshold: {
    global: {
      branches: 65,
      functions: 70,
      lines: 80,
      statements: 80,
    },
  },
  modulePathIgnorePatterns: ["<rootDir>/.next/standalone/"],
  testEnvironment: "jsdom",
  testMatch: [
    "**/tests/unit/**/*.test.ts",
    "**/tests/integration/**/*.test.ts",
    "**/tests/integration/**/*.test.tsx",
  ],
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
});
