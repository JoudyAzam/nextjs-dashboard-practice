import { test } from "node:test";
import assert from "node:assert/strict";
import { canEditInvoice } from "./invoice-access";

test("accountant can edit invoice", () => {
  assert.equal(canEditInvoice("accountant"), true);
});

test("viewer cannot edit invoice", () => {
  assert.equal(canEditInvoice("viewer"), false);
});