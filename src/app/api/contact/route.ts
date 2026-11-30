import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, message, product } = body ?? {};

    if (!name || !phone || !message) {
      return NextResponse.json(
        {
          success: false,
          error: "Name, phone, and message are required.",
        },
        { status: 400 },
      );
    }

    // Store-ready payload — wire to email/CRM later
    const enquiry = {
      id: `enq_${Date.now()}`,
      name: String(name).trim(),
      email: email ? String(email).trim() : null,
      phone: String(phone).trim(),
      message: String(message).trim(),
      product: product ? String(product).trim() : null,
      createdAt: new Date().toISOString(),
    };

    console.log("[contact enquiry]", enquiry);

    return NextResponse.json({
      success: true,
      message: "Thank you! Our team will contact you shortly.",
      enquiryId: enquiry.id,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request body." },
      { status: 400 },
    );
  }
}
