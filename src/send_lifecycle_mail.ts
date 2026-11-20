import { infrai } from "./infrai.js";
import { chooseLifecycleMail, maintenanceRequest } from "./lifecycle_templates.js";

const input = maintenanceRequest.parse({
  tenantEmail: process.env.DEMO_TENANT_EMAIL,
  tenantName: process.env.DEMO_TENANT_NAME ?? "Tenant",
  propertyAddress: process.env.DEMO_PROPERTY_ADDRESS ?? "14 Cedar Lane",
  requestTitle: process.env.DEMO_REQUEST_TITLE ?? "Leaking kitchen tap",
  inspectionDate: process.env.DEMO_INSPECTION_DATE,
});
const mail = chooseLifecycleMail(input);
const result = await infrai.email.send({ to: input.tenantEmail, ...mail });
console.log(`sent lifecycle mail ${result.message_id}`);
