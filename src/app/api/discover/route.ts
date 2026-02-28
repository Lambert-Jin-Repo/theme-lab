import { NextRequest, NextResponse } from "next/server";
import { discoverNewStyles } from "@/lib/discover";
import { styles } from "@/data/styles";

export async function POST(request: NextRequest) {
  const auth = request.headers.get("authorization");
  if (auth !== `Bearer ${process.env.DISCOVER_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const existingIds = styles.map((s) => s.id);
    const discovered = await discoverNewStyles(
      existingIds,
      process.env.MINIMAX_API_KEY!,
    );
    return NextResponse.json({ discovered, count: discovered.length });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { error: "Discovery failed", details: message },
      { status: 500 },
    );
  }
}
