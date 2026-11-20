import test from "node:test";
import assert from "node:assert/strict";
import { chooseLifecycleMail, maintenanceRequest } from "./lifecycle_templates.js";

test("an inspection date selects the reminder mail", () => {
  const input = maintenanceRequest.parse({
    tenantEmail: "tenant@example.com",
    tenantName: "Mina",
    propertyAddress: "14 Cedar Lane",
    requestTitle: "Loose handle",
    inspectionDate: "2026-11-03",
  });
  const mail = chooseLifecycleMail(input);
  assert.equal(mail.subject, "Inspection reminder for 14 Cedar Lane");
  assert.match(mail.html, /2026-11-03/);
});
