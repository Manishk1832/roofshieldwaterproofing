import { NextResponse } from "next/server";
import { validateLeadForm, LeadFormData } from "@/lib/validation";
import { randomBytes } from "node:crypto";
import { QueryTypes } from "sequelize";
import { Enquiry, sequelize } from "@/lib/db";
import { sendTransactionalEmail } from "@/lib/transactional-email";

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]!);

export async function POST(request: Request) {
  try {
    const body: LeadFormData = await request.json();

    if (body.email !== undefined && typeof body.email !== "string") {
      return NextResponse.json({ success: false, message: "Enter a valid email address." }, { status: 400 });
    }

    const { isValid, errors } = validateLeadForm(body);
    if (!isValid) {
      return NextResponse.json(
        {
          success: false,
          message: "Validation failed. Please correct the highlighted errors.",
          errors,
        },
        { status: 400 }
      );
    }

    await sequelize.authenticate();
    const phone = body.phone.replace(/\D/g, "").replace(/^91(?=[6-9]\d{9}$)/, "");
    const recentDuplicate = await sequelize.query<{ reference: string }>(
      `SELECT reference FROM enquiries WHERE regexp_replace(phone, '[^0-9]', '', 'g') IN (:phone,:internationalPhone)
       AND created_at >= now() - interval '5 minutes' AND deleted_at IS NULL ORDER BY created_at DESC LIMIT 1`,
      { replacements: { phone, internationalPhone: `91${phone}` }, type: QueryTypes.SELECT },
    );
    if (recentDuplicate[0]) {
      return NextResponse.json({ success: true, message: "Your inspection request has been received.", leadId: recentDuplicate[0].reference });
    }
    const leadId = `RS-${Date.now().toString(36).toUpperCase()}-${randomBytes(3).toString("hex").toUpperCase()}`;
    const landingPage = typeof body.sourceSlug === "string" ? body.sourceSlug.slice(0, 500) : "homepage";
    const transaction = await sequelize.transaction();
    let enquiry;
    try {
      enquiry = await Enquiry.create({
        reference: leadId,
        fullName: body.fullName.trim().slice(0, 160),
        phone: body.phone.trim().slice(0, 24),
        email: body.email?.trim().toLowerCase().slice(0, 254) || null,
        propertyType: body.propertyType.slice(0, 80),
        service: body.service.slice(0, 120),
        location: body.location.slice(0, 160),
        description: body.description.trim().slice(0, 5000),
        source: landingPage === "homepage" ? "website" : "location_page",
        landingPage,
      }, { transaction });
      await sequelize.query(
        "INSERT INTO enquiry_activities(enquiry_id,type,body) VALUES (:id,'created','Website enquiry received')",
        { replacements: { id: enquiry.get("id") }, transaction },
      );
      await transaction.commit();
    } catch (error) {
      await transaction.rollback();
      throw error;
    }

    const enquiryId = String(enquiry.get("id"));
    const escapedName = escapeHtml(body.fullName.trim());
    const escapedService = escapeHtml(body.service);
    const escapedLocation = escapeHtml(body.location);
    const escapedReference = escapeHtml(leadId);
    const messages: { purpose: string; recipient: string; subject: string; html: string }[] = [];
    if (body.email?.trim()) messages.push({
      purpose: "enquiry_confirmation",
      recipient: body.email.trim().toLowerCase(),
      subject: `RoofShield received your enquiry ${leadId}`,
      html: `<div style="font-family:Arial,sans-serif;color:#172033;max-width:600px;margin:auto"><h1 style="color:#12345b">Thank you for contacting RoofShield</h1><p>Hello ${escapedName},</p><p>We have received your enquiry for <strong>${escapedService}</strong> in <strong>${escapedLocation}</strong>. Our team will contact you within 2 business hours.</p><p>Your enquiry reference is <strong>${escapedReference}</strong>.</p><p>RoofShield Waterproofing Solutions<br/>+91 8799761140</p></div>`,
    });
    if (process.env.NOTIFICATION_EMAIL_TO) messages.push({
      purpose: "admin_new_enquiry",
      recipient: process.env.NOTIFICATION_EMAIL_TO,
      subject: `New RoofShield enquiry ${leadId}`,
      html: `<div style="font-family:Arial,sans-serif;color:#172033"><h1 style="color:#12345b">New website enquiry</h1><p><strong>Reference:</strong> ${escapedReference}</p><p><strong>Customer:</strong> ${escapedName}</p><p><strong>Phone:</strong> ${escapeHtml(body.phone)}</p><p><strong>Email:</strong> ${escapeHtml(body.email?.trim() || "Not provided")}</p><p><strong>Service:</strong> ${escapedService}</p><p><strong>Location:</strong> ${escapedLocation}</p><p><strong>Message:</strong> ${escapeHtml(body.description)}</p><p>Open the RoofShield admin dashboard to assign and follow up.</p></div>`,
    });
    const emailResults = await Promise.all(messages.map(async (message) => ({ ...message, result: await sendTransactionalEmail({ ...message, to: message.recipient }) })));
    await Promise.all(emailResults.map(async ({ purpose, recipient, result }) => {
      await sequelize.query(
        "INSERT INTO enquiry_communications(enquiry_id,channel,purpose,recipient,status,provider_id,detail) VALUES (:enquiryId,'email',:purpose,:recipient,:status,:providerId,:detail)",
        { replacements: { enquiryId, purpose, recipient, status: result.status, providerId: result.id || null, detail: result.detail || "" } },
      ).catch((logError) => console.error("Could not record enquiry email status.", logError));
    }));

    return NextResponse.json(
      {
        success: true,
        message: "Your inspection request has been received. Our engineering team will contact you within 2 business hours.",
        leadId,
        data: {
          fullName: body.fullName.trim(),
          service: body.service,
          location: body.location,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[Lead API Error]", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json(
      {
        success: false,
        message: "We could not save your request just now. Please try again or contact us at +91 8799761140.",
      },
      { status: 503 }
    );
  }
}
