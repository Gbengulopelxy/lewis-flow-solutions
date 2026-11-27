import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const EnquirySchema = z.object({
  name: z.string().min(1).max(200),
  phone: z.string().min(1).max(100),
  email: z.string().max(200).optional().or(z.literal("")),
  postcode: z.string().min(1).max(50),
  service: z.string().min(1).max(200),
  urgency: z.string().min(1).max(200),
  message: z.string().min(1).max(5000),
});

export type EnquiryData = z.infer<typeof EnquirySchema>;

const RECIPIENT_EMAIL = "jerry5166@gmail.com";

function buildEmailHtml(data: EnquiryData): string {
  const rows = [
    ["Name", data.name],
    ["Phone", data.phone],
    ["Email", data.email || "—"],
    ["Postcode / Area", data.postcode],
    ["Service Required", data.service],
    ["Timeframe / Urgency", data.urgency],
    ["Project Details", data.message],
  ];

  const rowsHtml = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 14px;border:1px solid #e2e8f0;background:#f8fafc;font-weight:700;color:#0f172a;width:35%;vertical-align:top;">${label}</td>
          <td style="padding:10px 14px;border:1px solid #e2e8f0;color:#334155;vertical-align:top;">${value}</td>
        </tr>`,
    )
    .join("");

  return `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;color:#0f172a;">
      <div style="background:#0f1b2d;color:#fff;padding:24px 28px;">
        <h1 style="margin:0;font-size:22px;">New Quote Enquiry — L H Plumbing & Heating</h1>
        <p style="margin:6px 0 0;color:#fbbf24;font-weight:600;">A website visitor has submitted a quote request.</p>
      </div>
      <table style="width:100%;border-collapse:collapse;margin-top:18px;font-size:15px;">
        ${rowsHtml}
      </table>
      <p style="margin-top:20px;font-size:13px;color:#64748b;">
        This enquiry was submitted via the contact form on the L H Plumbing & Heating website.
        Reply directly to the customer using the phone number or email above.
      </p>
    </div>`;
}

function buildEmailText(data: EnquiryData): string {
  return [
    "New Quote Enquiry — L H Plumbing & Heating",
    "",
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email || "—"}`,
    `Postcode / Area: ${data.postcode}`,
    `Service Required: ${data.service}`,
    `Timeframe / Urgency: ${data.urgency}`,
    "",
    "Project Details:",
    data.message,
    "",
    "Submitted via the L H Plumbing & Heating website contact form.",
  ].join("\n");
}

export const sendEnquiryEmail = createServerFn({ method: "POST" })
  .validator((data) => EnquirySchema.parse(data))
  .handler(async ({ data }) => {
    const apiKey = process.env["RESEND_API_KEY"];
    if (!apiKey) {
      console.error("sendEnquiryEmail: RESEND_API_KEY is not configured.");
      return { ok: false, error: "Email service is not configured." };
    }

    const { Resend } = await import("resend");
    const resend = new Resend(apiKey);

    const fromAddress =
      process.env["RESEND_FROM_EMAIL"] ||
      "L H Plumbing Enquiries <enquiries@lhplumbingandheating.co.uk>";

    const emailPayload: {
      from: string;
      to: string[];
      subject: string;
      html: string;
      text: string;
      replyTo?: string;
    } = {
      from: fromAddress,
      to: [RECIPIENT_EMAIL],
      subject: `New Quote Enquiry from ${data.name} — ${data.service}`,
      html: buildEmailHtml(data),
      text: buildEmailText(data),
    };
    if (data.email) {
      emailPayload.replyTo = data.email;
    }

    try {
      const { error } = await resend.emails.send(emailPayload);

      if (error) {
        console.error("sendEnquiryEmail: Resend error", error);
        return { ok: false, error: "Could not send email. Please call us instead." };
      }

      return { ok: true };
    } catch (err) {
      console.error("sendEnquiryEmail: unexpected error", err);
      return { ok: false, error: "Could not send email. Please call us instead." };
    }
  });
