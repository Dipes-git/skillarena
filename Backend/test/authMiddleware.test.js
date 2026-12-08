import test from "node:test";
import assert from "node:assert/strict";
import { protect } from "../src/middleware/authMiddleware.js";
import { signToken } from "../src/utils/token.js";

test("protect rejects requests without a token cookie or bearer header", () => {
  const req = { cookies: {}, headers: {} };
  assert.throws(
    () => protect(req, {}, () => {}),
    (err) => err.statusCode === 401 && /Not logged in/.test(err.message),
  );
});

test("protect rejects invalid JWT tokens", () => {
  const previousSecret = process.env.JWT_SECRET;
  process.env.JWT_SECRET = "test-secret-that-is-long-enough-for-jwt";

  try {
    const req = { cookies: { token: "invalid.jwt.value" }, headers: {} };
    assert.throws(
      () => protect(req, {}, () => {}),
      (err) => err.statusCode === 401 && /Invalid or expired token/.test(err.message),
    );
  } finally {
    if (previousSecret === undefined) delete process.env.JWT_SECRET;
    else process.env.JWT_SECRET = previousSecret;
  }
});

test("protect sets req.userId and req.userRole and calls next for valid cookie token", () => {
  const previousSecret = process.env.JWT_SECRET;
  process.env.JWT_SECRET = "test-secret-that-is-long-enough-for-jwt";

  try {
    const token = signToken(12, "admin");
    const req = { cookies: { token }, headers: {} };
    let nextCalled = false;
    protect(req, {}, () => {
      nextCalled = true;
    });
    assert.equal(nextCalled, true);
    assert.equal(req.userId, 12);
    assert.equal(req.userRole, "admin");
  } finally {
    if (previousSecret === undefined) delete process.env.JWT_SECRET;
    else process.env.JWT_SECRET = previousSecret;
  }
});
