import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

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

    const supabase = createAdminClient();

    if (status === "PAID") {
      await supabase
        .from("transactions")
        .update({
          status: "PAID",
          payment_method: payment_method || null,
          payment_channel: payment_channel || null,
          paid_at: paid_at || new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .eq("external_id", external_id);

      console.log(`Payment successful for ${external_id}`);
    } else if (status === "EXPIRED") {
      await supabase
        .from("transactions")
        .update({
          status: "EXPIRED",
          updated_at: new Date().toISOString(),
        })
        .eq("external_id", external_id);

      console.log(`Payment expired for ${external_id}`);
    } else if (status === "FAILED") {
      await supabase
        .from("transactions")
        .update({
          status: "FAILED",
          updated_at: new Date().toISOString(),
        })
        .eq("external_id", external_id);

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
