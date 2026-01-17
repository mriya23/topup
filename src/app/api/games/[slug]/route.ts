import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const supabase = createAdminClient();

    const { data: game, error: gameError } = await supabase
      .from("games")
      .select("*")
      .eq("slug", slug)
      .single();

    if (gameError || !game) {
      return NextResponse.json({ error: "Game not found" }, { status: 404 });
    }

    const { data: packages, error: packagesError } = await supabase
      .from("packages")
      .select("*")
      .eq("game_id", game.id)
      .order("price", { ascending: true });

    if (packagesError) {
      return NextResponse.json({ error: packagesError.message }, { status: 500 });
    }

    return NextResponse.json({ game, packages });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch game" }, { status: 500 });
  }
}
