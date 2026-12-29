import { getPublicSupabaseClient } from "@/lib/supabase/public";

export const dynamic = "force-dynamic";

// A project-wide 402 blocks signups too. Never probe the subscriber table or send mail.
export async function GET() {
  const { status, error } = await getPublicSupabaseClient()
    .from("posts").select("slug").eq("published", true).limit(1);
  const restricted = status === 402 || error?.message?.includes("exceed_egress_quota") === true;
  return Response.json({ restricted }, {
    headers: { "Cache-Control": "public, max-age=60, s-maxage=300" },
  });
}
