import { getSupabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";

// Täglicher Mini-Zugriff auf die Datenbank (Vercel Cron, vercel.json).
// Das kostenlose Supabase-Projekt wird sonst nach 7 Tagen ohne Aktivität pausiert –
// dann funktionieren Kontaktformular, Newsletter und „Event einreichen“ nicht mehr.
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Unauthorized", { status: 401 });
  }
  const supabase = getSupabase();
  if (!supabase) return Response.json({ ok: false, reason: "not configured" }, { status: 500 });

  const { count, error } = await supabase.from("inquiries").select("id", { count: "exact", head: true });
  if (error) {
    console.error("[keepalive] query failed", error.message);
    return Response.json({ ok: false }, { status: 500 });
  }
  return Response.json({ ok: true, inquiries: count ?? 0, at: new Date().toISOString() });
}
