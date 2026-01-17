import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

export async function POST(request: NextRequest) {
  try {
    const callbackToken = request.headers.get("x-callback-token");
    const expectedToken = process.env.XENDIT_CALLBACK_TOKEN;

    if (expectedToken && callbackToken !== expectedToken) {
      console.error("Invalid callback token");
      return NextResponse.json(
        { error: "Invalid callback token" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const {
      id,
      external_id,
      status,
      amount,
      paid_amount,
      payment_method,
      payment_channel,
      paid_at,
      metadata,
    } = body;

    console.log("Xendit Callback received:", {
      id,
      external_id,
      status,
      amount,
      paid_amount,
      payment_method,
      payment_channel,
      paid_at,
      metadata,
    });

    if (status === "PAID") {
      console.log(`Payment successful for ${external_id}`);
      console.log(`Game: ${metadata?.game_name}`);
      console.log(`Package: ${metadata?.package_name}`);
      console.log(`User ID: ${metadata?.user_id}`);
      console.log(`Server ID: ${metadata?.server_id}`);
    } else if (status === "EXPIRED") {
      console.log(`Payment expired for ${external_id}`);
    } else if (status === "FAILED") {
      console.log(`Payment failed for ${external_id}`);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Xendit callback error:", error);
    return NextResponse.json(
      { error: "Callback processing failed" },
      { status: 500 }
    );
  }
}
