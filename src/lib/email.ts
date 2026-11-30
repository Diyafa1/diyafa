import "server-only";
import { BRAND, brandify } from "@/config/brand";
import { db } from "./db";

/** Sends an e-mail. In development it is printed in the terminal and saved in EmailLog. */
export async function sendEmail(to: string, subjectIn: string, bodyIn: string, htmlIn?: string) {
  // White label: e-mail texts were written for Al-Diyafa; another brand gets its own name, colours and logo letter
  const subject = brandify(subjectIn);
  const body = brandify(bodyIn);
  const html = htmlIn && brandHtml(htmlIn);
  let status = "logged";
  try {
    if (process.env.EMAIL_PROVIDER === "resend" && !process.env.RESEND_API_KEY) console.error("[email] EMAIL_PROVIDER=resend but RESEND_API_KEY is missing");
    if (process.env.EMAIL_PROVIDER === "resend" && process.env.RESEND_API_KEY) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from: process.env.EMAIL_FROM?.trim() || BRAND.emailFrom, to, subject, text: body, ...(html ? { html } : {}) }),
      });
      if (res.ok) status = "sent";
      else {
        const detail = (await res.text().catch(() => "")).slice(0, 300);
        status = `error ${res.status}: ${detail}`;
        console.error(`[email] Resend refused (${res.status}) to=${to}: ${detail}`);
      }
    } else if (process.env.EMAIL_PROVIDER !== "none") {
      console.log(`\n📧 E-mail → ${to}\n   ${subject}\n   ${body.replace(/\n/g, "\n   ")}\n`);
    }
  } catch (e) {
    status = "error";
    console.error("email error", e);
  }
  await db.emailLog.create({ data: { to, subject, body, status } }).catch(() => {});
}

import { renderEmail, type EmailContent } from "./email-layout";

/** Sends a branded HTML e-mail (with a plain-text version for old mail apps). */
export async function sendBrandEmail(to: string, subject: string, content: EmailContent) {
  const { html, text } = renderEmail(content);
  await sendEmail(to, subject, text, html);
}

/** Brand name, colours and logo letter in an HTML e-mail (no change for Al-Diyafa). */
function brandHtml(html: string) {
  if (BRAND.id === "diyafa") return html;
  const c = BRAND.colors;
  return brandify(html, /lang="ar"/.test(html) ? "ar" : "fr")
    .replace(/#7a2e3a/gi, c.brand)
    .replace(/#5f2330/gi, c.brandDark)
    .replace(/#f8f0f2/gi, c.brand50)
    .replace(/#f3dfe3|#ecd9dd/gi, c.brand100)
    .replace(/AL-DIYAFA/g, BRAND.name.fr.toUpperCase())
    .replace(/>ض</g, `>${BRAND.logoLetter}<`);
}
