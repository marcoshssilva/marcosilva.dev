"use server"

import { createHmac, randomUUIDv7 } from "node:crypto";

export async function sendContactMeGetFormDataAction(name: string, mail: string, message: string) {
  const webhookUrl = process.env.NEXTJS_CONTACT_WEBHOOK_URL;
  const configuredHeaders = process.env.NEXTJS_CONTACT_WEBHOOK_HEADERS;
  const signingSecret = process.env.NEXTJS_CONTACT_WEBHOOK_SIGNING_SECRET;

  if (!webhookUrl) {
    throw new Error("NEXTJS_CONTACT_WEBHOOK_URL is not configured");
  }

  if (!signingSecret) {
    throw new Error("NEXTJS_CONTACT_WEBHOOK_SIGNING_SECRET is not configured");
  }

  const headers = new Headers({
    "Content-Type": "application/json",
  });

  if (configuredHeaders) {
    for (const configuredHeader of configuredHeaders.split(",")) {
      const separatorIndex = configuredHeader.indexOf("=");
      const headerName = configuredHeader.slice(0, separatorIndex).trim();
      const headerValue = configuredHeader.slice(separatorIndex + 1).trim();

      if (separatorIndex <= 0 || !headerName || !headerValue) {
        throw new Error("Invalid webhook header configuration");
      }

      headers.set(headerName, headerValue);
    }
  }

  const eventId = randomUUIDv7();
  const body = JSON.stringify({
    eventId,
    eventType: "contact.submitted",
    occurredAt: new Date().toISOString(),
    source: headers.get("APP") ?? "marcosilva-dev-website",
    environment: headers.get("Environment") ?? process.env.NODE_ENV,
    data: { name, mail, message },
  });
  const signature = createHmac("sha256", signingSecret).update(body, "utf8").digest("hex");
  headers.set("X-Webhook-Signature", `sha256=${signature}`);

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers,
    body,
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Contact webhook returned HTTP ${response.status}`);
  }

  return { eventId };
}
