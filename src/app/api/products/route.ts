import { db } from "@/db";
import { products } from "@/db/schema";
import { asc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const rows = await db
      .select()
      .from(products)
      .orderBy(asc(products.id));
    return Response.json({
      products: rows.map((p) => ({ ...p, price: Number(p.price) })),
    });
  } catch (err) {
    return Response.json(
      { error: "Failed to load products", detail: String(err) },
      { status: 500 },
    );
  }
}
