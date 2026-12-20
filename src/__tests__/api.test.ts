import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { Server } from "node:http";
import { AddressInfo } from "node:net";
import app from "../app";

let server: Server;
let base: string;

before(async () => {
  server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});

after(() => {
  server.close();
});

test("GET /api/budgets returns the list of budgets", async () => {
  const res = await fetch(`${base}/api/budgets`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.ok(Array.isArray(body));
  assert.ok(body.length > 0);
});

test("GET /api/budgets/:id returns a single budget", async () => {
  const res = await fetch(`${base}/api/budgets/1`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.id, 1);
});

test("GET /api/budgets/:id with unknown id returns 400", async () => {
  const res = await fetch(`${base}/api/budgets/9999`);
  assert.equal(res.status, 400);
});

test("POST /api/budgets creates a budget", async () => {
  const res = await fetch(`${base}/api/budgets`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "Fun", budget: 50, description: "Hobbies" }),
  });
  assert.equal(res.status, 201);
  const body = await res.json();
  assert.equal(body.name, "Fun");
  assert.equal(body.budget, 50);
});

test("POST /api/budgets with invalid body returns 400", async () => {
  const res = await fetch(`${base}/api/budgets`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "Bad", budget: "not a number" }),
  });
  assert.equal(res.status, 400);
});

test("GET /api/expenses returns the list of expenses", async () => {
  const res = await fetch(`${base}/api/expenses`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.ok(Array.isArray(body));
});
