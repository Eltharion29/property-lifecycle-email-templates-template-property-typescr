import { z } from "zod";

export const maintenanceRequest = z.object({
  tenantEmail: z.string().email(),
  tenantName: z.string().min(1),
  propertyAddress: z.string().min(1),
  requestTitle: z.string().min(1),
  inspectionDate: z.string().optional(),
});

export type MaintenanceRequest = z.infer<typeof maintenanceRequest>;

export function chooseLifecycleMail(input: MaintenanceRequest): { subject: string; html: string } {
  if (input.inspectionDate) {
    return {
      subject: `Inspection reminder for ${input.propertyAddress}`,
      html: `<p>Hello ${input.tenantName},</p><p>Your inspection is scheduled for ${input.inspectionDate} at ${input.propertyAddress}.</p>`,
    };
  }
  return {
    subject: `Maintenance request received: ${input.requestTitle}`,
    html: `<p>Hello ${input.tenantName},</p><p>We received your maintenance request for ${input.propertyAddress}: ${input.requestTitle}.</p>`,
  };
}
