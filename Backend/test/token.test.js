import test from "node:test";
import assert from "node:assert/strict";
import { signToken, validateAuthConfiguration, verifyToken } from "../src/utils/token.js";

test("tokens can be signed and verified with a configured secret", () => {
  const previousSecret = process.env.JWT_SECRET;
  const previousLifetime = process.env.JWT_EXPIRES_IN;
  process.env.JWT_SECRET = "test-secret-that-is-long-enough-for-jwt";
  process.env.JWT_EXPIRES_IN = "1d";

  try {
    validateAuthConfiguration();
    const token = signToken(42, "admin");
    const decoded = verifyToken(token);
    assert.equal(decoded.id, 42);
    assert.equal(decoded.role, "admin");
  } finally {
    if (previousSecret === undefined) {
      delete process.env.JWT_SECRET;
    } else {
      process.env.JWT_SECRET = previousSecret;
    }

    if (previousLifetime === undefined) {
      delete process.env.JWT_EXPIRES_IN;
    } else {
      process.env.JWT_EXPIRES_IN = previousLifetime;
    }
  }
});

test("token configuration rejects a missing or weak secret", () => {
  const previousSecret = process.env.JWT_SECRET;
  delete process.env.JWT_SECRET;

  try {
    assert.throws(validateAuthConfiguration, /JWT_SECRET/);
  } finally {
    if (previousSecret === undefined) {
      delete process.env.JWT_SECRET;
    } else {
      process.env.JWT_SECRET = previousSecret;
    }
  }
});
