import { NextRequest, NextResponse } from "next/server";
import { Xendit } from "xendit-node";
import { createAdminClient } from "@/lib/supabase/admin";

const xenditClient = new Xendit({
  secretKey: process.env.XENDIT_SECRET_KEY || "",
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { amount, gameName, packageName, userId, serverId, email, gameId, packageId, authUserId } = body;

    if (!amount || !gameName || !userId) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const externalId = `TOPUP-${Date.now()}-${Math.random().toString(36).substring(7)}`;

    const invoice = await xenditClient.Invoice.createInvoice({
      data: {
        externalId,
        amount,
        currency: "IDR",
        description: `Top Up ${packageName} untuk ${gameName} - User: ${userId}${serverId ? ` (${serverId})` : ""}`,
        invoiceDuration: 86400,
        successRedirectUrl: `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/payment/success?external_id=${externalId}`,
        failureRedirectUrl: `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/payment/success?status=failed&external_id=${externalId}`,
        customer: email ? { email } : undefined,
        items: [
          {
            name: `${packageName} - ${gameName}`,
            quantity: 1,
            price: amount,
          },
        ],
        metadata: {
          game_name: gameName,
          package_name: packageName,
          user_id: userId,
          server_id: serverId || "",
          game_id: gameId || "",
          package_id: packageId || "",
        },
      },
    });

    const supabase = createAdminClient();
    await supabase.from("transactions").insert({
      user_id: authUserId || null,
      external_id: externalId,
      invoice_id: invoice.id,
      game_id: gameId || null,
      package_id: packageId || null,
      game_user_id: userId,
      server_id: serverId || null,
      amount: amount,
      status: "PENDING",
    });

    return NextResponse.json({
      success: true,
      invoiceUrl: invoice.invoiceUrl,
      invoiceId: invoice.id,
      externalId: invoice.externalId,
    });
  } catch (error) {
    console.error("Xendit create invoice error:", error);
    return NextResponse.json(
      { error: "Failed to create invoice" },
      { status: 500 }
    );
  }
}
