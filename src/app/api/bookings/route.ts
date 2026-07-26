import { db } from "@/db";
import { bookings } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      name?: string;
      email?: string;
      service?: string;
      artist?: string;
      preferredDate?: string;
      details?: string;
    };

    const name = body.name?.trim();
    const email = body.email?.trim();
    const service = body.service?.trim();

    if (!name || !email || !service) {
      return Response.json(
        { error: "Name, email and service are required." },
        { status: 400 },
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json({ error: "Invalid email address." }, { status: 400 });
    }

    const [row] = await db
      .insert(bookings)
      .values({
        name,
        email,
        service,
        artist: body.artist?.trim() || null,
        preferredDate: body.preferredDate?.trim() || null,
        details: body.details?.trim() || null,
      })
      .returning();

    return Response.json({ ok: true, id: row.id });
  } catch (err) {
    return Response.json(
      { error: "Failed to save booking", detail: String(err) },
      { status: 500 },
    );
  }
}
