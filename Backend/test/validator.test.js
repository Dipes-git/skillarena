import test from "node:test";
import assert from "node:assert/strict";
import {
  validateCategory,
  validateChallenge,
  validateLogin,
  validateRegister,
} from "../src/utils/validator.js";

test("registration validation accepts valid data", () => {
  assert.equal(
    validateRegister({
      name: "Dipesh Koirala",
      username: "dipesh_k",
      email: "dipesh@example.com",
      password: "strong-password",
    }),
    null,
  );
});

test("registration validation rejects invalid fields and oversized bcrypt input", () => {
  assert.match(validateRegister({ name: "D", email: "bad", password: "short" }), /Name/);
  assert.match(
    validateRegister({
      name: "Valid Name",
      username: "bad username!",
      email: "valid@example.com",
      password: "strong-password",
    }),
    /Username/,
  );
  assert.match(
    validateRegister({
      name: "Valid Name",
      email: "bad",
      password: "strong-password",
    }),
    /Email/,
  );
  assert.match(
    validateRegister({
      name: "Valid Name",
      email: "valid@example.com",
      password: "😀".repeat(19),
    }),
    /72 bytes/,
  );
});

test("login validation supports email or username and rejects invalid values", () => {
  assert.match(validateLogin({ email: " ", password: "secret" }), /required/);
  assert.match(
    validateLogin({ email: "not-an-email@", password: "secret" }),
    /Email/,
  );
  assert.match(
    validateLogin({ email: "valid@example.com", password: "😀".repeat(19) }),
    /72 bytes/,
  );
  assert.equal(
    validateLogin({ email: "dipesh@example.com", password: "secret" }),
    null,
  );
  assert.equal(
    validateLogin({ email_or_username: "alex_craft", password: "secret" }),
    null,
  );
});

test("category validation accepts valid payloads and rejects bad color or name", () => {
  assert.equal(
    validateCategory({
      name: "System Design",
      description: "Architecture and scaling tasks",
      color: "#1d4ed8",
    }),
    null,
  );
  assert.match(validateCategory({ name: "A", color: "#1d4ed8" }), /Category name/);
  assert.match(validateCategory({ name: "Cloud", color: "blue" }), /hex code/);
});

test("challenge validation enforces required fields and allowed enums", () => {
  assert.equal(
    validateChallenge({
      title: "Build a Rate Limiter",
      description: "Implement a sliding-window rate limiter in Express.",
      difficulty: "Advanced",
      point_value: 20,
      status: "SUBMISSION",
      deadline_hours: 24,
    }),
    null,
  );
  assert.match(validateChallenge({ title: "Hi", description: "Too short" }), /title/);
  assert.match(
    validateChallenge({
      title: "Valid Title",
      description: "Valid long description here",
      difficulty: "Extreme",
    }),
    /Difficulty/,
  );
});
