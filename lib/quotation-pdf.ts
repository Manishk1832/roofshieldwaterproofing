import PDFDocument from "pdfkit";
import path from "node:path";

type QuotationDocument = {
  reference: string;
  validUntil: string;
  items: { description: string; quantity: number; rate: number }[];
  subtotal: number;
  taxPercent: number;
  taxAmount: number;
  total: number;
  terms: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string | null;
  service: string;
  propertyType: string;
  location: string;
  areaSqFt: number | null;
};

const money = (value: number) => `INR ${new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(value)}`;
const date = (value: string) => {
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? value : new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeZone: "Asia/Kolkata" }).format(parsed);
};

export function renderQuotationPdf(quote: QuotationDocument) {
  return new Promise<Buffer>((resolve, reject) => {
    const document = new PDFDocument({
      size: "A4",
      margins: { top: 42, bottom: 104, left: 48, right: 48 },
      bufferPages: true,
      info: { Title: `RoofShield Quotation ${quote.reference}`, Author: "RoofShield Waterproofing Solutions" },
    });
    const chunks: Buffer[] = [];
    document.on("data", (chunk: Buffer) => chunks.push(chunk));
    document.on("end", () => resolve(Buffer.concat(chunks)));
    document.on("error", reject);

    const navy = "#12345b";
    const blue = "#315b8a";
    const orange = "#f28c28";
    const ink = "#172033";
    const muted = "#64748b";
    const line = "#dbe3ed";
    const left = 48;
    const right = 547;
    const width = right - left;
    const pageBottom = 734;
    const logo = path.join(process.cwd(), "public", "images", "roofshield-logo.png");

    const tableHeader = (y: number, continued = false) => {
      document.fillColor(navy).font("Helvetica-Bold").fontSize(10).text(continued ? "SCOPE OF WORK · CONTINUED" : "SCOPE OF WORK", left, y - 19);
      document.roundedRect(left, y, width, 27, 4).fill(navy);
      document.fillColor("#ffffff").font("Helvetica-Bold").fontSize(7.5);
      document.text("#", left + 10, y + 9, { width: 18 });
      document.text("DESCRIPTION / SPECIFICATION", left + 32, y + 9, { width: 228 });
      document.text("QTY", 369, y + 9, { width: 42, align: "right" });
      document.text("RATE", 417, y + 9, { width: 57, align: "right" });
      document.text("AMOUNT", 477, y + 9, { width: 58, align: "right" });
      return y + 33;
    };

    // Letterhead and quote identity.
    try { document.image(logo, left, 43, { fit: [63, 63] }); } catch { /* The quote remains readable if the optional logo is missing. */ }
    const brandX = left + 75;
    document.fillColor(navy).font("Helvetica-Bold").fontSize(15).text("ROOFSHIELD", brandX, 47, { width: 245 });
    document.fillColor(blue).font("Helvetica-Bold").fontSize(7.5).text("WATERPROOFING SOLUTIONS", brandX, 66, { characterSpacing: 1 });
    document.fillColor(muted).font("Helvetica").fontSize(8).text("Noida, Ghaziabad, Delhi NCR, India", brandX, 82);
    document.text("+91 8799761140  ·  info@roofshieldwaterproofing.com", brandX, 96);
    document.text("roofshieldwaterproofing.com", brandX, 110);

    document.fillColor(navy).font("Helvetica-Bold").fontSize(21).text("QUOTATION", 361, 48, { width: 186, align: "right" });
    document.fillColor(orange).font("Helvetica-Bold").fontSize(9).text(quote.reference, 361, 78, { width: 186, align: "right" });
    document.fillColor(muted).font("Helvetica").fontSize(8).text(`Date: ${date(new Date().toISOString())}`, 361, 96, { width: 186, align: "right" });
    document.text(`Valid until: ${date(quote.validUntil)}`, 361, 110, { width: 186, align: "right" });
    document.moveTo(left, 129).lineTo(right, 129).strokeColor(line).stroke();

    document.fillColor(ink).font("Helvetica").fontSize(9).text("Dear", left, 147, { continued: true });
    document.font("Helvetica-Bold").text(` ${quote.customerName},`);
    document.font("Helvetica").fillColor(muted).fontSize(8.5).text(
      "Thank you for considering RoofShield. Please find our proposed scope and pricing below. Final treatment specifications are confirmed after site inspection.",
      left, 164, { width, lineGap: 2 },
    );

    const cardY = 202;
    document.roundedRect(left, cardY, width, 91, 6).fill("#f3f6fa");
    document.fillColor(blue).font("Helvetica-Bold").fontSize(7).text("PREPARED FOR", left + 14, cardY + 13, { characterSpacing: 0.6 });
    document.fillColor(ink).font("Helvetica-Bold").fontSize(11).text(quote.customerName, left + 14, cardY + 28, { width: 225 });
    document.fillColor(muted).font("Helvetica").fontSize(8).text(quote.customerPhone, left + 14, cardY + 46, { width: 225 });
    if (quote.customerEmail) document.text(quote.customerEmail, left + 14, cardY + 59, { width: 225 });
    document.moveTo(307, cardY + 13).lineTo(307, cardY + 78).strokeColor(line).stroke();
    document.fillColor(blue).font("Helvetica-Bold").fontSize(7).text("PROJECT DETAILS", 323, cardY + 13, { characterSpacing: 0.6 });
    document.fillColor(ink).font("Helvetica-Bold").fontSize(8.5).text(quote.service, 323, cardY + 29, { width: 205 });
    document.fillColor(muted).font("Helvetica").fontSize(8).text(`${quote.propertyType} · ${quote.location}`, 323, cardY + 45, { width: 205 });
    if (quote.areaSqFt) document.text(`Approx. area: ${new Intl.NumberFormat("en-IN").format(quote.areaSqFt)} sq ft`, 323, cardY + 61, { width: 205 });

    let y = tableHeader(316);
    for (const [index, item] of quote.items.entries()) {
      document.font("Helvetica").fontSize(8.5);
      const descriptionHeight = document.heightOfString(item.description, { width: 224, lineGap: 2 });
      const rowHeight = Math.max(31, descriptionHeight + 16);
      if (y + rowHeight > pageBottom - 20) {
        document.addPage();
        y = tableHeader(63, true);
      }
      if (index % 2 === 0) document.rect(left, y - 4, width, rowHeight).fill("#f7f9fc");
      document.fillColor(muted).font("Helvetica").fontSize(8).text(String(index + 1).padStart(2, "0"), left + 10, y + 4, { width: 18 });
      document.fillColor(ink).font("Helvetica").fontSize(8.5).text(item.description, left + 32, y + 3, { width: 224, lineGap: 2 });
      document.fillColor(ink).font("Helvetica").fontSize(8).text(new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(item.quantity), 369, y + 4, { width: 42, align: "right" });
      document.text(money(item.rate), 417, y + 4, { width: 57, align: "right" });
      document.font("Helvetica-Bold").text(money(item.quantity * item.rate), 477, y + 4, { width: 58, align: "right" });
      y += rowHeight;
    }

    const estimateSummaryHeight = 90 + (quote.terms ? 76 : 0);
    if (y + estimateSummaryHeight > pageBottom) {
      document.addPage();
      y = 63;
    }
    y += 10;
    document.moveTo(340, y).lineTo(right, y).strokeColor(line).stroke();
    y += 13;
    document.fillColor(muted).font("Helvetica").fontSize(8.5).text("Subtotal", 356, y, { width: 122 });
    document.fillColor(ink).text(money(quote.subtotal), 480, y, { width: 67, align: "right" });
    y += 17;
    document.fillColor(muted).text(`GST / tax (${quote.taxPercent}%)`, 356, y, { width: 122 });
    document.fillColor(ink).text(money(quote.taxAmount), 480, y, { width: 67, align: "right" });
    y += 23;
    document.roundedRect(340, y - 5, right - 340, 34, 5).fill("#fff4e8");
    document.fillColor(navy).font("Helvetica-Bold").fontSize(10).text("TOTAL", 352, y + 6);
    document.text(money(quote.total), 425, y + 6, { width: 110, align: "right" });
    y += 45;

    if (quote.terms) {
      document.fillColor(navy).font("Helvetica-Bold").fontSize(9).text("TERMS AND CONDITIONS", left, y);
      y += 15;
      document.fillColor(ink).font("Helvetica").fontSize(8).text(quote.terms, left, y, { width, lineGap: 3 });
      y = document.y + 15;
    }
    if (y + 44 > pageBottom) {
      document.addPage();
      y = 64;
    }
    document.fillColor(muted).font("Helvetica").fontSize(8).text("For any clarification or to proceed, please contact our team.", left, y, { width, align: "center" });
    document.fillColor(navy).font("Helvetica-Bold").fontSize(8).text("RoofShield Waterproofing Solutions", left, y + 14, { width, align: "center" });
    const pageRange = document.bufferedPageRange();
    for (let page = 0; page < pageRange.count; page += 1) {
      document.switchToPage(pageRange.start + page);
      const bottomMargin = document.page.margins.bottom;
      document.page.margins.bottom = 0;
      document.fillColor(muted).font("Helvetica").fontSize(6.5).text(
        "Treatment specifications, duration, and workmanship guarantees are governed by site conditions and the written project agreement.",
        left, pageBottom + 8, { width, align: "center" },
      );
      document.fillColor(muted).font("Helvetica").fontSize(7).text(
        `RoofShield Waterproofing Solutions  ·  roofshieldwaterproofing.com  ·  ${page + 1} / ${pageRange.count}`,
        left, pageBottom + 25, { width, align: "center" },
      );
      document.page.margins.bottom = bottomMargin;
    }

    document.end();
  });
}
