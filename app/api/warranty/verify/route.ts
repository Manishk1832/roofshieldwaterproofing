import { certificateState, findCertificate, phoneDigits } from "@/lib/warranty";
import { springFetch } from "@/lib/spring-backend";

/**
 * Public warranty verification. Requires BOTH the certificate number and
 * the customer's phone number, and returns only certificate details —
 * never email, notes or internal fields.
 */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { certificateNo?: unknown; phone?: unknown } | null;
  const certificateNo = typeof body?.certificateNo === "string" ? body.certificateNo.trim().toUpperCase().slice(0, 40) : "";
  const phone = typeof body?.phone === "string" ? phoneDigits(body.phone) : "";
  if (!certificateNo || phone.length !== 10) {
    return Response.json({ message: "Enter your certificate number and the 10-digit phone number on the certificate." }, { status: 400 });
  }
  try {
    const spring = await springFetch("/api/warranty/verify", { method: "POST", body: JSON.stringify({ certificateNo, phone }) });
    if (spring && spring.status !== 404) {
      const springBody = await spring.json().catch(() => null);
      if (springBody) return Response.json(springBody, { status: spring.status });
    }
    const certificate = await findCertificate(certificateNo);
    if (!certificate || phoneDigits(certificate.phone) !== phone) {
      return Response.json({ verified: false, message: "No warranty certificate matches that number and phone. Check both and try again." }, { status: 404 });
    }
    return Response.json({
      verified: true,
      state: certificateState(certificate),
      certificate: {
        certificateNo: certificate.certificateNo,
        customerName: certificate.customerName,
        propertyAddress: certificate.propertyAddress,
        city: certificate.city,
        service: certificate.service,
        systemUsed: certificate.systemUsed,
        areaSqFt: certificate.areaSqFt,
        startDate: certificate.startDate,
        warrantyYears: certificate.warrantyYears,
        endDate: certificate.endDate,
      },
    });
  } catch (error) {
    console.error("Warranty verification failed.", error);
    return Response.json({ message: "Verification is temporarily unavailable. Please call RoofShield." }, { status: 503 });
  }
}
